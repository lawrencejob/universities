import { generateSlugFromName } from "../lib/ids";
import { Institution } from "../lib/Institution";
import { IsoAlpha3Country } from "../lib/iso-alpha3-countries";
import { addCity } from "../lib/manage-city";
import { listInstitutions, load } from "../lib/persistent-institutions";

async function main() {

    const universities = await assembleUniversities();

    const popularCities = new Map<string, number>();
    
    universities
        .map(x => x.city)
        .map(cityName => generateSlugFromName(cityName ?? '', { dropFollowingThe: true, dropPrecedingThe: true }))
        .forEach(city => popularCities.set(city, (popularCities.get(city) ?? 0) + 1))

    console.log(
        universities.length,
        popularCities.size
    );

    const citiesToMake = popularCities.keys();

    for (const cityId of citiesToMake) {
        await addCity('GBR', cityId, set => {
            set('id', cityId);
            set('countryIsoAlpha3', 'GBR');
            set('name', toProperCase(cityId));
        });
    }

    
}

main().then();

async function assembleUniversities(): Promise<Partial<Institution>[]> {

    const universities: Partial<Institution>[] = [];

    const countries: IsoAlpha3Country[] = ['GBR']//await listCountryFolders();

    for (const country of countries) {
        
        const institutionIds = await listInstitutions(country);

        for (const universityId of institutionIds) {

            const university = await load(country, universityId);

            universities.push(university);
        }
    }

    return universities;
}

function toProperCase(input: string) {
    return input.replace(/\w\S*/g, function(txt){return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();});
};