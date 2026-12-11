import { listCountryFolders, listInstitutions, load } from "../lib/persistent-institutions";
import Ajv from 'ajv';
import addFormats from 'ajv-formats';
import { readFile } from "fs/promises";

async function main(): Promise<Map<string, any>> {

    const ajv = new Ajv();
    addFormats(ajv);

    const problems: Map<string, any> = new Map();

    const schemaBuffer = await readFile("../misc/university.schema.json");
    const schema = JSON.parse(schemaBuffer.toString());

    if (!ajv.validateSchema(schema)) {
        throw "Could not validate schema";
    }

    const countries = await listCountryFolders();

    for (const country of countries) {
        
        const institutionIds = await listInstitutions(country);

        for (const universityId of institutionIds) {

            const university = await load(country, universityId);

            const result = ajv.validate(schema, university);

            if (result !== true) {
                problems.set(`${country}/${universityId}`, ajv.errors)
            }
        }
    }

    return problems;
    
}

main().then(problems => {

    if(problems.size > 0) {
        const brokenUnis = Array.from(problems.keys());

        for (const uniId of brokenUnis) {
            const uniProblems = problems.get(uniId);

            for(const problem of uniProblems) {
                console.error(`❌ [${problem.keyword}]\t${uniId}\t\t${problem.instancePath} ${problem.message}`);
            }
        }
        throw "There are invalid JSON institution objects.";
    }
});
