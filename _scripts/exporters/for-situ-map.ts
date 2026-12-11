import { City } from "../lib/City";
import { Institution } from "../lib/Institution";
import { IsoAlpha3Country } from "../lib/iso-alpha3-countries";
import { listCities, listCityCountries, load as loadCity } from "../lib/persistent-cities";
import { listCountryFolders, listInstitutions, load as loadInstitution} from "../lib/persistent-institutions";
import { writeFile } from "fs/promises";

type SituMapObject = {
    uid: string;
    lat: number;
    lon: number;
    name: string;
}

type SituMapInstitution = SituMapObject & {
    type: 'institution';
    url?: string;
    state: 'full' | 'partial';
}

type SituMapCity = SituMapObject & {
    type: 'city';
    institutionCount: number;
    campusCount: number;
}

async function main() {

    const universities = await assembleUniversities();

    const cities = await assembleCities();

    // only process universities with coordinates (assuming that they're valid by this point)
    const universitiesWithCoordinates = universities
        .filter(uni => !!uni.coord);

    // generate a map of id->MapCity but without universities
    const mapCities: Map<string, SituMapCity> = cities
        .reduce((map, basicCity) => map.set(buildMapCityId(basicCity.countryIsoAlpha3!, basicCity.id!), buildMapCity(basicCity)), new Map<string, SituMapCity>());


    const universitiesWithoutCities: SituMapInstitution[] = [];

    // for every university, increment the map count
    for (const mapUni of universitiesWithCoordinates) {
        if (!!mapUni.city && mapCities.has(buildMapCityId(mapUni.countryIsoAlpha3!, mapUni.city))) {
            mapCities.get(buildMapCityId(mapUni.countryIsoAlpha3!, mapUni.city))!.institutionCount++;
        } else {
            universitiesWithoutCities.push(buildMapInstitution(mapUni));
        }

        if (mapUni.campuses && mapUni.campuses instanceof Array) {
            mapUni.campuses.forEach(campus => {

                const campusCountry = campus.country || mapUni.countryIsoAlpha3;
                const campusCityId = campus.city;

                if (campusCountry && campusCityId) {
                    const campusCity = mapCities.get(buildMapCityId(campusCountry, campusCityId));

                    if (campusCity) {
                        campusCity.campusCount++;
                    } else console.log("missing city:", campusCountry, campusCityId)
                }
            });
        }
    }

    // convert the map to a list
    const mapCitiesList = Array.from(mapCities.values())
        .filter(city => city.institutionCount > 0 || city.campusCount > 0);

    await toJsonFile("out/situ-map-cities.json", mapCitiesList);

    
}

main().then();

function buildMapCity(city: Partial<City>): SituMapCity {
    return {
        type: 'city',
        uid: buildMapCityId(city.countryIsoAlpha3!, city.id!),
        name: city.name!,
        lat: city.coord![0],
        lon: city.coord![1],
        institutionCount: 0,
        campusCount: 0,
    };
}

function buildMapCityId(country: IsoAlpha3Country, id: string): string {
    return `${country}:${id}`;
}

function buildMapInstitution(institution: Partial<Institution>): SituMapInstitution {
    return {
        type: 'institution',
        lat: institution.coord![0],
        lon: institution.coord![1],
        name: institution.name!,
        url: institution.web,
        uid: institution.id!,
        state: !!institution.UKPRN ? 'full' : 'partial'
    };
}

async function assembleUniversities(): Promise<Partial<Institution>[]> {

    const universities: Partial<Institution>[] = [];

    const countries = await listCountryFolders();

    for (const country of countries) {
        
        const institutionIds = await listInstitutions(country);

        for (const universityId of institutionIds) {

            const university = await loadInstitution(country, universityId);

            universities.push(university);
        }
    }

    return universities;
}

async function assembleCities(): Promise<Partial<City>[]> {

    const cities: Partial<City>[] = [];

    const countries = await listCityCountries();

    for (const country of countries) {
        
        const cityIds = await listCities(country);

        for (const cityId of cityIds) {

            const university = await loadCity(country, cityId);

            cities.push(university);
        }
    }

    return cities;
}

async function toJsonFile<T>(fileName: string, content: object): Promise<void> {

    await writeFile(fileName, JSON.stringify(content));
    
}