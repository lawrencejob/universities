import * as csv from '@fast-csv/parse';
import { addInstitution } from "@lib/manage-institution.js";
import { listInstitutions } from '@lib/persistent-institutions.js';
import { generateSlugFromName } from '@lib/ids.js';
import { Institution } from '@lib/Institution.js';
import { System } from '@lib/System.js';

async function main() {

    // var existingUkUniIds = await listInstitutions('GBR');

    var unisMap = await readCsvToMap<Institution>(row => {

        if (row[25] != "1") return false;

        const uni: Partial<Institution> & {[key: string]: any} = {
            id: generateSlugFromName(row[1], { dropFollowingThe: true, dropPrecedingThe: true, maxLengthBeforeAbbreviating: 50}),
            name: row[1].trim(),
            address: [row[3], row[4], row[5], row[6]].join("\n"),
            city: row[4],
            coord: [parseFloat(row[71]), parseFloat(row[70])],
        };

        if (row[2] && row[2] != " ") uni.alternativeNames = row[2].split(/[\;\|]/).map(s => s.trim());
        if (row[16] && row[16] != " ") uni.web = row[16];

        if (row[60] && row[60] == "1") {
            uni.system = generateSlugFromName(row[61], { dropFollowingThe: true, dropPrecedingThe: true, maxLengthBeforeAbbreviating: 30}) + "-" + row[62];
        }

        uni.references = [`usunitid:${row[0]}`];
        if(row[14] && row[14] != "-2") uni.references.push(`opeid:${row[14]}`);

        return <Institution>uni;

    });

    var systemsMap = await readCsvToMap<System>(row => {
        return {
            id: generateSlugFromName(row[61], { dropFollowingThe: true, dropPrecedingThe: true, maxLengthBeforeAbbreviating: 30}) + "-" + row[62],
            references: [`f1sysid:${row[62]}`],
            name: row[61],
        };

    });


    for await (const i of unisMap.values()) {
        addInstitution('USA', i.id, set => {
            set("name", i.name);
            set("address", i.address);
            set("city", i.city);
            set("coord", i.coord);
            i.alternativeNames && set("alternativeNames", i.alternativeNames);
            i.web && set("web", i.web);
            i.system && set("system", i.system);
            i.references && set("references", i.references);
        });
    }
    
}

main().then(_ => console.log('---'));


async function readCsvToMap<T extends {id: string}>(rowToObject: (row: string[]) => T | false): Promise<Map<string, T>> {
    
    return new Promise((yay, nay) => {

        var map = new Map<string, T>();

        csv.parseFile("./importers/hd2021.csv")
            .on('error', error => nay(error))
            .on('data', row => {
                const mapped = rowToObject(row);
                if (mapped !== false) {
                map.set(mapped.id, mapped);
                }
            })
            .on('end', (_rowCount: number) => yay(map));
    });
}