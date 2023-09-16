import { City } from "../lib/City";
import { Institution } from "../lib/Institution";
import { IsoAlpha3Country } from "../lib/iso-alpha3-countries";
import { listCities, listCityCountries, load as loadCity } from "../lib/persistent-cities";
import { listCountryFolders, listInstitutions, load as loadInstitution} from "../lib/persistent-institutions";
import { format } from 'fast-csv';
import { createWriteStream } from "fs";

async function main() {

    const universities = await assembleUniversities();
    const cities = await assembleCities();

    const allCountries = cities
        .map(c => c.countryIsoAlpha3)
        .filter((current, pos, a) => a.indexOf(current) == pos);

    const allCampuses = universities
        .map(u => (u.campuses ?? []).map(campus => [u, campus] as [Institution, Institution['campuses'][number]]))
        .flat(1)
        .filter(([_university, campus]) => !!campus.coord);

    const outputUniversities = universities
        .map(u => ({
            id: u.id,
            name: u.name,
            web: u.web,
            lat: u.coord![0],
            lng: u.coord![1],
            complete: !!u.UKPRN,
            ukprn: u.UKPRN
        }));
    const outputCities = cities
        .map(c => ({
            id: c.id,
            lat: c.coord[0],
            lng: c.coord[1],
            isoCountry: c.countryIsoAlpha3,
            name: c.name
        }));
    const outputCountries = allCountries.map(c => ({
        id: c,
        isoAlpha3: c
    }));
    const outputCampuses = allCampuses
        .map(([university, campus]) => ({
            id: campusId(university.id!, campus.id),
            name: campus.name,
            lat: campus.coord![0],
            lng: campus.coord![1],
        }));
    const outputUniversityCampusRelationships = allCampuses
        .map(([university, campus]) => ({
            university: university.id,
            campus: campusId(university.id!, campus.id)
        }));
    const outputCampusCityRelationships = allCampuses
        .map(([university, campus]) => ({
            city: campus.city,
            campus: campusId(university.id!, campus.id)
        }));
    const outputUniversityCityRelationships = universities
        .filter(u => !!u.city)
        .map(u => ({
            university: u.id!,
            city: u.city
        }));
    const outputCityCountryRelationships = cities
        .filter(x => !!x.countryIsoAlpha3)
        .map(x => ({
            country: x.countryIsoAlpha3,
            city: x.id
        }));

    await writeToCsv('./neo4j-universities.export.csv', outputUniversities);
    await writeToCsv('./neo4j-cities.export.csv', outputCities);
    await writeToCsv('./neo4j-countries.export.csv', outputCountries);
    await writeToCsv('./neo4j-campuses.export.csv', outputCampuses);
    await writeToCsv('./neo4j-link-university-campus.export.csv', outputUniversityCampusRelationships);
    await writeToCsv('./neo4j-link-city-campus.export.csv', outputCampusCityRelationships);
    await writeToCsv('./neo4j-link-university-city.export.csv', outputUniversityCityRelationships);
    await writeToCsv('./neo4j-link-city-country.export.csv', outputCityCountryRelationships);
    
}

main().then();

function writeToCsv<T>(file: string, rows: T[]): Promise<void> {

    return new Promise((accept, reject) => {
        const fileStream = createWriteStream(file);
        const outputStream = format({ headers: true });
        outputStream.pipe(fileStream).on('finish', (_: any) => accept()).on('error', e => reject(e.message));
        rows.forEach(u => outputStream.write(u));
        outputStream.end();
    });
    
}

function buildMapCityId(country: IsoAlpha3Country, id: string): string {
    return `${country}/${id}`;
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

async function assembleCities(): Promise<City[]> {

    const cities: City[] = [];

    const countries = await listCityCountries();

    for (const country of countries) {
        
        const cityIds = await listCities(country);

        for (const cityId of cityIds) {

            const university = await loadCity(country, cityId);

            cities.push(university as City);
        }
    }

    return cities;
}

function campusId(universityId: string, campusId: string): string {
    return `${universityId}:${campusId}`;
}