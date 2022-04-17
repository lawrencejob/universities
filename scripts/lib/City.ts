import { HasPlace } from "./HasPlace";
import { IsoAlpha3Country } from "./iso-alpha3-countries";

export interface City extends HasPlace {
    id: string;
    name?: string;
    countryIsoAlpha3: IsoAlpha3Country;
    population?: number;
}