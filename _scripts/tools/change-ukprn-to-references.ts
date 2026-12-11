import { listInstitutions, load } from "../lib/persistent-institutions.js";
import { updateInstitution } from "@lib/manage-institution.js";

async function main() {

    const institutions = await listInstitutions('GBR');

    for (var institution of institutions) {
        const i = await load('GBR', institution);

        if (i.UKPRN) {
            await updateInstitution('GBR', institution, (set, unset) => {
                set("references", ["ukprn:" + i.UKPRN]);
                unset("UKPRN");
            });
        }
    }

    
}

main().then();
