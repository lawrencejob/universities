import { listCities, listCityCountries } from "../lib/persistent-cities";
import prompts from "prompts";
import { generateSlugFromName } from "../lib/ids";
import { addCity } from "../lib/manage-city";
import { interpretLatLng } from "../lib/latlng";
import isoCountries from "../../misc/iso_countries.json";

async function main() {

    const { country, cityName, cityId, latLon, proceed } = await prompts([
        {
            type: "autocomplete",
            name: "country",
            message: "Select a country:",
            initial: 'GBR',
            choices: () => isoCountries.map(c => ({
                title: c.name,
                value: c['alpha-3'],
                selected: c["alpha-3"] == 'GBR'
            }))
        },
        {
            type: "text",
            name: "cityName",
            message: "What is the name of the city?",
        },
        {
            type: "text",
            name: "cityId",
            message: "What will the city ID be?",
            initial: (_prev, { cityName }, _prompt) => generateSlugFromName(cityName, { dropPrecedingThe: true, dropFollowingThe: true }),
            validate: async ( value ) => await validateCityId(value),
        },
        {
            type: "text",
            name: "latLon",
            message: "Where is the city located?",
            hint: "In the form 50.123, 1232",
            validate: value => interpretLatLng(value) != null,
            format: value => interpretLatLng(value)
        },
        {
            type: "confirm",
            name: "proceed",
            message: (_, { cityId, cityName, country, latLon }) => `Your city, ${cityName} (${cityId}), is in ${country} and located at ${ latLon }. Save?`,
        }
    ]);

    if (proceed) {
        console.log(country, cityName, cityId, latLon);
        await addCity(country, cityId, set => {
            set('id', cityId);
            set('name', cityName);
            set('countryIsoAlpha3', country);
            set('coord', latLon);
        }, { createCountryFolder: true });
    }

    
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

