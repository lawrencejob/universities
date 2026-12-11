import { HasPlace } from "./HasPlace.js";
import { IsoAlpha3Country } from "./iso-alpha3-countries.js";

export interface City extends HasPlace {
    id: string;
    name?: string;
    countryIsoAlpha3: IsoAlpha3Country;
    population?: number;
}