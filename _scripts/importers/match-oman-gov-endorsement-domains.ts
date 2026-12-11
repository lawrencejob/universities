import { readFile } from "fs/promises";
import { Institution } from "../lib/Institution";
import { updateInstitution } from "../lib/manage-institution"
import { listCountryFolders, listInstitutions, load } from "../lib/persistent-institutions";

async function main() {

    const institutionByDomain = new Set<Partial<Institution>>();

    for (const country of await listCountryFolders()) {

        for (const institution of await listInstitutions(country)) {

            const c = await load(country, institution);

            if (c.web) {
                institutionByDomain.add(c);
            }
        }
    };

    const domainsFile = await readFile("../scholarships/oman-government-endorsed-domains.txt");
    const domains = domainsFile.toString().split("\n");

    console.log(domains);

    const matches = [];
    const matchedDomains = new Set<string>();

    institutionByDomain.forEach(i => {
        const matched = i.web && domains.find(d => i.web?.includes(d));
        console.log(matched ? '*' : '-', i.name );

        if (matched !== undefined) {
            matches.push(i);
            matchedDomains.add(matched);
        }
    });

    console.log(matches.length);
    console.log(matchedDomains);
    console.log(new Set([...domains.filter(x => !matchedDomains.has(x))]));
    
}

main().then(_ => console.log('---'));