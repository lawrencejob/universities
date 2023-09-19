import { HasPlace } from "./HasPlace.js";
import { IsoAlpha3Country } from "./iso-alpha3-countries.js";

type AllowableReferenceTypes = "ukprn" | "opeid" | "usunitid" | "eter" | "ror" | "whed" | "eualliance";

export interface Institution extends HasPlace {
    id: string,
    name: string,
    shortName?: string;
    nameLocal?: string,
    alternativeNames: string[],
    references: `${AllowableReferenceTypes}:${string}`[],
    region?: `eunuts3:${string}`,
    web: string,
    logo: null, // svg logo would be so nice to add
    founded?: string;
    approximatePopulation: number,
    normalisedRanking: number,
    modesOfStudy: ("undergraduate" | "postgraduate-taught" | "postgraduate-research")[], // discriminate between postgrad-taught and postgrad-research?
    city: string;
    campusType: "city" | "campus", // city or campus
    nearestCity: string, 
    airports: ({
        iata: string, // 3digit
        name: string,
    } & HasPlace)[];
    countryIsoAlpha3: IsoAlpha3Country,
    address: string,
    email: string,
    
    // data reliability
    curated: string, // date last updated by hand
    scraped: string, // date last updated by machine
    primary: null, // date last updated by the university themself
    score: number, // score to reflect the reliability of the data on this university
    
    // score the university on some arbitrary manually curated axes like weather and entry requirements
    weatherSummary: string,
    vibe: string,

    // interesting facts -- how to translate these?
    facts: string[],

    campuses: ({
        id: string,
        name?: string,
        country?: IsoAlpha3Country,
        city?: string,
        type?: "primary" | "secondary" | "branch",
        region?: `eunuts3:${string}`,
    } & HasPlace)[];
    system?: string;
}

