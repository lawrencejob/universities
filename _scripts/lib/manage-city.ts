import { City } from "./City";
import { IsoAlpha3Country } from "./iso-alpha3-countries";
import { ensureCountryFolder, load, save } from "./persistent-cities";

/**
 * Update a city on storage
 * @param country The uppercase, 3-letter country code
 * @param id The ID e.g. brighton
 * @param edit Callback within which caller can make limited changes to the object
 */
export async function updateCity<T extends City>(
    country: IsoAlpha3Country,
    id: string,
    edit: (
        set: <K extends keyof T>(field: K, value: T[K]) => void,
        unset: <K extends keyof T>(field: K) => void
    ) => Promise<void> | void
    ) {

    // load city
    const city = await load(country, id) as T;

    // warning - city will be edited by calling code by design
    // if shared, have city be copied each time. no need while just me.
    await edit(
        (field: keyof T, value: T[keyof T]) => {
            city[field] = value;
        },
        (field: keyof T) => {
            delete city[field];
        }
    );

    await save(country, id, city);
}

export async function addCity<T extends City>(
    country: IsoAlpha3Country,
    id: string,
    edit: (
        set: <K extends keyof T>(field: K, value: T[K]) => void,
        unset: <K extends keyof T>(field: K) => void
    ) => Promise<void> | void,
    options?: { createCountryFolder?: boolean}
    ): Promise<void> {
    
    const city = {
        id,
        countryIsoAlpha3: country
    } as Partial<T>;

    // warning - city will be edited by calling code by design
    // if shared, have city be copied each time. no need while just me.
    await edit(
        (field: keyof T, value: T[keyof T]) => {
            city[field] = value;
        },
        (field: keyof T) => {
            delete city[field];
        }
    );

    if (options?.createCountryFolder) {
        await ensureCountryFolder(country);
    }

    if (city.id && city.id.length > 0) {
        await save(country, id, city);
    } else {
        throw "City is missing an ID";
    }
}