import { readFile } from "fs/promises";
import { listInstitutions } from "../lib/persistent-institutions";

async function main() {

    const existingUkUniIds = await listInstitutions('GBR');

    const bcsuInstitutionsBuffer = await readFile('../misc/british_council_study_uk_institutions_filtered.json');
    const bcsuInstitutions = JSON.parse(bcsuInstitutionsBuffer.toString()) as BCSUInstitution[];
    const bcsuStudyLevelsBuffer = await readFile('../misc/british_council_study_uk_study_levels.json');
    const bcsuStudyLevels = JSON.parse(bcsuStudyLevelsBuffer.toString()) as BCSUStudyLevel[];
    const bcsuSubjectsBuffer = await readFile('../misc/british_council_study_uk_subjects.json');
    const bcsuSubjects = JSON.parse(bcsuSubjectsBuffer.toString()) as BCSUSubject[];

    const subjectHierarchy = bcsuSubjects
        .filter(s => !s["Parent Term ID"])
        .map(s => ({
            id: s["Term ID"],
            name: s.name,
            children: bcsuSubjects.filter(x => x["Parent Term ID"] == s["Term ID"]).map(x => ({
                id: x["Term ID"],
                name: x.name,
            }))
        }))


    console.dir(subjectHierarchy, { depth: null });

    const subjectsPerInstitution = bcsuInstitutions
        .map(i => [i.title, Object.values(i.Subject_Matrix_data).flat().length])

    console.log(subjectsPerInstitution);
    
}

main().then(_ => console.log('---'));


interface BCSUInstitution {
    other_qualifications: string[],
    institution_description: string,
    Logo: string,
    title: string,
    'Institution Profile Id': string,
    'Institution Id': string,
    'Education Sector': string,
    board: [],
    age: [],
    tier_4_licence: string,
    entry: string,
    international_school: string,
    sex: string,
    qualification_question: [],
    Subject_Matrix_data: {
        [key: string]: number[]
    }
    vrs_qualificaiton: string[],
    study_uk_other_qualifications: string[],
    latitude: number,
    longitude: number
}

interface BCSUStudyLevel {
    vrs_name: string,
    study_uk_name: string,
    name: string,
    "Term ID": string
}

interface BCSUSubject {
    name: string,
    "Parent Term ID"?: string,
    "Term ID": string
}