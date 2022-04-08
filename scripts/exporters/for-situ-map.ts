import { Institution } from "../lib/institution";
import { listCountryFolders, listInstitutions, load } from "../lib/persistent-institutions";

type SituMapObject = {
    lat: number;
    lon: number;
    name: string;
    url?: string;
    uid: string;
    state: 'full' | 'partial'
}

async function main() {

    const universities = await assembleUniversities();

    const mapUniversities = universities
        .filter(uni => !!uni.coord)
        .map<SituMapObject>(uni => ({
        lat: uni.coord![0],
        lon: uni.coord![1],
        name: uni.name!,
        url: uni.web,
        uid: uni.id!,
        state: !!uni.UKPRN ? 'full' : 'partial'
    }));

    console.log(universities);
    console.log(universities.length);

    console.log(mapUniversities);

    
}

main().then(_ => console.log('---'));

async function assembleUniversities(): Promise<Partial<Institution>[]> {

    const universities: Partial<Institution>[] = [];

    const countries = await listCountryFolders();

    for (const country of countries) {
        
        const institutionIds = await listInstitutions(country);

        for (const universityId of institutionIds) {

            const university = await load(country, universityId);

            universities.push(university);
        }
    }

    return universities;
}