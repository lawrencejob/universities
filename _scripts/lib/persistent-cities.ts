import { readdir, readFile, writeFile, stat, mkdir, access } from "fs/promises";
import { City } from "./City";
import { IsoAlpha3Country } from "./iso-alpha3-countries";

/**
 * Get a country for editing/analysis
 * @param country The uppercase, 3-letter country code
 * @param id The ID e.g. city-of-sussex
 * @returns Parsed city
 */
export async function load(country: IsoAlpha3Country, id: string): Promise<Partial<City>> {
    const json = await readFile(path(country, id));
    return JSON.parse(json.toString()) as Partial<City>;
}

/**
 * Save a city to storage
 * @param country The uppercase, 3-letter country code
 * @param id The ID e.g. city-of-sussex
 * @param institution What to save (the object)
 */
export async function save(country: IsoAlpha3Country, id: string, institution: Partial<City>){
    console.log(`Writing city: ${country}: ${id}`);
    const json = JSON.stringify(institution, null, 2);
    await writeFile(path(country, id), json);
}

/**
 * Get all country folders with known cities
 * @returns A list of 3-digit country codes for which cities are stored
 */
export async function listCityCountries(): Promise<IsoAlpha3Country[]> {

    const dirContents = await readdir('../cities/', { withFileTypes: true });

    return dirContents
        .filter(item => item.isDirectory)
        .filter(directory => !directory.name.startsWith('.'))
        .map(item => item.name as IsoAlpha3Country);
}

/**
 * Get all cities in a country
 * @param country The country (3-digit, uppercase) to search inside
 * @returns A list of institution IDs (slug form)
 */
export async function listCities(country: IsoAlpha3Country): Promise<string[]> {

    const dirContents = await readdir(`../cities/${country}/`, { withFileTypes: true });

    return dirContents
        .filter(item => item.isFile)
        .filter(file => file.name.endsWith('.json'))
        .map(item => item.name)
        .map(name => name.replace('.json', ''));
}

export async function ensureCountryFolder(country: IsoAlpha3Country) {
    const path = `../cities/${country}`;

    if(!await folderExists(path)) {
        await mkdir(path);
    }
}

function path(country: IsoAlpha3Country, id: string) {
    return `../cities/${country}/${id}.json`;
}

async function folderExists(path: string): Promise<boolean> {
    try {
        await access(path);
        return true;
    } catch {
        return false;
    }
}