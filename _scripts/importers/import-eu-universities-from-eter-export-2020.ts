import * as csv from '@fast-csv/parse';
import { addInstitution } from "@lib/manage-institution.js";
import { listInstitutions, save } from '@lib/persistent-institutions.js';
import { generateSlugFromName } from '@lib/ids.js';
import { Institution } from '@lib/Institution.js';
import { System } from '@lib/System.js';
import { IsoAlpha3Country } from '@lib/iso-alpha3-countries.js';
import { countryIsoAlpha2ToAlpha3 } from '@lib/countries.js';

async function main() {

    const countries = countryIsoAlpha2ToAlpha3();

    // var existingUkUniIds = await listInstitutions('GBR');

    var unisMap = await readCsvToMap<Institution>((row: CsvRow) => {

        const countryIso3 = countries.get(row['BAS.COUNTRY']);

        if (!countryIso3) throw "unrecognised country";

        const uni: Partial<Institution> = {
            id: generateSlugFromName(row['BAS.INSTNAMEENGL.Text'], { dropFollowingThe: true, dropPrecedingThe: true, maxLengthBeforeAbbreviating: 50 }),
            name: row['BAS.INSTNAMEENGL.Text'],
            nameLocal: row['BAS.INSTNAME.Text'],
            countryIsoAlpha3: countryIso3,
            address: row['GEO.CITY'] + "\n" + row['GEO.POSTCODE'],
            city: row['GEO.CITY'],
            region: `eunuts3:${row['GEO.NUTS3']}`,
            coord: [parseFloat(row['GEO.COORDLAT.Coordinates']), parseFloat(row['GEO.COORDLON.Coordinates'])],
            founded: row['BAS.FOUNDYEAR.Year'],
            web: row['BAS.WEBSITE.Url'],
            references: [`eter:${row['BAS.ETERID']}`],
        };

        if(row['STUD.TOTALISCED5-7'] != 'm') {
            uni.approximatePopulation = Math.floor(parseFloat(row['STUD.TOTALISCED5-7']));
        }

        if (row['BAS.ACRONYM'] && row['BAS.ACRONYM'] != 'm'){
            uni.shortName = row['BAS.ACRONYM'];
        }

        // references
        // ROR
        if(row['BAS.RORID.Url'] != "m") {
            uni.references.push(`ror:${row['BAS.RORID.Url']}`);
        }
        // WHED
        if(row['BAS.WHEDID'] != "m") {
            uni.references.push(`whed:${row['BAS.WHEDID']}`)
        }
        if(row['BAS.ALLIANCEID'] != "a") {
            uni.references.push(`eualliance:${row['BAS.ALLIANCEID']}`)
        }

        // campuses
        if(row['GEO.MULTISITE'] == "1") {
            uni.campuses = [];

            const cities = row['GEO.MULTISITECITY.Text'].split(";");
            const nuts3s = row['GEO.NUTS3MULTISITE.Text'].split(";");
            const coordlat = row['GEO.MULTISITELAT.Text'].split(";");
            const coordlon = row['GEO.MULTISITELON.Text'].split(";");

            uni.campuses.push({
                id: generateSlugFromName(uni.city),
                type: "primary",
                name: uni.city,
                city: uni.city,
                coord: [...uni.coord]
            });

            if (uni.region) {
                uni.campuses[0].region = uni.region;
            }

            cities.forEach((v, i) => {
                uni.campuses.push({
                    id: generateSlugFromName(v),
                    name: v,
                    city: v,
                    region: `eunuts3:${nuts3s[i]}`,
                    coord: [parseFloat(coordlat[i]), parseFloat(coordlon[i])]
                })
            })
        }

        return <Institution>uni;

    });

    // var systemsMap = await readCsvToMap<System>(row => {
    //     return {
    //         id: generateSlugFromName(row[61], { dropFollowingThe: true, dropPrecedingThe: true, maxLengthBeforeAbbreviating: 30}) + "-" + row[62],
    //         references: [`f1sysid:${row[62]}`],
    //         name: row[61],
    //     };

    // });

    for await (const i of unisMap.values()) {
        save(i.countryIsoAlpha3, i.id, i);
    }
    
}

main().then(_ => console.log('---'));


type CsvRow = {
    "BAS.ETERID": string;
    "BAS.NATID": string;
    "BAS.RORID.Url": string;
    "BAS.WHEDID": string;
    "BAS.INSTNAME.Text": string;
    "BAS.INSTNAMEENGL.Text": string;
    "BAS.WEBSITE.Url": string;
    "BAS.ACRONYM": string;
    "BAS.COUNTRY": string;
    "BAS.LEGALSTAT.Integer": string;
    "BAS.INSTCAT": string;
    "BAS.INSTCATENGL": string;
    "BAS.INSTCATSTAND.Integer": string;
    "BAS.FOUNDYEAR.Year": string;
    "BAS.UNIHOSP": string;
    "BAS.ALLIANCEID": string;
    "GEO.NUTS2": string;
    "GEO.NUTS3": string;
    "GEO.SUBCOUNTRY": string;
    "GEO.CITY": string;
    "GEO.COORDLAT.Coordinates": string;
    "GEO.COORDLON.Coordinates": string;
    "GEO.POSTCODE": string;
    "GEO.NOTESCITYPOSTCODE.Text": string;
    "GEO.MULTISITE": string;
    "GEO.NUTS3MULTISITE.Text": string;
    "GEO.MULTISITECITY.Text": string;
    "GEO.MULTISITELAT.Text": string;
    "GEO.MULTISITELON.Text": string;
    "GEO.MULTISITEPOSTCODE.Text": string;
    "GEO.NOTESMULTISITE.Text": string;
    "STUD.TOTALISCED5-7": string;
    "STUD.DISTEDUINST.Integer": string;
    "RES.STUDISCED8TOTAL": string;
};

async function readCsvToMap<T extends {id: string}>(rowToObject: (row: CsvRow) => T | false): Promise<Map<string, T>> {
    
    return new Promise((yay, nay) => {

        var map = new Map<string, T>();

        csv.parseFile("./importers/eter-export-2020.csv", { headers: true, delimiter: ";" })
            .on('error', error => nay(error))
            .on('data', (row: CsvRow) => {
                const mapped = rowToObject(row);
                if (mapped !== false) {
                    map.set(mapped.id, mapped);
                }
            })
            .on('end', (_rowCount: number) => yay(map));
    });
}