import { listCities, listCityCountries } from "../lib/persistent-cities";
import prompts from "prompts";
import { generateSlugFromName } from "../lib/ids";
import { addCity } from "../lib/manage-city";
import { interpretLatLng } from "../lib/latlng";
import isoCountries from "../../misc/iso_countries.json";
import { listInstitutions, load } from "../lib/persistent-institutions";
import { Institution } from "../lib/Institution";

async function main() {

    const institutions = await listInstitutions('GBR');

    const yes = [];
    const no = [];

    for (var institution of institutions) {
        const i = await load('GBR', institution) as Institution & { '$schema': string };

        if (!!i['$schema']) {
            yes.push(i);
        } else {
            no.push(i);
        }
    }

    console.log(((yes.length / institutions.length) * 100).toFixed(2) + '%', yes.length, no.length);

    
}

main().then();

async function validateCityId(id: string): Promise<boolean> {
    
    // if we can fin a country with that ID, fail validation
    for (var country of await listCityCountries()) {
        if ((await listCities(country)).includes(id)) {
            return false;
        }
    }

    return true;
}

