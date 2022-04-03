import { addInstitution, updateInstitution } from "./lib/manage-institution";
import { listInstitutions } from "./lib/persistent-institutions";
import * as csv from '@fast-csv/parse';
import { generateSlugFromName } from "./lib/institution-ids";

async function main() {

    var existingUkUniIds = await listInstitutions('GBR');

    var unisMap = await readCsvToMap();

    //console.log(unisMap);

    console.log('listing existing universities obviously related');
    const unisObviouslyRelated = existingUkUniIds.filter(id => unisMap.has(id));

    console.log(unisObviouslyRelated.length);

    console.log('listing existing universities NOT in new data');
    const universitiesThatExistWithoutMatchInNewDoc = existingUkUniIds.filter(id => !unisMap.has(id));

    console.log(universitiesThatExistWithoutMatchInNewDoc);


    // unisObviouslyRelated.forEach(id => {
    //     updateInstitution('GBR', id, set => {

    //         const row = unisMap.get(id)!;

    //         if(row.Legal_Name) {
    //             set('name', row.Legal_Name);
    //         }

    //         set('address', row.Contact_Address);
    //         set('email', row.Email);
    //         set('UKPRN', row.UKPRN);
    //         set('web', row.Website);
    //     })
    // });
    
}

main().then(_ => console.log('---'));


async function readCsvToMap(): Promise<Map<string, OFSRow>> {
    
    return new Promise((yay, nay) => {

        var map = new Map<string, OFSRow>();

        csv.parseFile("./office-for-students-register-2021.csv", {
            headers: true
        })
            .on('error', error => console.error(error))
            .on('data', row => {
                map.set(generateSlugFromName(row.Legal_Name, { dropPrecedingThe: true, dropFollowingThe: true }), row);

                (row.Trading_Names as string)?.split("\n").forEach(tradingName => {
                    map.set(generateSlugFromName(tradingName, { dropPrecedingThe: true, dropFollowingThe: true }), row);
                });
            })
            .on('end', (_rowCount: number) => yay(map));
    });
}

interface OFSRow {
    Legal_Name: string;
    Subbrands: string;
    Trading_Names: string;
    UKPRN: string;
    Contact_Address: string;
    Email: string;
    Website: string;
    TEF: 'Gold' | 'Silver' | 'Bronze' | 'Provisional' | 'None';
}