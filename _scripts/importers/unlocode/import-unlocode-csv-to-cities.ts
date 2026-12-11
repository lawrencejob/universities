import { createReadStream } from "fs";
import { parse } from "fast-csv";
import { finished, pipeline } from "stream/promises";
import { PassThrough } from "stream";
import slug from "limax";
import { stdout } from "process";

interface UserDetailsRow {
    id: number;
    firstName: string;
    lastName: string;
    address: string;
    // properties from user
    isVerified: boolean;
    hasLoggedIn: boolean;
    age: number;
}

const dms = /([0-9][0-9][0-9]?)([0-9][0-9])([NSEW])/g;

function parseCoords(coords: string) {
    
    const [latDms, lonDms] = Array.from(coords.matchAll(dms));

    if (!latDms || !lonDms) return null;

    return [
        DMSToDD(parseInt(latDms[1]), parseInt(latDms[2]), 0, latDms[3]),
        DMSToDD(parseInt(lonDms[1]), parseInt(lonDms[2]), 0, lonDms[3]),
    ];
}

function DMSToDD(degrees: number, minutes: number, seconds: number, direction: string) {
    var dd = degrees + minutes/60 + seconds/(60*60);

    if (direction == "S" || direction == "W") {
        dd = dd * -1;
    } // Don't do anything for N or E
    return dd;
}

function generateId(country: string, unlocode: string, name: string): string {
    const parsedName = slug(name);
    return `${country.toLowerCase()}${unlocode.toLowerCase()}-${parsedName}`;
}

function noop() {}

const headers = ["changes", "country", "unlocode", "name", "nameSansDiacratics", "subdivision", "function", "status", "date", "iata", "coordinates", "remarks"] as const;
type CsvRow = { [P in typeof headers[number]]: string };

const map = new Map<string, object>();

const parserStream = parse<CsvRow, CsvRow>({ headers: [...headers] })
    // .transform((row: CsvRow) => !!row.unlocode ? row : null)
    // .transform((row: CsvRow) => (row.status[0] == "A" || false) ? row : null)
    .transform((row: CsvRow) => ((!!row.unlocode && (row.status[0] == "A" || false)) ? {
        id: generateId(row.country, row.unlocode, row.nameSansDiacratics),
        country: row.country,
        unlocode: row.unlocode,
        name: row.name,
        nameSansDiacratics: row.nameSansDiacratics,
        subdivision: row.subdivision,
        coords: parseCoords(row.coordinates)
    } : null))
    .on('error', error => console.error(error))
    .on('data', row => map.set(row.id, row))
    .on('end', (rowCount: number) => console.log(`Parsed ${rowCount} rows, received ${map.keys.length} rows`));
    
const file1 = createReadStream('importers/unlocode/2023-1 UNLOCODE CodeListPart1.csv');
const file2 = createReadStream('importers/unlocode/2023-1 UNLOCODE CodeListPart2.csv');
const file3 = createReadStream('importers/unlocode/2023-1 UNLOCODE CodeListPart3.csv');
    
const concatStream = new PassThrough();
concatStream.pipe(parserStream);
file1.pipe(concatStream, {end: false});
await finished(file1);
file2.pipe(concatStream, {end: false});
await finished(file2);
file3.pipe(concatStream, {end: true});
await finished(file3);

console.log(map);
console.log(map.get('gbbsh-brighton'))