import { readdir, readFile, writeFile, exists, mkdir } from "fs/promises";
import { Institution } from "./Institution.js";
import { IsoAlpha3Country } from "./iso-alpha3-countries.js";

/**
 * Get a country for editing/analysis
 * @param country The uppercase, 3-letter country code
 * @param id The ID e.g. university-of-sussex
 * @returns Parsed university
 */
export async function load(country: IsoAlpha3Country, id: string): Promise<Partial<Institution>> {
    const json = await readFile(path(country, id));
    try {
        return JSON.parse(json.toString()) as Partial<Institution>;
    } catch (e: any) {
        throw new Error(`Could not parse institution with name ${country}:${id}: ${e.message}`);
    }
}

/**
 * Save a university to storage
 * @param country The uppercase, 3-letter country code
 * @param id The ID e.g. university-of-sussex
 * @param institution What to save (the object)
 */
export async function save(country: IsoAlpha3Country, id: string, institution: Partial<Institution>){
    console.log(`Writing university: ${country}: ${id}`);
    if(id == undefined) throw "no ID";
    if(id == undefined) throw "no country";
    if (!await exists(`../universities/${country}/`)) {
        mkdir(`../universities/${country}/`)
    }
    const json = JSON.stringify(institution, null, 2);
    await writeFile(path(country, id), json);
}

/**
 * Get all country folders with known universities
 * @returns A list of 3-digit country codes for which universities are stored
 */
export async function listCountryFolders(): Promise<IsoAlpha3Country[]> {

    const dirContents = await readdir('../universities/', { withFileTypes: true });

    return dirContents
        .filter(item => item.isDirectory)
        .filter(directory => !directory.name.startsWith('.'))
        .map(item => item.name as IsoAlpha3Country);
}

/**
 * Get all universities in a country
 * @param country The country (3-digit, uppercase) to search inside
 * @returns A list of institution IDs (slug form)
 */
export async function listInstitutions(country: IsoAlpha3Country): Promise<string[]> {

    const dirContents = await readdir(`../universities/${country}/`, { withFileTypes: true });

    return dirContents
        .filter(item => item.isFile)
        .filter(file => file.name.endsWith('.json'))
        .map(item => item.name)
        .map(name => name.replace('.json', ''));
}

function path(country: IsoAlpha3Country, id: string) {
    return `../universities/${country}/${id}.json`;
}
