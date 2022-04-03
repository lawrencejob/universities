import { addInstitution, updateInstitution } from "./lib/manage-institution";
import { listInstitutions } from "./lib/persistent-institutions";
import * as csv from '@fast-csv/parse';
import { generateSlugFromName } from "./lib/institution-ids";

async function main() {

    var existingUkUniIds = await listInstitutions('GBR');

    var unisMap = await readCsvToMap();

    console.log('listing existing universities NOT in new data');
    const universitiesThatExistWithoutMatchInNewDoc = existingUkUniIds.filter(id => !unisMap.has(id));

    console.log(universitiesThatExistWithoutMatchInNewDoc);

    console.log('listing existing universities NOT in new data');
    const universitiesToAdd = Array.from(unisMap.keys()).filter(id => !existingUkUniIds.includes(id));

    console.log(universitiesToAdd);

    universitiesToAdd.forEach(id => {
        addInstitution('GBR', id, set => {
            const uni = unisMap.get(id)!;
            set('name', uni.name);
            set('coord', uni.coords);
        })
    });
    
}

main().then(_ => console.log('---'));


async function readCsvToMap(): Promise<Map<string, {
    name: string, coords: [number, number]
}>> {
    
    return new Promise((yay, nay) => {

        var map = new Map<string, {
            name: string, coords: [number, number]
        }>();

        csv.parseFile("./uk-universities-and-locations.csv")
            .on('error', error => console.error(error))
            .on('data', row => map.set(generateSlugFromName(row[0], { dropPrecedingThe: true }), { name: row[0], coords: [parseFloat(row[1]), parseFloat(row[2])]}))
            .on('end', (_rowCount: number) => yay(map));
    });
}