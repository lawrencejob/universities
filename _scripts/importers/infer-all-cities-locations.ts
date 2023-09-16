import { generateSlugFromName } from "../lib/ids";
import { Institution } from "../lib/Institution";
import { IsoAlpha3Country } from "../lib/iso-alpha3-countries";
import { updateCity } from "../lib/manage-city";
import { listCities } from "../lib/persistent-cities";
import { listInstitutions, load } from "../lib/persistent-institutions";

async function main() {

    const ukCities = await listCities('GBR');

    const ukCitiesExtraInfo = cities
        .map(([name, lat, lng, _1, _2, _3, _4, population]) => ({ name, id: generateSlugFromName(name), coords: [parseFloat(lat), parseFloat(lng)] as [number, number], population: parseInt(population) }));

    const citiesMap = new Map<string, {name: string, id: string, coords: [number, number], population: number}>();

    for (const externalCity of ukCitiesExtraInfo) {
        citiesMap.set(externalCity.id, externalCity);
    }

    console.log(citiesMap);

    let noMatch = [];
    let hasMatch = 0;

    for (const cityId of ukCities) {

        console.log(cityId);
        if(citiesMap.has(cityId)) {
            hasMatch++;

            const match = citiesMap.get(cityId)!;

            await updateCity('GBR', cityId, (set, unset) => {
                set('coord', match.coords);
            });
        } else {
            noMatch.push(cityId);
        }
    //     await updateCity('GBR', cityId, set => {
    //     });
    }

    console.log(hasMatch, noMatch);

    
}

main().then();

async function assembleUniversities(): Promise<Partial<Institution>[]> {

    const universities: Partial<Institution>[] = [];

    const countries: IsoAlpha3Country[] = ['GBR']//await listCountryFolders();

    for (const country of countries) {
        
        const institutionIds = await listInstitutions(country);

        for (const universityId of institutionIds) {

            const university = await load(country, universityId);

            universities.push(university);
        }
    }

    return universities;
}

const cities = [
    [
        "London",
        "51.5072",
        "-0.1275",
        "United Kingdom",
        "GB",
        "London, City of",
        "primary",
        "10979000"
    ],
    [
        "Birmingham",
        "52.4800",
        "-1.9025",
        "United Kingdom",
        "GB",
        "Birmingham",
        "",
        "2897303"
    ],
    [
        "Manchester",
        "53.4794",
        "-2.2453",
        "United Kingdom",
        "GB",
        "Manchester",
        "",
        "2705000"
    ],
    [
        "Leeds",
        "53.7997",
        "-1.5492",
        "United Kingdom",
        "GB",
        "Leeds",
        "",
        "1901934"
    ],
    [
        "Newcastle",
        "55.0077",
        "-1.6578",
        "United Kingdom",
        "GB",
        "Newcastle upon Tyne",
        "",
        "1650000"
    ],
    [
        "Birstall",
        "52.6736",
        "-1.1200",
        "United Kingdom",
        "GB",
        "Leicester",
        "",
        "1424216"
    ],
    [
        "Glasgow",
        "55.8609",
        "-4.2514",
        "United Kingdom",
        "GB",
        "Glasgow City",
        "",
        "985290"
    ],
    [
        "Liverpool",
        "53.4000",
        "-2.9833",
        "United Kingdom",
        "GB",
        "Liverpool",
        "",
        "864122"
    ],
    [
        "Portsmouth",
        "50.8058",
        "-1.0872",
        "United Kingdom",
        "GB",
        "Portsmouth",
        "",
        "855679"
    ],
    [
        "Southampton",
        "50.9000",
        "-1.4000",
        "United Kingdom",
        "GB",
        "Southampton",
        "",
        "855569"
    ],
    [
        "Nottingham",
        "52.9500",
        "-1.1500",
        "United Kingdom",
        "GB",
        "Nottingham",
        "",
        "768638"
    ],
    [
        "Bristol",
        "51.4500",
        "-2.5833",
        "United Kingdom",
        "GB",
        "Bristol, City of",
        "",
        "724000"
    ],
    [
        "Sheffield",
        "53.3833",
        "-1.4667",
        "United Kingdom",
        "GB",
        "Sheffield",
        "",
        "685368"
    ],
    [
        "Kingston upon Hull",
        "53.7444",
        "-0.3325",
        "United Kingdom",
        "GB",
        "Kingston upon Hull, City of",
        "",
        "573300"
    ],
    [
        "Leicester",
        "52.6333",
        "-1.1333",
        "United Kingdom",
        "GB",
        "Leicester",
        "",
        "508916"
    ],
    [
        "Edinburgh",
        "55.9530",
        "-3.1890",
        "United Kingdom",
        "GB",
        "Edinburgh, City of",
        "",
        "488050"
    ],
    [
        "Caerdydd",
        "51.4833",
        "-3.1833",
        "United Kingdom",
        "GB",
        "Cardiff",
        "",
        "479000"
    ],
    [
        "Stoke-on-Trent",
        "53.0000",
        "-2.1833",
        "United Kingdom",
        "GB",
        "Stoke-on-Trent",
        "",
        "372775"
    ],
    [
        "Coventry",
        "52.4081",
        "-1.5106",
        "United Kingdom",
        "GB",
        "Coventry",
        "",
        "362690"
    ],
    [
        "Reading",
        "51.4542",
        "-0.9731",
        "United Kingdom",
        "GB",
        "Reading",
        "",
        "337108"
    ],
    [
        "Belfast",
        "54.5964",
        "-5.9300",
        "United Kingdom",
        "GB",
        "Belfast",
        "",
        "333871"
    ],
    [
        "Derby",
        "52.9167",
        "-1.4667",
        "United Kingdom",
        "GB",
        "Derby",
        "",
        "270500"
    ],
    [
        "Plymouth",
        "50.3714",
        "-4.1422",
        "United Kingdom",
        "GB",
        "Plymouth",
        "",
        "267918"
    ],
    [
        "Wolverhampton",
        "52.5833",
        "-2.1333",
        "United Kingdom",
        "GB",
        "Wolverhampton",
        "",
        "254406"
    ],
    [
        "Abertawe",
        "51.6167",
        "-3.9500",
        "United Kingdom",
        "GB",
        "Swansea",
        "",
        "245508"
    ],
    [
        "Milton Keynes",
        "52.0400",
        "-0.7600",
        "United Kingdom",
        "GB",
        "Milton Keynes",
        "",
        "229941"
    ],
    [
        "Aberdeen",
        "57.1500",
        "-2.1100",
        "United Kingdom",
        "GB",
        "Aberdeen City",
        "",
        "214610"
    ],
    [
        "Norwich",
        "52.6300",
        "1.2970",
        "United Kingdom",
        "GB",
        "Norfolk",
        "",
        "213166"
    ],
    [
        "Luton",
        "51.8783",
        "-0.4147",
        "United Kingdom",
        "GB",
        "Luton",
        "",
        "213052"
    ],
    [
        "Islington",
        "51.5440",
        "-0.1027",
        "United Kingdom",
        "GB",
        "Islington",
        "",
        "206125"
    ],
    [
        "Swindon",
        "51.5600",
        "-1.7800",
        "United Kingdom",
        "GB",
        "Swindon",
        "",
        "192599"
    ],
    [
        "Croydon",
        "51.3727",
        "-0.1099",
        "United Kingdom",
        "GB",
        "Croydon",
        "",
        "192064"
    ],
    [
        "Basildon",
        "51.5761",
        "0.4886",
        "United Kingdom",
        "GB",
        "Essex",
        "",
        "185900"
    ],
    [
        "Bournemouth",
        "50.7200",
        "-1.8800",
        "United Kingdom",
        "GB",
        "Bournemouth",
        "",
        "183491"
    ],
    [
        "Worthing",
        "50.8147",
        "-0.3714",
        "United Kingdom",
        "GB",
        "West Sussex",
        "",
        "183000"
    ],
    [
        "Ipswich",
        "52.0594",
        "1.1556",
        "United Kingdom",
        "GB",
        "Suffolk",
        "",
        "180000"
    ],
    [
        "Middlesbrough",
        "54.5767",
        "-1.2355",
        "United Kingdom",
        "GB",
        "Redcar and Cleveland",
        "",
        "174700"
    ],
    [
        "Sunderland",
        "54.9061",
        "-1.3811",
        "United Kingdom",
        "GB",
        "Sunderland",
        "",
        "174286"
    ],
    [
        "Ilford",
        "51.5588",
        "0.0855",
        "United Kingdom",
        "GB",
        "Redbridge",
        "",
        "168168"
    ],
    [
        "Warrington",
        "53.3917",
        "-2.5972",
        "United Kingdom",
        "GB",
        "Warrington",
        "",
        "165456"
    ],
    [
        "Slough",
        "51.5100",
        "-0.5900",
        "United Kingdom",
        "GB",
        "Slough",
        "",
        "164455"
    ],
    [
        "Huddersfield",
        "53.6450",
        "-1.7798",
        "United Kingdom",
        "GB",
        "Kirklees",
        "",
        "162949"
    ],
    [
        "Oxford",
        "51.7519",
        "-1.2578",
        "United Kingdom",
        "GB",
        "Oxfordshire",
        "",
        "154600"
    ],
    [
        "York",
        "53.9583",
        "-1.0803",
        "United Kingdom",
        "GB",
        "York",
        "",
        "153717"
    ],
    [
        "Poole",
        "50.7167",
        "-1.9833",
        "United Kingdom",
        "GB",
        "Poole",
        "",
        "151500"
    ],
    [
        "Harrow",
        "51.5836",
        "-0.3464",
        "United Kingdom",
        "GB",
        "Harrow",
        "",
        "149246"
    ],
    [
        "Dundee",
        "56.4620",
        "-2.9707",
        "United Kingdom",
        "GB",
        "Dundee City",
        "",
        "148270"
    ],
    [
        "Saint Albans",
        "51.7550",
        "-0.3360",
        "United Kingdom",
        "GB",
        "Hertfordshire",
        "",
        "147373"
    ],
    [
        "Telford",
        "52.6766",
        "-2.4469",
        "United Kingdom",
        "GB",
        "Telford and Wrekin",
        "",
        "142723"
    ],
    [
        "Blackpool",
        "53.8142",
        "-3.0503",
        "United Kingdom",
        "GB",
        "Blackpool",
        "",
        "139720"
    ],
    [
        "Brighton",
        "50.8429",
        "-0.1313",
        "United Kingdom",
        "GB",
        "Brighton and Hove",
        "",
        "134293"
    ],
    [
        "Sale",
        "53.4240",
        "-2.3220",
        "United Kingdom",
        "GB",
        "Trafford",
        "",
        "134022"
    ],
    [
        "Enfield",
        "51.6522",
        "-0.0808",
        "United Kingdom",
        "GB",
        "Enfield",
        "",
        "132640"
    ],
    [
        "Tottenham",
        "51.5880",
        "-0.0720",
        "United Kingdom",
        "GB",
        "Haringey",
        "",
        "129237"
    ],
    [
        "Bolton",
        "53.5780",
        "-2.4290",
        "United Kingdom",
        "GB",
        "Bolton",
        "",
        "128139"
    ],
    [
        "Newport",
        "51.5833",
        "-3.0000",
        "United Kingdom",
        "GB",
        "Newport",
        "",
        "128060"
    ],
    [
        "High Wycombe",
        "51.6287",
        "-0.7482",
        "United Kingdom",
        "GB",
        "Buckinghamshire",
        "",
        "125257"
    ],
    [
        "Exeter",
        "50.7167",
        "-3.5333",
        "United Kingdom",
        "GB",
        "Devon",
        "",
        "124180"
    ],
    [
        "Solihull",
        "52.4130",
        "-1.7780",
        "United Kingdom",
        "GB",
        "Solihull",
        "",
        "123187"
    ],
    [
        "Romford",
        "51.5768",
        "0.1801",
        "United Kingdom",
        "GB",
        "Havering",
        "",
        "122854"
    ],
    [
        "Preston",
        "53.7590",
        "-2.6990",
        "United Kingdom",
        "GB",
        "Lancashire",
        "",
        "122719"
    ],
    [
        "Gateshead",
        "54.9500",
        "-1.6000",
        "United Kingdom",
        "GB",
        "Gateshead",
        "",
        "120046"
    ],
    [
        "Blackburn",
        "53.7480",
        "-2.4820",
        "United Kingdom",
        "GB",
        "Blackburn with Darwen",
        "",
        "117963"
    ],
    [
        "Cheltenham",
        "51.9000",
        "-2.0667",
        "United Kingdom",
        "GB",
        "Gloucestershire",
        "",
        "116447"
    ],
    [
        "Basingstoke",
        "51.2667",
        "-1.0876",
        "United Kingdom",
        "GB",
        "Hampshire",
        "",
        "113776"
    ],
    [
        "Maidstone",
        "51.2720",
        "0.5290",
        "United Kingdom",
        "GB",
        "Kent",
        "",
        "113137"
    ],
    [
        "Colchester",
        "51.8917",
        "0.9030",
        "United Kingdom",
        "GB",
        "Essex",
        "",
        "111921"
    ],
    [
        "Chelmsford",
        "51.7361",
        "0.4798",
        "United Kingdom",
        "GB",
        "Essex",
        "",
        "111511"
    ],
    [
        "Wythenshawe",
        "53.3920",
        "-2.2640",
        "United Kingdom",
        "GB",
        "Manchester",
        "",
        "110000"
    ],
    [
        "Doncaster",
        "53.5150",
        "-1.1330",
        "United Kingdom",
        "GB",
        "Doncaster",
        "",
        "109805"
    ],
    [
        "Rotherham",
        "53.4300",
        "-1.3570",
        "United Kingdom",
        "GB",
        "Rotherham",
        "",
        "109691"
    ],
    [
        "Walthamstow",
        "51.5900",
        "-0.0000",
        "United Kingdom",
        "GB",
        "Waltham Forest",
        "",
        "109424"
    ],
    [
        "Rochdale",
        "53.6136",
        "-2.1610",
        "United Kingdom",
        "GB",
        "Rochdale",
        "",
        "107926"
    ],
    [
        "Bedford",
        "52.1350",
        "-0.4700",
        "United Kingdom",
        "GB",
        "Bedford",
        "",
        "106940"
    ],
    [
        "Crawley",
        "51.1092",
        "-0.1872",
        "United Kingdom",
        "GB",
        "West Sussex",
        "",
        "106597"
    ],
    [
        "Mansfield",
        "53.1500",
        "-1.2000",
        "United Kingdom",
        "GB",
        "Nottinghamshire",
        "",
        "106556"
    ],
    [
        "Dagenham",
        "51.5397",
        "0.1422",
        "United Kingdom",
        "GB",
        "Barking and Dagenham",
        "",
        "106247"
    ],
    [
        "Stockport",
        "53.4083",
        "-2.1494",
        "United Kingdom",
        "GB",
        "Stockport",
        "",
        "105878"
    ],
    [
        "Darlington",
        "54.5270",
        "-1.5526",
        "United Kingdom",
        "GB",
        "Darlington",
        "",
        "105564"
    ],
    [
        "Fyfield",
        "51.7390",
        "0.2722",
        "United Kingdom",
        "GB",
        "Essex",
        "",
        "104234"
    ],
    [
        "Gillingham",
        "51.3850",
        "0.5500",
        "United Kingdom",
        "GB",
        "Medway",
        "",
        "104157"
    ],
    [
        "Salford",
        "53.4830",
        "-2.2931",
        "United Kingdom",
        "GB",
        "Salford",
        "",
        "103886"
    ],
    [
        "Eastbourne",
        "50.7700",
        "0.2800",
        "United Kingdom",
        "GB",
        "East Sussex",
        "",
        "103745"
    ],
    [
        "Wigan",
        "53.5448",
        "-2.6318",
        "United Kingdom",
        "GB",
        "Wigan",
        "",
        "103608"
    ],
    [
        "Hounslow",
        "51.4668",
        "-0.3750",
        "United Kingdom",
        "GB",
        "Hounslow",
        "",
        "103337"
    ],
    [
        "Wembley",
        "51.5528",
        "-0.2979",
        "United Kingdom",
        "GB",
        "Brent",
        "",
        "102856"
    ],
    [
        "Saint Helens",
        "53.4541",
        "-2.7461",
        "United Kingdom",
        "GB",
        "St. Helens",
        "",
        "102629"
    ],
    [
        "Worcester",
        "52.1920",
        "-2.2200",
        "United Kingdom",
        "GB",
        "Worcestershire",
        "",
        "101328"
    ],
    [
        "Wakefield",
        "53.6800",
        "-1.4900",
        "United Kingdom",
        "GB",
        "Wakefield",
        "",
        "99251"
    ],
    [
        "Lincoln",
        "53.2344",
        "-0.5386",
        "United Kingdom",
        "GB",
        "Lincolnshire",
        "",
        "97541"
    ],
    [
        "Hemel Hempstead",
        "51.7526",
        "-0.4692",
        "United Kingdom",
        "GB",
        "Hertfordshire",
        "",
        "97500"
    ],
    [
        "Watford",
        "51.6550",
        "-0.3957",
        "United Kingdom",
        "GB",
        "Hertfordshire",
        "",
        "96800"
    ],
    [
        "Oldham",
        "53.5444",
        "-2.1169",
        "United Kingdom",
        "GB",
        "Oldham",
        "",
        "96555"
    ],
    [
        "Sutton Coldfield",
        "52.5630",
        "-1.8220",
        "United Kingdom",
        "GB",
        "Birmingham",
        "",
        "95107"
    ],
    [
        "Kettering",
        "52.3931",
        "-0.7229",
        "United Kingdom",
        "GB",
        "Northamptonshire",
        "",
        "93475"
    ],
    [
        "Hastings",
        "50.8500",
        "0.5700",
        "United Kingdom",
        "GB",
        "East Sussex",
        "",
        "92855"
    ],
    [
        "Hartlepool",
        "54.6900",
        "-1.2100",
        "United Kingdom",
        "GB",
        "Hartlepool",
        "",
        "92000"
    ],
    [
        "Hove",
        "50.8352",
        "-0.1758",
        "United Kingdom",
        "GB",
        "Brighton and Hove",
        "",
        "91900"
    ],
    [
        "Barnsley",
        "53.5537",
        "-1.4791",
        "United Kingdom",
        "GB",
        "Barnsley",
        "",
        "91297"
    ],
    [
        "Southport",
        "53.6475",
        "-3.0053",
        "United Kingdom",
        "GB",
        "Sefton",
        "",
        "90381"
    ],
    [
        "Bath",
        "51.3800",
        "-2.3600",
        "United Kingdom",
        "GB",
        "Bath and North East Somerset",
        "",
        "88859"
    ],
    [
        "Birkenhead",
        "53.3930",
        "-3.0140",
        "United Kingdom",
        "GB",
        "Wirral",
        "",
        "88818"
    ],
    [
        "Grimsby",
        "53.5595",
        "-0.0680",
        "United Kingdom",
        "GB",
        "North East Lincolnshire",
        "",
        "88243"
    ],
    [
        "Halifax",
        "53.7250",
        "-1.8630",
        "United Kingdom",
        "GB",
        "Calderdale",
        "",
        "88134"
    ],
    [
        "Bromley",
        "51.4070",
        "0.0210",
        "United Kingdom",
        "GB",
        "Bromley",
        "",
        "87889"
    ],
    [
        "Fulham",
        "51.4828",
        "-0.1950",
        "United Kingdom",
        "GB",
        "Hammersmith and Fulham",
        "",
        "87161"
    ],
    [
        "Nuneaton",
        "52.5230",
        "-1.4680",
        "United Kingdom",
        "GB",
        "Warwickshire",
        "",
        "86552"
    ],
    [
        "Derry",
        "54.9917",
        "-7.3417",
        "United Kingdom",
        "GB",
        "Derry and Strabane",
        "",
        "85016"
    ],
    [
        "Ealing",
        "51.5175",
        "-0.2988",
        "United Kingdom",
        "GB",
        "Ealing",
        "",
        "85014"
    ],
    [
        "Stockton-on-Tees",
        "54.5700",
        "-1.3200",
        "United Kingdom",
        "GB",
        "Stockton-on-Tees",
        "",
        "85000"
    ],
    [
        "Woolwich",
        "51.4880",
        "0.0630",
        "United Kingdom",
        "GB",
        "Greenwich",
        "",
        "84959"
    ],
    [
        "Bracknell",
        "51.4160",
        "-0.7490",
        "United Kingdom",
        "GB",
        "Bracknell Forest",
        "",
        "84469"
    ],
    [
        "Hayes",
        "51.5127",
        "-0.4211",
        "United Kingdom",
        "GB",
        "Hillingdon",
        "",
        "83564"
    ],
    [
        "Edmonton",
        "51.6154",
        "-0.0708",
        "United Kingdom",
        "GB",
        "Enfield",
        "",
        "82472"
    ],
    [
        "Scunthorpe",
        "53.5809",
        "-0.6502",
        "United Kingdom",
        "GB",
        "North Lincolnshire",
        "",
        "82334"
    ],
    [
        "Redditch",
        "52.3069",
        "-1.9492",
        "United Kingdom",
        "GB",
        "Worcestershire",
        "",
        "81919"
    ],
    [
        "Chester",
        "53.1900",
        "-2.8900",
        "United Kingdom",
        "GB",
        "Cheshire West and Chester",
        "",
        "79645"
    ],
    [
        "Dudley",
        "52.5080",
        "-2.0890",
        "United Kingdom",
        "GB",
        "Dudley",
        "",
        "79379"
    ],
    [
        "Bury",
        "53.5930",
        "-2.2980",
        "United Kingdom",
        "GB",
        "Bury",
        "",
        "78723"
    ],
    [
        "Brixton",
        "51.4630",
        "-0.1060",
        "United Kingdom",
        "GB",
        "Lambeth",
        "",
        "78536"
    ],
    [
        "West Bromwich",
        "52.5190",
        "-1.9950",
        "United Kingdom",
        "GB",
        "Sandwell",
        "",
        "77997"
    ],
    [
        "Paisley",
        "55.8466",
        "-4.4236",
        "United Kingdom",
        "GB",
        "Renfrewshire",
        "",
        "77310"
    ],
    [
        "Guildford",
        "51.2365",
        "-0.5703",
        "United Kingdom",
        "GB",
        "Surrey",
        "",
        "77057"
    ],
    [
        "Chatham",
        "51.3700",
        "0.5200",
        "United Kingdom",
        "GB",
        "Medway",
        "",
        "76792"
    ],
    [
        "Edgware",
        "51.6185",
        "-0.2729",
        "United Kingdom",
        "GB",
        "Barnet",
        "",
        "76506"
    ],
    [
        "East Ham",
        "51.5323",
        "0.0554",
        "United Kingdom",
        "GB",
        "Newham",
        "",
        "76186"
    ],
    [
        "Weston-super-Mare",
        "51.3460",
        "-2.9770",
        "United Kingdom",
        "GB",
        "North Somerset",
        "",
        "76143"
    ],
    [
        "East Kilbride",
        "55.7645",
        "-4.1771",
        "United Kingdom",
        "GB",
        "South Lanarkshire",
        "",
        "75390"
    ],
    [
        "South Shields",
        "54.9950",
        "-1.4300",
        "United Kingdom",
        "GB",
        "South Tyneside",
        "",
        "75337"
    ],
    [
        "Carlisle",
        "54.8910",
        "-2.9440",
        "United Kingdom",
        "GB",
        "Cumbria",
        "",
        "75306"
    ],
    [
        "Newcastle under Lyme",
        "53.0109",
        "-2.2278",
        "United Kingdom",
        "GB",
        "Staffordshire",
        "",
        "75082"
    ],
    [
        "Harrogate",
        "53.9919",
        "-1.5378",
        "United Kingdom",
        "GB",
        "North Yorkshire",
        "",
        "75070"
    ],
    [
        "Ashford",
        "51.1465",
        "0.8676",
        "United Kingdom",
        "GB",
        "Kent",
        "",
        "74204"
    ],
    [
        "Gravesend",
        "51.4415",
        "0.3685",
        "United Kingdom",
        "GB",
        "Kent",
        "",
        "74000"
    ],
    [
        "Burnley",
        "53.7890",
        "-2.2480",
        "United Kingdom",
        "GB",
        "Lancashire",
        "",
        "73021"
    ],
    [
        "Burton upon Trent",
        "52.8019",
        "-1.6367",
        "United Kingdom",
        "GB",
        "Staffordshire",
        "",
        "72299"
    ],
    [
        "Crewe",
        "53.0990",
        "-2.4400",
        "United Kingdom",
        "GB",
        "Cheshire East",
        "",
        "71722"
    ],
    [
        "Shrewsbury",
        "52.7080",
        "-2.7540",
        "United Kingdom",
        "GB",
        "Shropshire",
        "",
        "71715"
    ],
    [
        "Gosport",
        "50.7948",
        "-1.1243",
        "United Kingdom",
        "GB",
        "Hampshire",
        "",
        "71529"
    ],
    [
        "Lisburn",
        "54.5167",
        "-6.0333",
        "United Kingdom",
        "GB",
        "Lisburn and Castlereagh",
        "",
        "71465"
    ],
    [
        "Lowestoft",
        "52.4800",
        "1.7500",
        "United Kingdom",
        "GB",
        "Suffolk",
        "",
        "71010"
    ],
    [
        "Rugby",
        "52.3700",
        "-1.2600",
        "United Kingdom",
        "GB",
        "Warwickshire",
        "",
        "70628"
    ],
    [
        "Uxbridge",
        "51.5404",
        "-0.4778",
        "United Kingdom",
        "GB",
        "Hillingdon",
        "",
        "70560"
    ],
    [
        "Inverness",
        "57.4781",
        "-4.2233",
        "United Kingdom",
        "GB",
        "Highland",
        "",
        "70000"
    ],
    [
        "Keighley",
        "53.8670",
        "-1.9110",
        "United Kingdom",
        "GB",
        "Bradford",
        "",
        "70000"
    ],
    [
        "Southall",
        "51.5121",
        "-0.3779",
        "United Kingdom",
        "GB",
        "Ealing",
        "",
        "69857"
    ],
    [
        "Maidenhead",
        "51.5217",
        "-0.7177",
        "United Kingdom",
        "GB",
        "Windsor and Maidenhead",
        "",
        "69309"
    ],
    [
        "Stafford",
        "52.8066",
        "-2.1171",
        "United Kingdom",
        "GB",
        "Staffordshire",
        "",
        "68472"
    ],
    [
        "Wimbledon",
        "51.4220",
        "-0.2080",
        "United Kingdom",
        "GB",
        "Merton",
        "",
        "68187"
    ],
    [
        "Walsall",
        "52.5800",
        "-1.9800",
        "United Kingdom",
        "GB",
        "Walsall",
        "",
        "67594"
    ],
    [
        "Tynemouth",
        "55.0170",
        "-1.4230",
        "United Kingdom",
        "GB",
        "North Tyneside",
        "",
        "67519"
    ],
    [
        "Washington",
        "54.9000",
        "-1.5200",
        "United Kingdom",
        "GB",
        "Sunderland",
        "",
        "67085"
    ],
    [
        "Loughborough",
        "52.7705",
        "-1.2046",
        "United Kingdom",
        "GB",
        "Leicestershire",
        "",
        "66611"
    ],
    [
        "Chingford",
        "51.6310",
        "0.0160",
        "United Kingdom",
        "GB",
        "Waltham Forest",
        "",
        "66211"
    ],
    [
        "Thornton Heath",
        "51.4002",
        "-0.1086",
        "United Kingdom",
        "GB",
        "Croydon",
        "",
        "65812"
    ],
    [
        "Finchley",
        "51.5990",
        "-0.1870",
        "United Kingdom",
        "GB",
        "Barnet",
        "",
        "65812"
    ],
    [
        "Wrecsam",
        "53.0460",
        "-2.9930",
        "United Kingdom",
        "GB",
        "Wrexham",
        "",
        "65692"
    ],
    [
        "Torquay",
        "50.4700",
        "-3.5300",
        "United Kingdom",
        "GB",
        "Torbay",
        "",
        "65245"
    ],
    [
        "Farnborough",
        "51.2900",
        "-0.7500",
        "United Kingdom",
        "GB",
        "Hampshire",
        "",
        "65034"
    ],
    [
        "Kensington",
        "51.5000",
        "-0.1900",
        "United Kingdom",
        "GB",
        "Kensington and Chelsea",
        "",
        "64681"
    ],
    [
        "Waterlooville",
        "50.8800",
        "-1.0300",
        "United Kingdom",
        "GB",
        "Hampshire",
        "",
        "64350"
    ],
    [
        "Hornchurch",
        "51.5565",
        "0.2128",
        "United Kingdom",
        "GB",
        "Havering",
        "",
        "63583"
    ],
    [
        "Mitcham",
        "51.4009",
        "-0.1517",
        "United Kingdom",
        "GB",
        "Merton",
        "",
        "63393"
    ],
    [
        "Feltham",
        "51.4496",
        "-0.4089",
        "United Kingdom",
        "GB",
        "Hounslow",
        "",
        "63368"
    ],
    [
        "Stourbridge",
        "52.4575",
        "-2.1479",
        "United Kingdom",
        "GB",
        "Dudley",
        "",
        "63298"
    ],
    [
        "Rochester",
        "51.3750",
        "0.5000",
        "United Kingdom",
        "GB",
        "Medway",
        "",
        "62982"
    ],
    [
        "Dewsbury",
        "53.6910",
        "-1.6330",
        "United Kingdom",
        "GB",
        "Kirklees",
        "",
        "62945"
    ],
    [
        "Woking",
        "51.3162",
        "-0.5610",
        "United Kingdom",
        "GB",
        "Surrey",
        "",
        "62796"
    ],
    [
        "Rhondda",
        "51.6159",
        "-3.4175",
        "United Kingdom",
        "GB",
        "Rhondda Cynon Taff",
        "",
        "62545"
    ],
    [
        "Sittingbourne",
        "51.3400",
        "0.7400",
        "United Kingdom",
        "GB",
        "Kent",
        "",
        "62500"
    ],
    [
        "Acton",
        "51.5135",
        "-0.2707",
        "United Kingdom",
        "GB",
        "Ealing",
        "",
        "62480"
    ],
    [
        "Twickenham",
        "51.4490",
        "-0.3370",
        "United Kingdom",
        "GB",
        "Richmond upon Thames",
        "",
        "62148"
    ],
    [
        "Runcorn",
        "53.3410",
        "-2.7290",
        "United Kingdom",
        "GB",
        "Halton",
        "",
        "61789"
    ],
    [
        "Scarborough",
        "54.2773",
        "-0.4017",
        "United Kingdom",
        "GB",
        "North Yorkshire",
        "",
        "61749"
    ],
    [
        "Wandsworth",
        "51.4550",
        "-0.1920",
        "United Kingdom",
        "GB",
        "Wandsworth",
        "",
        "61594"
    ],
    [
        "Widnes",
        "53.3630",
        "-2.7280",
        "United Kingdom",
        "GB",
        "Halton",
        "",
        "61464"
    ],
    [
        "Margate",
        "51.3850",
        "1.3838",
        "United Kingdom",
        "GB",
        "Kent",
        "",
        "61223"
    ],
    [
        "Bangor",
        "54.6600",
        "-5.6700",
        "United Kingdom",
        "GB",
        "Ards and North Down",
        "",
        "61011"
    ],
    [
        "Morecambe",
        "54.0730",
        "-2.8700",
        "United Kingdom",
        "GB",
        "Lancashire",
        "",
        "60768"
    ],
    [
        "Taunton",
        "51.0190",
        "-3.1000",
        "United Kingdom",
        "GB",
        "Somerset",
        "",
        "60479"
    ],
    [
        "Wallasey",
        "53.4158",
        "-3.0233",
        "United Kingdom",
        "GB",
        "Wirral",
        "",
        "60284"
    ],
    [
        "Royal Tunbridge Wells",
        "51.1320",
        "0.2630",
        "United Kingdom",
        "GB",
        "Kent",
        "",
        "59947"
    ],
    [
        "Barking",
        "51.5400",
        "0.0800",
        "United Kingdom",
        "GB",
        "Barking and Dagenham",
        "",
        "59068"
    ],
    [
        "Aylesbury",
        "51.8168",
        "-0.8124",
        "United Kingdom",
        "GB",
        "Buckinghamshire",
        "",
        "58740"
    ],
    [
        "Ruislip",
        "51.5760",
        "-0.4330",
        "United Kingdom",
        "GB",
        "Hillingdon",
        "",
        "58217"
    ],
    [
        "Halesowen",
        "52.4502",
        "-2.0509",
        "United Kingdom",
        "GB",
        "Dudley",
        "",
        "58135"
    ],
    [
        "Streatham",
        "51.4279",
        "-0.1235",
        "United Kingdom",
        "GB",
        "Lambeth",
        "",
        "58055"
    ],
    [
        "Livingston",
        "55.8834",
        "-3.5157",
        "United Kingdom",
        "GB",
        "West Lothian",
        "",
        "57030"
    ],
    [
        "Clacton-on-Sea",
        "51.7918",
        "1.1457",
        "United Kingdom",
        "GB",
        "Essex",
        "",
        "56874"
    ],
    [
        "Barrow in Furness",
        "54.1108",
        "-3.2261",
        "United Kingdom",
        "GB",
        "Cumbria",
        "",
        "56745"
    ],
    [
        "Hereford",
        "52.0565",
        "-2.7160",
        "United Kingdom",
        "GB",
        "Herefordshire",
        "",
        "55955"
    ],
    [
        "Ellesmere Port",
        "53.2790",
        "-2.8970",
        "United Kingdom",
        "GB",
        "Cheshire West and Chester",
        "",
        "55715"
    ],
    [
        "Kidderminster",
        "52.3885",
        "-2.2490",
        "United Kingdom",
        "GB",
        "Worcestershire",
        "",
        "55530"
    ],
    [
        "Canterbury",
        "51.2800",
        "1.0800",
        "United Kingdom",
        "GB",
        "Kent",
        "",
        "55240"
    ],
    [
        "Corby",
        "52.4914",
        "-0.6965",
        "United Kingdom",
        "GB",
        "Northamptonshire",
        "",
        "54927"
    ],
    [
        "Brentwood",
        "51.6204",
        "0.3050",
        "United Kingdom",
        "GB",
        "Essex",
        "",
        "54885"
    ],
    [
        "Hamilton",
        "55.7770",
        "-4.0390",
        "United Kingdom",
        "GB",
        "South Lanarkshire",
        "",
        "54230"
    ],
    [
        "Dunfermline",
        "56.0719",
        "-3.4393",
        "United Kingdom",
        "GB",
        "Fife",
        "",
        "54050"
    ],
    [
        "Braintree",
        "51.8780",
        "0.5500",
        "United Kingdom",
        "GB",
        "Essex",
        "",
        "53477"
    ],
    [
        "Weymouth",
        "50.6130",
        "-2.4570",
        "United Kingdom",
        "GB",
        "Dorset",
        "",
        "53068"
    ],
    [
        "Hendon",
        "51.5837",
        "-0.2252",
        "United Kingdom",
        "GB",
        "Barnet",
        "",
        "52972"
    ],
    [
        "Altrincham",
        "53.3838",
        "-2.3547",
        "United Kingdom",
        "GB",
        "Trafford",
        "",
        "52419"
    ],
    [
        "Lancaster",
        "54.0470",
        "-2.8010",
        "United Kingdom",
        "GB",
        "Lancashire",
        "",
        "52234"
    ],
    [
        "Barri",
        "51.4050",
        "-3.2700",
        "United Kingdom",
        "GB",
        "Vale of Glamorgan, The",
        "",
        "51502"
    ],
    [
        "Macclesfield",
        "53.2581",
        "-2.1274",
        "United Kingdom",
        "GB",
        "Cheshire East",
        "",
        "51482"
    ],
    [
        "Bootle",
        "53.4457",
        "-2.9891",
        "United Kingdom",
        "GB",
        "Sefton",
        "",
        "51394"
    ],
    [
        "Stratford",
        "51.5423",
        "-0.0026",
        "United Kingdom",
        "GB",
        "Newham",
        "",
        "51387"
    ],
    [
        "Horsham",
        "51.0620",
        "-0.3250",
        "United Kingdom",
        "GB",
        "West Sussex",
        "",
        "50934"
    ],
    [
        "Cumbernauld",
        "55.9450",
        "-3.9940",
        "United Kingdom",
        "GB",
        "North Lanarkshire",
        "",
        "50430"
    ],
    [
        "Rowley Regis",
        "52.4800",
        "-2.0600",
        "United Kingdom",
        "GB",
        "Sandwell",
        "",
        "50257"
    ],
    [
        "Kirkcaldy",
        "56.1107",
        "-3.1674",
        "United Kingdom",
        "GB",
        "Fife",
        "",
        "50180"
    ],
    [
        "Crosby",
        "53.4872",
        "-3.0343",
        "United Kingdom",
        "GB",
        "Sefton",
        "",
        "50044"
    ],
    [
        "Leith",
        "55.9800",
        "-3.1700",
        "United Kingdom",
        "GB",
        "Edinburgh, City of",
        "",
        "50030"
    ],
    [
        "Royal Leamington Spa",
        "52.2920",
        "-1.5370",
        "United Kingdom",
        "GB",
        "Warwickshire",
        "",
        "49662"
    ],
    [
        "Llanelli",
        "51.6840",
        "-4.1630",
        "United Kingdom",
        "GB",
        "Carmarthenshire",
        "",
        "49591"
    ],
    [
        "Batley",
        "53.7160",
        "-1.6270",
        "United Kingdom",
        "GB",
        "Kirklees",
        "",
        "49448"
    ],
    [
        "Pen-y-Bont ar Ogwr",
        "51.5072",
        "-3.5784",
        "United Kingdom",
        "GB",
        "Bridgend",
        "",
        "49404"
    ],
    [
        "Wellingborough",
        "52.2939",
        "-0.6964",
        "United Kingdom",
        "GB",
        "Northamptonshire",
        "",
        "49128"
    ],
    [
        "Sutton in Ashfield",
        "53.1250",
        "-1.2610",
        "United Kingdom",
        "GB",
        "Nottinghamshire",
        "",
        "49023"
    ],
    [
        "Paignton",
        "50.4353",
        "-3.5625",
        "United Kingdom",
        "GB",
        "Devon",
        "",
        "49021"
    ],
    [
        "Eltham",
        "51.4510",
        "0.0520",
        "United Kingdom",
        "GB",
        "Greenwich",
        "",
        "48964"
    ],
    [
        "Cwmbran",
        "51.6530",
        "-3.0210",
        "United Kingdom",
        "GB",
        "Torfaen",
        "",
        "48535"
    ],
    [
        "Christchurch",
        "50.7300",
        "-1.7800",
        "United Kingdom",
        "GB",
        "Dorset",
        "",
        "48368"
    ],
    [
        "Morden",
        "51.4015",
        "-0.1949",
        "United Kingdom",
        "GB",
        "Merton",
        "",
        "48233"
    ],
    [
        "Durham",
        "54.7761",
        "-1.5733",
        "United Kingdom",
        "GB",
        "Durham",
        "",
        "48069"
    ],
    [
        "Barnet",
        "51.6444",
        "-0.1997",
        "United Kingdom",
        "GB",
        "Barnet",
        "",
        "47359"
    ],
    [
        "West Bridgford",
        "52.9320",
        "-1.1270",
        "United Kingdom",
        "GB",
        "Nottinghamshire",
        "",
        "47109"
    ],
    [
        "Perth",
        "56.3970",
        "-3.4370",
        "United Kingdom",
        "GB",
        "Perth and Kinross",
        "",
        "46960"
    ],
    [
        "Stretford",
        "53.4466",
        "-2.3086",
        "United Kingdom",
        "GB",
        "Trafford",
        "",
        "46910"
    ],
    [
        "Banbury",
        "52.0610",
        "-1.3360",
        "United Kingdom",
        "GB",
        "Oxfordshire",
        "",
        "46853"
    ],
    [
        "Beckenham",
        "51.4080",
        "-0.0220",
        "United Kingdom",
        "GB",
        "Bromley",
        "",
        "46844"
    ],
    [
        "Greenford",
        "51.5299",
        "-0.3488",
        "United Kingdom",
        "GB",
        "Ealing",
        "",
        "46787"
    ],
    [
        "Wokingham",
        "51.4100",
        "-0.8400",
        "United Kingdom",
        "GB",
        "Wokingham",
        "",
        "46745"
    ],
    [
        "Folkestone",
        "51.0810",
        "1.1660",
        "United Kingdom",
        "GB",
        "Kent",
        "",
        "46698"
    ],
    [
        "Welwyn Garden City",
        "51.8062",
        "-0.1932",
        "United Kingdom",
        "GB",
        "Hertfordshire",
        "",
        "46619"
    ],
    [
        "Ayr",
        "55.4580",
        "-4.6290",
        "United Kingdom",
        "GB",
        "South Ayrshire",
        "",
        "46490"
    ],
    [
        "Kilmarnock",
        "55.6111",
        "-4.4957",
        "United Kingdom",
        "GB",
        "East Ayrshire",
        "",
        "46450"
    ],
    [
        "Havant",
        "50.8500",
        "-0.9800",
        "United Kingdom",
        "GB",
        "Hampshire",
        "",
        "45826"
    ],
    [
        "Chippenham",
        "51.4585",
        "-2.1158",
        "United Kingdom",
        "GB",
        "Wiltshire",
        "",
        "45620"
    ],
    [
        "Erith",
        "51.4800",
        "0.1778",
        "United Kingdom",
        "GB",
        "Bexley",
        "",
        "45345"
    ],
    [
        "Hinckley",
        "52.5413",
        "-1.3725",
        "United Kingdom",
        "GB",
        "Leicestershire",
        "",
        "45249"
    ],
    [
        "Ashton",
        "53.4897",
        "-2.0952",
        "United Kingdom",
        "GB",
        "Tameside",
        "",
        "45198"
    ],
    [
        "Winchester",
        "51.0632",
        "-1.3080",
        "United Kingdom",
        "GB",
        "Hampshire",
        "",
        "45184"
    ],
    [
        "Surbiton",
        "51.3940",
        "-0.3070",
        "United Kingdom",
        "GB",
        "Kingston upon Thames",
        "",
        "45132"
    ],
    [
        "Yeovil",
        "50.9452",
        "-2.6370",
        "United Kingdom",
        "GB",
        "Somerset",
        "",
        "45000"
    ],
    [
        "Catford",
        "51.4452",
        "-0.0207",
        "United Kingdom",
        "GB",
        "Lewisham",
        "",
        "44905"
    ],
    [
        "Grantham",
        "52.9180",
        "-0.6380",
        "United Kingdom",
        "GB",
        "Lincolnshire",
        "",
        "44580"
    ],
    [
        "Morley",
        "53.7492",
        "-1.6023",
        "United Kingdom",
        "GB",
        "Leeds",
        "",
        "44440"
    ],
    [
        "Cheshunt",
        "51.7020",
        "-0.0350",
        "United Kingdom",
        "GB",
        "Hertfordshire",
        "",
        "44000"
    ],
    [
        "Coatbridge",
        "55.8625",
        "-4.0266",
        "United Kingdom",
        "GB",
        "North Lanarkshire",
        "",
        "43920"
    ],
    [
        "Wallsend",
        "54.9910",
        "-1.5340",
        "United Kingdom",
        "GB",
        "North Tyneside",
        "",
        "43826"
    ],
    [
        "Merthyr Tudful",
        "51.7430",
        "-3.3780",
        "United Kingdom",
        "GB",
        "Merthyr Tydfil",
        "",
        "43820"
    ],
    [
        "Bexhill",
        "50.8424",
        "0.4676",
        "United Kingdom",
        "GB",
        "East Sussex",
        "",
        "43478"
    ],
    [
        "Sidcup",
        "51.4263",
        "0.1024",
        "United Kingdom",
        "GB",
        "Bexley",
        "",
        "43109"
    ],
    [
        "Kingston upon Thames",
        "51.4103",
        "-0.2995",
        "United Kingdom",
        "GB",
        "Kingston upon Thames",
        "",
        "43013"
    ],
    [
        "Middleton",
        "53.5550",
        "-2.1870",
        "United Kingdom",
        "GB",
        "Rochdale",
        "",
        "42972"
    ],
    [
        "King’s Lynn",
        "52.7543",
        "0.3976",
        "United Kingdom",
        "GB",
        "Norfolk",
        "",
        "42800"
    ],
    [
        "Fareham",
        "50.8500",
        "-1.1800",
        "United Kingdom",
        "GB",
        "Hampshire",
        "",
        "42210"
    ],
    [
        "Greenock",
        "55.9500",
        "-4.7650",
        "United Kingdom",
        "GB",
        "Inverclyde",
        "",
        "41990"
    ],
    [
        "Urmston",
        "53.4487",
        "-2.3747",
        "United Kingdom",
        "GB",
        "Trafford",
        "",
        "41825"
    ],
    [
        "Worksop",
        "53.3042",
        "-1.1244",
        "United Kingdom",
        "GB",
        "Nottinghamshire",
        "",
        "41820"
    ],
    [
        "Sutton",
        "51.3656",
        "-0.1963",
        "United Kingdom",
        "GB",
        "Sutton",
        "",
        "41483"
    ],
    [
        "Caerphilly",
        "51.5780",
        "-3.2180",
        "United Kingdom",
        "GB",
        "Caerphilly",
        "",
        "41402"
    ],
    [
        "Bridgwater",
        "51.1280",
        "-2.9930",
        "United Kingdom",
        "GB",
        "Somerset",
        "",
        "41276"
    ],
    [
        "Leigh",
        "53.4975",
        "-2.5150",
        "United Kingdom",
        "GB",
        "Wigan",
        "",
        "41275"
    ],
    [
        "Newbury",
        "51.4010",
        "-1.3230",
        "United Kingdom",
        "GB",
        "West Berkshire",
        "",
        "41075"
    ],
    [
        "Welling",
        "51.4594",
        "0.1097",
        "United Kingdom",
        "GB",
        "Bexley",
        "",
        "41000"
    ],
    [
        "Kingswood",
        "51.4600",
        "-2.5050",
        "United Kingdom",
        "GB",
        "South Gloucestershire",
        "",
        "40734"
    ],
    [
        "Bury Saint Edmunds",
        "52.2474",
        "0.7183",
        "United Kingdom",
        "GB",
        "Suffolk",
        "",
        "40664"
    ],
    [
        "Kirkby",
        "53.4826",
        "-2.8920",
        "United Kingdom",
        "GB",
        "Knowsley",
        "",
        "40472"
    ],
    [
        "Ramsgate",
        "51.3360",
        "1.4160",
        "United Kingdom",
        "GB",
        "Kent",
        "",
        "40408"
    ],
    [
        "Tonbridge",
        "51.1987",
        "0.2764",
        "United Kingdom",
        "GB",
        "Kent",
        "",
        "40356"
    ],
    [
        "Salisbury",
        "51.0740",
        "-1.7936",
        "United Kingdom",
        "GB",
        "Wiltshire",
        "",
        "40302"
    ],
    [
        "Castleford",
        "53.7160",
        "-1.3560",
        "United Kingdom",
        "GB",
        "Wakefield",
        "",
        "40210"
    ],
    [
        "Bishops Stortford",
        "51.8720",
        "0.1725",
        "United Kingdom",
        "GB",
        "Hertfordshire",
        "",
        "40089"
    ],
    [
        "Abingdon",
        "51.6670",
        "-1.2830",
        "United Kingdom",
        "GB",
        "Oxfordshire",
        "",
        "39809"
    ],
    [
        "Aberdare",
        "51.7130",
        "-3.4450",
        "United Kingdom",
        "GB",
        "Rhondda Cynon Taff",
        "",
        "39550"
    ],
    [
        "Farnham",
        "51.2150",
        "-0.7990",
        "United Kingdom",
        "GB",
        "Surrey",
        "",
        "39488"
    ],
    [
        "Aldridge",
        "52.6060",
        "-1.9179",
        "United Kingdom",
        "GB",
        "Walsall",
        "",
        "39348"
    ],
    [
        "Hatfield",
        "51.7620",
        "-0.2280",
        "United Kingdom",
        "GB",
        "Hertfordshire",
        "",
        "39201"
    ],
    [
        "Cleethorpes",
        "53.5533",
        "-0.0215",
        "United Kingdom",
        "GB",
        "North East Lincolnshire",
        "",
        "38996"
    ],
    [
        "Skelmersdale",
        "53.5500",
        "-2.7760",
        "United Kingdom",
        "GB",
        "Lancashire",
        "",
        "38813"
    ],
    [
        "Tipton",
        "52.5259",
        "-2.0751",
        "United Kingdom",
        "GB",
        "Dudley",
        "",
        "38777"
    ],
    [
        "Eccles",
        "53.4824",
        "-2.3390",
        "United Kingdom",
        "GB",
        "Salford",
        "",
        "38756"
    ],
    [
        "Great Yarmouth",
        "52.6060",
        "1.7290",
        "United Kingdom",
        "GB",
        "Norfolk",
        "",
        "38693"
    ],
    [
        "Ilkeston",
        "52.9710",
        "-1.3090",
        "United Kingdom",
        "GB",
        "Derbyshire",
        "",
        "38640"
    ],
    [
        "Herne Bay",
        "51.3700",
        "1.1300",
        "United Kingdom",
        "GB",
        "Kent",
        "",
        "38563"
    ],
    [
        "Andover",
        "51.2080",
        "-1.4800",
        "United Kingdom",
        "GB",
        "Hampshire",
        "",
        "38290"
    ],
    [
        "Glenrothes",
        "56.1980",
        "-3.1780",
        "United Kingdom",
        "GB",
        "Fife",
        "",
        "38240"
    ],
    [
        "Camberley",
        "51.3350",
        "-0.7420",
        "United Kingdom",
        "GB",
        "Surrey",
        "",
        "38038"
    ],
    [
        "Stirling",
        "56.1166",
        "-3.9369",
        "United Kingdom",
        "GB",
        "Stirling",
        "",
        "37810"
    ],
    [
        "Arnold",
        "53.0050",
        "-1.1270",
        "United Kingdom",
        "GB",
        "Nottinghamshire",
        "",
        "37768"
    ],
    [
        "Long Eaton",
        "52.8980",
        "-1.2710",
        "United Kingdom",
        "GB",
        "Derbyshire",
        "",
        "37760"
    ],
    [
        "Blyth",
        "55.1260",
        "-1.5140",
        "United Kingdom",
        "GB",
        "Northumberland",
        "",
        "37339"
    ],
    [
        "Port Talbot",
        "51.5906",
        "-3.7986",
        "United Kingdom",
        "GB",
        "Neath Port Talbot",
        "",
        "37276"
    ],
    [
        "Bletchley",
        "51.9940",
        "-0.7320",
        "United Kingdom",
        "GB",
        "Milton Keynes",
        "",
        "37114"
    ],
    [
        "Leighton Buzzard",
        "51.9165",
        "-0.6617",
        "United Kingdom",
        "GB",
        "Central Bedfordshire",
        "",
        "37000"
    ],
    [
        "Fleet",
        "51.2834",
        "-0.8456",
        "United Kingdom",
        "GB",
        "Hampshire",
        "",
        "37000"
    ],
    [
        "Beeston",
        "52.9270",
        "-1.2150",
        "United Kingdom",
        "GB",
        "Nottinghamshire",
        "",
        "37000"
    ],
    [
        "Small Heath",
        "52.4629",
        "-1.8542",
        "United Kingdom",
        "GB",
        "Birmingham",
        "",
        "36898"
    ],
    [
        "Houghton le Spring",
        "54.8410",
        "-1.4680",
        "United Kingdom",
        "GB",
        "Sunderland",
        "",
        "36746"
    ],
    [
        "Whitley Bay",
        "55.0456",
        "-1.4443",
        "United Kingdom",
        "GB",
        "North Tyneside",
        "",
        "36623"
    ],
    [
        "Airdrie",
        "55.8600",
        "-3.9800",
        "United Kingdom",
        "GB",
        "North Lanarkshire",
        "",
        "36620"
    ],
    [
        "Grays",
        "51.4750",
        "0.3300",
        "United Kingdom",
        "GB",
        "Thurrock",
        "",
        "36601"
    ],
    [
        "Denton",
        "53.4554",
        "-2.1122",
        "United Kingdom",
        "GB",
        "Tameside",
        "",
        "36591"
    ],
    [
        "Aldershot",
        "51.2480",
        "-0.7580",
        "United Kingdom",
        "GB",
        "Hampshire",
        "",
        "36322"
    ],
    [
        "Redcar",
        "54.6180",
        "-1.0690",
        "United Kingdom",
        "GB",
        "Redcar and Cleveland",
        "",
        "35692"
    ],
    [
        "Walkden",
        "53.5239",
        "-2.3991",
        "United Kingdom",
        "GB",
        "Salford",
        "",
        "35616"
    ],
    [
        "Kenton",
        "51.5878",
        "-0.3086",
        "United Kingdom",
        "GB",
        "Brent",
        "",
        "35600"
    ],
    [
        "Leyland",
        "53.6920",
        "-2.6970",
        "United Kingdom",
        "GB",
        "Lancashire",
        "",
        "35578"
    ],
    [
        "Woodley",
        "51.4530",
        "-0.9020",
        "United Kingdom",
        "GB",
        "Wokingham",
        "",
        "35470"
    ],
    [
        "Accrington",
        "53.7534",
        "-2.3638",
        "United Kingdom",
        "GB",
        "Lancashire",
        "",
        "35456"
    ],
    [
        "Pont-y-pŵl",
        "51.7030",
        "-3.0410",
        "United Kingdom",
        "GB",
        "Torfaen",
        "",
        "35447"
    ],
    [
        "Bridlington",
        "54.0819",
        "-0.1923",
        "United Kingdom",
        "GB",
        "East Riding of Yorkshire",
        "",
        "35369"
    ],
    [
        "Falkirk",
        "56.0011",
        "-3.7835",
        "United Kingdom",
        "GB",
        "Falkirk",
        "",
        "35168"
    ],
    [
        "Billingham",
        "54.6100",
        "-1.2700",
        "United Kingdom",
        "GB",
        "Stockton-on-Tees",
        "",
        "35165"
    ],
    [
        "Boston",
        "52.9740",
        "-0.0214",
        "United Kingdom",
        "GB",
        "Lincolnshire",
        "",
        "35124"
    ],
    [
        "Dunstable",
        "51.8860",
        "-0.5210",
        "United Kingdom",
        "GB",
        "Central Bedfordshire",
        "",
        "35000"
    ],
    [
        "Ewell",
        "51.3500",
        "-0.2490",
        "United Kingdom",
        "GB",
        "Surrey",
        "",
        "34872"
    ],
    [
        "Chorley",
        "53.6530",
        "-2.6320",
        "United Kingdom",
        "GB",
        "Lancashire",
        "",
        "34667"
    ],
    [
        "Spalding",
        "52.7858",
        "-0.1529",
        "United Kingdom",
        "GB",
        "Lincolnshire",
        "",
        "34613"
    ],
    [
        "Exmouth",
        "50.6200",
        "-3.4130",
        "United Kingdom",
        "GB",
        "Devon",
        "",
        "34432"
    ],
    [
        "North Shields",
        "55.0097",
        "-1.4448",
        "United Kingdom",
        "GB",
        "North Tyneside",
        "",
        "34423"
    ],
    [
        "Colwyn Bay",
        "53.2900",
        "-3.7000",
        "United Kingdom",
        "GB",
        "Conwy",
        "",
        "34284"
    ],
    [
        "Irvine",
        "55.6201",
        "-4.6614",
        "United Kingdom",
        "GB",
        "North Ayrshire",
        "",
        "34010"
    ],
    [
        "Hyde",
        "53.4474",
        "-2.0820",
        "United Kingdom",
        "GB",
        "Tameside",
        "",
        "34003"
    ],
    [
        "Wisbech",
        "52.6640",
        "0.1600",
        "United Kingdom",
        "GB",
        "Cambridgeshire",
        "",
        "33933"
    ],
    [
        "Lichfield",
        "52.6835",
        "-1.8265",
        "United Kingdom",
        "GB",
        "Staffordshire",
        "",
        "33816"
    ],
    [
        "Wickford",
        "51.6114",
        "0.5207",
        "United Kingdom",
        "GB",
        "Essex",
        "",
        "33486"
    ],
    [
        "Hitchin",
        "51.9470",
        "-0.2830",
        "United Kingdom",
        "GB",
        "Hertfordshire",
        "",
        "33352"
    ],
    [
        "Dumfries",
        "55.0700",
        "-3.6030",
        "United Kingdom",
        "GB",
        "Dumfries and Galloway",
        "",
        "33320"
    ],
    [
        "Letchworth",
        "51.9780",
        "-0.2300",
        "United Kingdom",
        "GB",
        "Hertfordshire",
        "",
        "33249"
    ],
    [
        "Huyton",
        "53.4100",
        "-2.8430",
        "United Kingdom",
        "GB",
        "Knowsley",
        "",
        "33193"
    ],
    [
        "Strood",
        "51.3930",
        "0.4780",
        "United Kingdom",
        "GB",
        "Medway",
        "",
        "33182"
    ],
    [
        "Trowbridge",
        "51.3200",
        "-2.2100",
        "United Kingdom",
        "GB",
        "Wiltshire",
        "",
        "33108"
    ],
    [
        "Glossop",
        "53.4430",
        "-1.9490",
        "United Kingdom",
        "GB",
        "Derbyshire",
        "",
        "33000"
    ],
    [
        "Pontypridd",
        "51.6020",
        "-3.3420",
        "United Kingdom",
        "GB",
        "Rhondda Cynon Taff",
        "",
        "32694"
    ],
    [
        "Stroud",
        "51.7440",
        "-2.2150",
        "United Kingdom",
        "GB",
        "Gloucestershire",
        "",
        "32670"
    ],
    [
        "Bicester",
        "51.9000",
        "-1.1500",
        "United Kingdom",
        "GB",
        "Oxfordshire",
        "",
        "32642"
    ],
    [
        "Winsford",
        "53.1940",
        "-2.5200",
        "United Kingdom",
        "GB",
        "Cheshire West and Chester",
        "",
        "32610"
    ],
    [
        "Windsor",
        "51.4791",
        "-0.6095",
        "United Kingdom",
        "GB",
        "Windsor and Maidenhead",
        "",
        "32608"
    ],
    [
        "Motherwell",
        "55.7839",
        "-3.9852",
        "United Kingdom",
        "GB",
        "North Lanarkshire",
        "",
        "32480"
    ],
    [
        "Brighouse",
        "53.7070",
        "-1.7940",
        "United Kingdom",
        "GB",
        "Calderdale",
        "",
        "32360"
    ],
    [
        "Wigston Magna",
        "52.5812",
        "-1.0930",
        "United Kingdom",
        "GB",
        "Leicestershire",
        "",
        "32321"
    ],
    [
        "Swadlincote",
        "52.7740",
        "-1.5570",
        "United Kingdom",
        "GB",
        "Derbyshire",
        "",
        "32219"
    ],
    [
        "Rayleigh",
        "51.5864",
        "0.6049",
        "United Kingdom",
        "GB",
        "Essex",
        "",
        "32150"
    ],
    [
        "Whitstable",
        "51.3610",
        "1.0260",
        "United Kingdom",
        "GB",
        "Kent",
        "",
        "32100"
    ],
    [
        "Ecclesfield",
        "53.4429",
        "-1.4698",
        "United Kingdom",
        "GB",
        "Sheffield",
        "",
        "32073"
    ],
    [
        "Ryde",
        "50.7271",
        "-1.1618",
        "United Kingdom",
        "GB",
        "Isle of Wight",
        "",
        "32072"
    ],
    [
        "Earley",
        "51.4330",
        "-0.9330",
        "United Kingdom",
        "GB",
        "Wokingham",
        "",
        "32036"
    ],
    [
        "Borehamwood",
        "51.6578",
        "-0.2723",
        "United Kingdom",
        "GB",
        "Hertfordshire",
        "",
        "31955"
    ],
    [
        "Bexleyheath",
        "51.4590",
        "0.1380",
        "United Kingdom",
        "GB",
        "Bexley",
        "",
        "31929"
    ],
    [
        "Prestwich",
        "53.5333",
        "-2.2833",
        "United Kingdom",
        "GB",
        "Bury",
        "",
        "31693"
    ],
    [
        "Darwen",
        "53.6980",
        "-2.4610",
        "United Kingdom",
        "GB",
        "Blackburn with Darwen",
        "",
        "31570"
    ],
    [
        "Epsom",
        "51.3360",
        "-0.2670",
        "United Kingdom",
        "GB",
        "Surrey",
        "",
        "31489"
    ],
    [
        "Warwick",
        "52.2800",
        "-1.5900",
        "United Kingdom",
        "GB",
        "Warwickshire",
        "",
        "31345"
    ],
    [
        "Pinner",
        "51.5932",
        "-0.3894",
        "United Kingdom",
        "GB",
        "Harrow",
        "",
        "31130"
    ],
    [
        "Rutherglen",
        "55.8286",
        "-4.2139",
        "United Kingdom",
        "GB",
        "Glasgow City",
        "",
        "31120"
    ],
    [
        "Loughton",
        "51.6494",
        "0.0735",
        "United Kingdom",
        "GB",
        "Essex",
        "",
        "31106"
    ],
    [
        "Dover",
        "51.1295",
        "1.3089",
        "United Kingdom",
        "GB",
        "Kent",
        "",
        "31022"
    ],
    [
        "Pontefract",
        "53.6910",
        "-1.3120",
        "United Kingdom",
        "GB",
        "Wakefield",
        "",
        "30881"
    ],
    [
        "Saint Neots",
        "52.2280",
        "-0.2700",
        "United Kingdom",
        "GB",
        "Cambridgeshire",
        "",
        "30811"
    ],
    [
        "Bedworth",
        "52.4750",
        "-1.4770",
        "United Kingdom",
        "GB",
        "Warwickshire",
        "",
        "30648"
    ],
    [
        "Burgess Hill",
        "50.9535",
        "-0.1262",
        "United Kingdom",
        "GB",
        "West Sussex",
        "",
        "30635"
    ],
    [
        "Northolt",
        "51.5470",
        "-0.3620",
        "United Kingdom",
        "GB",
        "Ealing",
        "",
        "30304"
    ],
    [
        "Farnworth",
        "53.5452",
        "-2.3999",
        "United Kingdom",
        "GB",
        "Bolton",
        "",
        "30271"
    ],
    [
        "Wishaw",
        "55.7739",
        "-3.9189",
        "United Kingdom",
        "GB",
        "North Lanarkshire",
        "",
        "30250"
    ],
    [
        "Harpenden",
        "51.8175",
        "-0.3524",
        "United Kingdom",
        "GB",
        "Hertfordshire",
        "",
        "30240"
    ],
    [
        "Deal",
        "51.2226",
        "1.4006",
        "United Kingdom",
        "GB",
        "Kent",
        "",
        "30085"
    ],
    [
        "Radcliffe",
        "53.5615",
        "-2.3268",
        "United Kingdom",
        "GB",
        "Bury",
        "",
        "29950"
    ],
    [
        "Carshalton",
        "51.3652",
        "-0.1676",
        "United Kingdom",
        "GB",
        "Sutton",
        "",
        "29917"
    ],
    [
        "Plympton",
        "50.3860",
        "-4.0510",
        "United Kingdom",
        "GB",
        "Plymouth",
        "",
        "29899"
    ],
    [
        "Bulwell",
        "53.0010",
        "-1.1970",
        "United Kingdom",
        "GB",
        "Nottingham",
        "",
        "29771"
    ],
    [
        "Cambuslang",
        "55.8190",
        "-4.1671",
        "United Kingdom",
        "GB",
        "South Lanarkshire",
        "",
        "29690"
    ],
    [
        "Sevenoaks",
        "51.2781",
        "0.1874",
        "United Kingdom",
        "GB",
        "Kent",
        "",
        "29506"
    ],
    [
        "Northfleet",
        "51.4400",
        "0.3400",
        "United Kingdom",
        "GB",
        "Kent",
        "",
        "29474"
    ],
    [
        "Cramlington",
        "55.0820",
        "-1.5850",
        "United Kingdom",
        "GB",
        "Northumberland",
        "",
        "29405"
    ],
    [
        "Rushden",
        "52.2880",
        "-0.6010",
        "United Kingdom",
        "GB",
        "Northamptonshire",
        "",
        "29272"
    ],
    [
        "Bromsgrove",
        "52.3353",
        "-2.0579",
        "United Kingdom",
        "GB",
        "Worcestershire",
        "",
        "29237"
    ],
    [
        "Nelson",
        "53.8346",
        "-2.2180",
        "United Kingdom",
        "GB",
        "Lancashire",
        "",
        "29135"
    ],
    [
        "Beverley",
        "53.8450",
        "-0.4270",
        "United Kingdom",
        "GB",
        "East Riding of Yorkshire",
        "",
        "29110"
    ],
    [
        "Cannock",
        "52.6910",
        "-2.0270",
        "United Kingdom",
        "GB",
        "Staffordshire",
        "",
        "29018"
    ],
    [
        "Hanwell",
        "51.5189",
        "-0.3376",
        "United Kingdom",
        "GB",
        "Ealing",
        "",
        "28768"
    ],
    [
        "Stanford le Hope",
        "51.5140",
        "0.4244",
        "United Kingdom",
        "GB",
        "Thurrock",
        "",
        "28765"
    ],
    [
        "Kendal",
        "54.3260",
        "-2.7450",
        "United Kingdom",
        "GB",
        "Cumbria",
        "",
        "28586"
    ],
    [
        "Willenhall",
        "52.5798",
        "-2.0605",
        "United Kingdom",
        "GB",
        "Walsall",
        "",
        "28480"
    ],
    [
        "Wood Green",
        "51.5981",
        "-0.1149",
        "United Kingdom",
        "GB",
        "Haringey",
        "",
        "28453"
    ],
    [
        "Heywood",
        "53.5900",
        "-2.2190",
        "United Kingdom",
        "GB",
        "Rochdale",
        "",
        "28205"
    ],
    [
        "Bearsden",
        "55.9192",
        "-4.3332",
        "United Kingdom",
        "GB",
        "East Dunbartonshire",
        "",
        "28120"
    ],
    [
        "Reddish",
        "53.4383",
        "-2.1613",
        "United Kingdom",
        "GB",
        "Stockport",
        "",
        "28052"
    ],
    [
        "Billericay",
        "51.6280",
        "0.4184",
        "United Kingdom",
        "GB",
        "Essex",
        "",
        "27998"
    ],
    [
        "Darlaston",
        "52.5708",
        "-2.0457",
        "United Kingdom",
        "GB",
        "Walsall",
        "",
        "27821"
    ],
    [
        "Littlehampton",
        "50.8094",
        "-0.5409",
        "United Kingdom",
        "GB",
        "West Sussex",
        "",
        "27795"
    ],
    [
        "Ashington",
        "55.1810",
        "-1.5680",
        "United Kingdom",
        "GB",
        "Northumberland",
        "",
        "27764"
    ],
    [
        "Newton Mearns",
        "55.7716",
        "-4.3347",
        "United Kingdom",
        "GB",
        "East Renfrewshire",
        "",
        "27660"
    ],
    [
        "Yate",
        "51.5402",
        "-2.4110",
        "United Kingdom",
        "GB",
        "South Gloucestershire",
        "",
        "27603"
    ],
    [
        "Jarrow",
        "54.9797",
        "-1.4804",
        "United Kingdom",
        "GB",
        "South Tyneside",
        "",
        "27526"
    ],
    [
        "Witney",
        "51.7800",
        "-1.4900",
        "United Kingdom",
        "GB",
        "Oxfordshire",
        "",
        "27522"
    ],
    [
        "Stratford-upon-Avon",
        "52.1928",
        "-1.7064",
        "United Kingdom",
        "GB",
        "Warwickshire",
        "",
        "27445"
    ],
    [
        "Shotley Bridge",
        "54.8700",
        "-1.8600",
        "United Kingdom",
        "GB",
        "Durham",
        "",
        "27394"
    ],
    [
        "Ashford",
        "51.4340",
        "-0.4640",
        "United Kingdom",
        "GB",
        "Surrey",
        "",
        "27382"
    ],
    [
        "Ormskirk",
        "53.5665",
        "-2.8869",
        "United Kingdom",
        "GB",
        "Lancashire",
        "",
        "27343"
    ],
    [
        "Longton",
        "52.9877",
        "-2.1327",
        "United Kingdom",
        "GB",
        "Stoke-on-Trent",
        "",
        "27214"
    ],
    [
        "Melton Mowbray",
        "52.7661",
        "-0.8860",
        "United Kingdom",
        "GB",
        "Leicestershire",
        "",
        "27158"
    ],
    [
        "Haverhill",
        "52.0800",
        "0.4400",
        "United Kingdom",
        "GB",
        "Suffolk",
        "",
        "27041"
    ],
    [
        "Didcot",
        "51.6060",
        "-1.2410",
        "United Kingdom",
        "GB",
        "Oxfordshire",
        "",
        "26920"
    ],
    [
        "Clifton",
        "52.9040",
        "-1.1770",
        "United Kingdom",
        "GB",
        "Nottingham",
        "",
        "26835"
    ],
    [
        "Chichester",
        "50.8365",
        "-0.7792",
        "United Kingdom",
        "GB",
        "West Sussex",
        "",
        "26795"
    ],
    [
        "Hertford",
        "51.7950",
        "-0.0780",
        "United Kingdom",
        "GB",
        "Hertfordshire",
        "",
        "26783"
    ],
    [
        "Highbury",
        "51.5520",
        "-0.0970",
        "United Kingdom",
        "GB",
        "Islington",
        "",
        "26664"
    ],
    [
        "Newton Aycliffe",
        "54.6200",
        "-1.5800",
        "United Kingdom",
        "GB",
        "Durham",
        "",
        "26633"
    ],
    [
        "Fern Down",
        "50.8100",
        "-1.9000",
        "United Kingdom",
        "GB",
        "Dorset",
        "",
        "26559"
    ],
    [
        "Congleton",
        "53.1620",
        "-2.2170",
        "United Kingdom",
        "GB",
        "Cheshire East",
        "",
        "26482"
    ],
    [
        "Cheadle Hulme",
        "53.3761",
        "-2.1897",
        "United Kingdom",
        "GB",
        "Stockport",
        "",
        "26479"
    ],
    [
        "East Grinstead",
        "51.1290",
        "-0.0070",
        "United Kingdom",
        "GB",
        "West Sussex",
        "",
        "26383"
    ],
    [
        "Thatcham",
        "51.4050",
        "-1.2640",
        "United Kingdom",
        "GB",
        "West Berkshire",
        "",
        "26217"
    ],
    [
        "Frome",
        "51.2279",
        "-2.3215",
        "United Kingdom",
        "GB",
        "Somerset",
        "",
        "26203"
    ],
    [
        "Burntwood",
        "52.6831",
        "-1.9200",
        "United Kingdom",
        "GB",
        "Staffordshire",
        "",
        "26049"
    ],
    [
        "Clydebank",
        "55.8997",
        "-4.4006",
        "United Kingdom",
        "GB",
        "West Dunbartonshire",
        "",
        "25970"
    ],
    [
        "Fleetwood",
        "53.9230",
        "-3.0150",
        "United Kingdom",
        "GB",
        "Lancashire",
        "",
        "25939"
    ],
    [
        "Bournville",
        "52.4299",
        "-1.9355",
        "United Kingdom",
        "GB",
        "Birmingham",
        "",
        "25938"
    ],
    [
        "Shenley Brook End",
        "52.0090",
        "-0.7890",
        "United Kingdom",
        "GB",
        "Milton Keynes",
        "",
        "25828"
    ],
    [
        "Bushey",
        "51.6429",
        "-0.3604",
        "United Kingdom",
        "GB",
        "Hertfordshire",
        "",
        "25763"
    ],
    [
        "New Milton",
        "50.7600",
        "-1.6500",
        "United Kingdom",
        "GB",
        "Hampshire",
        "",
        "25717"
    ],
    [
        "Northfield",
        "52.4080",
        "-1.9630",
        "United Kingdom",
        "GB",
        "Birmingham",
        "",
        "25707"
    ],
    [
        "Coulsdon",
        "51.3211",
        "-0.1386",
        "United Kingdom",
        "GB",
        "Croydon",
        "",
        "25695"
    ],
    [
        "Bilston",
        "52.5660",
        "-2.0728",
        "United Kingdom",
        "GB",
        "Wolverhampton",
        "",
        "25576"
    ],
    [
        "Newton Abbot",
        "50.5290",
        "-3.6100",
        "United Kingdom",
        "GB",
        "Devon",
        "",
        "25556"
    ],
    [
        "Wellington",
        "52.7001",
        "-2.5157",
        "United Kingdom",
        "GB",
        "Telford and Wrekin",
        "",
        "25554"
    ],
    [
        "Newport",
        "50.7010",
        "-1.2883",
        "United Kingdom",
        "GB",
        "Isle of Wight",
        "",
        "25496"
    ],
    [
        "Oldbury",
        "52.5050",
        "-2.0159",
        "United Kingdom",
        "GB",
        "Sandwell",
        "",
        "25488"
    ],
    [
        "Bishop Auckland",
        "54.6566",
        "-1.6768",
        "United Kingdom",
        "GB",
        "Durham",
        "",
        "25455"
    ],
    [
        "Longbridge",
        "52.3950",
        "-1.9790",
        "United Kingdom",
        "GB",
        "Birmingham",
        "",
        "25410"
    ],
    [
        "Bloxwich",
        "52.6140",
        "-2.0040",
        "United Kingdom",
        "GB",
        "Walsall",
        "",
        "25401"
    ],
    [
        "Upminster",
        "51.5557",
        "0.2512",
        "United Kingdom",
        "GB",
        "Havering",
        "",
        "25361"
    ],
    [
        "Witham",
        "51.7978",
        "0.6373",
        "United Kingdom",
        "GB",
        "Essex",
        "",
        "25353"
    ],
    [
        "Workington",
        "54.6365",
        "-3.5549",
        "United Kingdom",
        "GB",
        "Cumbria",
        "",
        "25207"
    ],
    [
        "Kingswinford",
        "52.4981",
        "-2.1657",
        "United Kingdom",
        "GB",
        "Staffordshire",
        "",
        "25191"
    ],
    [
        "Rhyl",
        "53.3210",
        "-3.4800",
        "United Kingdom",
        "GB",
        "Denbighshire",
        "",
        "25149"
    ],
    [
        "Daventry",
        "52.2600",
        "-1.1600",
        "United Kingdom",
        "GB",
        "Northamptonshire",
        "",
        "25026"
    ],
    [
        "Hindley",
        "53.5355",
        "-2.5658",
        "United Kingdom",
        "GB",
        "Wigan",
        "",
        "25001"
    ],
    [
        "Rainham",
        "51.3600",
        "0.6100",
        "United Kingdom",
        "GB",
        "Medway",
        "",
        "25000"
    ],
    [
        "Portishead",
        "51.4840",
        "-2.7626",
        "United Kingdom",
        "GB",
        "North Somerset",
        "",
        "25000"
    ],
    [
        "Pitsea",
        "51.5690",
        "0.5040",
        "United Kingdom",
        "GB",
        "Essex",
        "",
        "25000"
    ],
    [
        "Westhoughton",
        "53.5490",
        "-2.5290",
        "United Kingdom",
        "GB",
        "Bolton",
        "",
        "24974"
    ],
    [
        "Broadstairs",
        "51.3589",
        "1.4394",
        "United Kingdom",
        "GB",
        "Kent",
        "",
        "24903"
    ],
    [
        "Consett",
        "54.8500",
        "-1.8300",
        "United Kingdom",
        "GB",
        "Durham",
        "",
        "24828"
    ],
    [
        "Thornaby on Tees",
        "54.5556",
        "-1.3049",
        "United Kingdom",
        "GB",
        "Stockton-on-Tees",
        "",
        "24741"
    ],
    [
        "Wilmslow",
        "53.3250",
        "-2.2390",
        "United Kingdom",
        "GB",
        "Cheshire East",
        "",
        "24497"
    ],
    [
        "Kings Norton",
        "52.4072",
        "-1.9272",
        "United Kingdom",
        "GB",
        "Birmingham",
        "",
        "24380"
    ],
    [
        "Thetford",
        "52.4100",
        "0.7400",
        "United Kingdom",
        "GB",
        "Norfolk",
        "",
        "24340"
    ],
    [
        "Elgin",
        "57.6500",
        "-3.3150",
        "United Kingdom",
        "GB",
        "Moray",
        "",
        "24320"
    ],
    [
        "Chester-le-Street",
        "54.8594",
        "-1.5699",
        "United Kingdom",
        "GB",
        "Durham",
        "",
        "24227"
    ],
    [
        "Farnley",
        "53.7876",
        "-1.6159",
        "United Kingdom",
        "GB",
        "Leeds",
        "",
        "24213"
    ],
    [
        "Great Sankey",
        "53.3918",
        "-2.6383",
        "United Kingdom",
        "GB",
        "Warrington",
        "",
        "24211"
    ],
    [
        "Golborne",
        "53.4758",
        "-2.5943",
        "United Kingdom",
        "GB",
        "Wigan",
        "",
        "24169"
    ],
    [
        "Plymstock",
        "50.3569",
        "-4.0900",
        "United Kingdom",
        "GB",
        "Plymouth",
        "",
        "24103"
    ],
    [
        "Bognor Regis",
        "50.7824",
        "-0.6764",
        "United Kingdom",
        "GB",
        "West Sussex",
        "",
        "24064"
    ],
    [
        "Barnstaple",
        "51.0800",
        "-4.0600",
        "United Kingdom",
        "GB",
        "Devon",
        "",
        "24033"
    ],
    [
        "Rugeley",
        "52.7599",
        "-1.9388",
        "United Kingdom",
        "GB",
        "Staffordshire",
        "",
        "24033"
    ],
    [
        "Eastleigh",
        "50.9667",
        "-1.3500",
        "United Kingdom",
        "GB",
        "Hampshire",
        "",
        "24011"
    ],
    [
        "Ashton in Makerfield",
        "53.4870",
        "-2.6410",
        "United Kingdom",
        "GB",
        "Wigan",
        "",
        "24000"
    ],
    [
        "Whitehaven",
        "54.5480",
        "-3.5855",
        "United Kingdom",
        "GB",
        "Cumbria",
        "",
        "23986"
    ],
    [
        "Rickmansworth",
        "51.6383",
        "-0.4659",
        "United Kingdom",
        "GB",
        "Hertfordshire",
        "",
        "23973"
    ],
    [
        "Littleover",
        "52.9060",
        "-1.5050",
        "United Kingdom",
        "GB",
        "Derby",
        "",
        "23958"
    ],
    [
        "Caversham",
        "51.4670",
        "-0.9730",
        "United Kingdom",
        "GB",
        "Reading",
        "",
        "23885"
    ],
    [
        "Oadby",
        "52.5987",
        "-1.0763",
        "United Kingdom",
        "GB",
        "Leicestershire",
        "",
        "23849"
    ],
    [
        "Bishopbriggs",
        "55.9046",
        "-4.2250",
        "United Kingdom",
        "GB",
        "East Dunbartonshire",
        "",
        "23820"
    ],
    [
        "Kidsgrove",
        "53.0874",
        "-2.2478",
        "United Kingdom",
        "GB",
        "Staffordshire",
        "",
        "23756"
    ],
    [
        "Huntingdon",
        "52.3364",
        "-0.1717",
        "United Kingdom",
        "GB",
        "Cambridgeshire",
        "",
        "23732"
    ],
    [
        "Stalybridge",
        "53.4834",
        "-2.0400",
        "United Kingdom",
        "GB",
        "Tameside",
        "",
        "23731"
    ],
    [
        "Stanmore",
        "51.6180",
        "-0.3140",
        "United Kingdom",
        "GB",
        "Harrow",
        "",
        "23700"
    ],
    [
        "Felixstowe",
        "51.9639",
        "1.3515",
        "United Kingdom",
        "GB",
        "Suffolk",
        "",
        "23689"
    ],
    [
        "Marple",
        "53.3970",
        "-2.0610",
        "United Kingdom",
        "GB",
        "Stockport",
        "",
        "23687"
    ],
    [
        "Perry Barr",
        "52.5249",
        "-1.9042",
        "United Kingdom",
        "GB",
        "Birmingham",
        "",
        "23652"
    ],
    [
        "Gosforth",
        "55.0070",
        "-1.6230",
        "United Kingdom",
        "GB",
        "Newcastle upon Tyne",
        "",
        "23620"
    ],
    [
        "Droitwich",
        "52.2670",
        "-2.1530",
        "United Kingdom",
        "GB",
        "Worcestershire",
        "",
        "23504"
    ],
    [
        "Arbroath",
        "56.5610",
        "-2.5860",
        "United Kingdom",
        "GB",
        "Angus",
        "",
        "23490"
    ],
    [
        "Seaford",
        "50.7700",
        "0.1000",
        "United Kingdom",
        "GB",
        "East Sussex",
        "",
        "23463"
    ],
    [
        "Evesham",
        "52.0920",
        "-1.9470",
        "United Kingdom",
        "GB",
        "Worcestershire",
        "",
        "23428"
    ],
    [
        "Whitefield",
        "53.5521",
        "-2.2992",
        "United Kingdom",
        "GB",
        "Bury",
        "",
        "23283"
    ],
    [
        "Penwortham",
        "53.7400",
        "-2.7200",
        "United Kingdom",
        "GB",
        "Lancashire",
        "",
        "23047"
    ],
    [
        "Harborne",
        "52.4600",
        "-1.9500",
        "United Kingdom",
        "GB",
        "Birmingham",
        "",
        "23001"
    ],
    [
        "Swinton",
        "53.5122",
        "-2.3412",
        "United Kingdom",
        "GB",
        "Salford",
        "",
        "22931"
    ],
    [
        "Market Harborough",
        "52.4775",
        "-0.9206",
        "United Kingdom",
        "GB",
        "Leicestershire",
        "",
        "22911"
    ],
    [
        "Penistone",
        "53.5250",
        "-1.6290",
        "United Kingdom",
        "GB",
        "Barnsley",
        "",
        "22909"
    ],
    [
        "Gainsborough",
        "53.4016",
        "-0.7732",
        "United Kingdom",
        "GB",
        "Lincolnshire",
        "",
        "22841"
    ],
    [
        "Walton upon Thames",
        "51.3868",
        "-0.4133",
        "United Kingdom",
        "GB",
        "Surrey",
        "",
        "22834"
    ],
    [
        "Erdington",
        "52.5236",
        "-1.8378",
        "United Kingdom",
        "GB",
        "Birmingham",
        "",
        "22828"
    ],
    [
        "Haywards Heath",
        "51.0048",
        "-0.0979",
        "United Kingdom",
        "GB",
        "West Sussex",
        "",
        "22800"
    ],
    [
        "Stratton Saint Margaret",
        "51.5860",
        "-1.7620",
        "United Kingdom",
        "GB",
        "Swindon",
        "",
        "22698"
    ],
    [
        "Droylsden",
        "53.4828",
        "-2.1582",
        "United Kingdom",
        "GB",
        "Tameside",
        "",
        "22689"
    ],
    [
        "Wednesfield",
        "52.5998",
        "-2.0817",
        "United Kingdom",
        "GB",
        "Wolverhampton",
        "",
        "22646"
    ],
    [
        "Calverley",
        "53.8266",
        "-1.6908",
        "United Kingdom",
        "GB",
        "Leeds",
        "",
        "22594"
    ],
    [
        "Leigh-on-Sea",
        "51.5425",
        "0.6535",
        "United Kingdom",
        "GB",
        "Southend-on-Sea",
        "",
        "22509"
    ],
    [
        "Formby",
        "53.5586",
        "-3.0666",
        "United Kingdom",
        "GB",
        "Sefton",
        "",
        "22419"
    ],
    [
        "Kenilworth",
        "52.3410",
        "-1.5660",
        "United Kingdom",
        "GB",
        "Warwickshire",
        "",
        "22413"
    ],
    [
        "Pudsey",
        "53.7970",
        "-1.6630",
        "United Kingdom",
        "GB",
        "Leeds",
        "",
        "22408"
    ],
    [
        "Guiseley",
        "53.8750",
        "-1.7060",
        "United Kingdom",
        "GB",
        "Leeds",
        "",
        "22347"
    ],
    [
        "Alfreton",
        "53.0970",
        "-1.3800",
        "United Kingdom",
        "GB",
        "Derbyshire",
        "",
        "22302"
    ],
    [
        "March",
        "52.5510",
        "0.0880",
        "United Kingdom",
        "GB",
        "Cambridgeshire",
        "",
        "22298"
    ],
    [
        "Litherland",
        "53.4727",
        "-2.9990",
        "United Kingdom",
        "GB",
        "Sefton",
        "",
        "22242"
    ],
    [
        "Yeadon",
        "53.8690",
        "-1.6880",
        "United Kingdom",
        "GB",
        "Leeds",
        "",
        "22233"
    ],
    [
        "Acomb",
        "53.9550",
        "-1.1260",
        "United Kingdom",
        "GB",
        "York",
        "",
        "22215"
    ],
    [
        "Buxton",
        "53.2590",
        "-1.9110",
        "United Kingdom",
        "GB",
        "Derbyshire",
        "",
        "22215"
    ],
    [
        "Newton in Makerfield",
        "53.4500",
        "-2.6330",
        "United Kingdom",
        "GB",
        "St. Helens",
        "",
        "22114"
    ],
    [
        "Penarth",
        "51.4300",
        "-3.1700",
        "United Kingdom",
        "GB",
        "Vale of Glamorgan, The",
        "",
        "22083"
    ],
    [
        "Horley",
        "51.1740",
        "-0.1720",
        "United Kingdom",
        "GB",
        "Surrey",
        "",
        "22076"
    ],
    [
        "Northwood",
        "51.6010",
        "-0.4176",
        "United Kingdom",
        "GB",
        "Hertfordshire",
        "",
        "22047"
    ],
    [
        "East Retford",
        "53.3228",
        "-0.9431",
        "United Kingdom",
        "GB",
        "Nottinghamshire",
        "",
        "22013"
    ],
    [
        "Atherton",
        "53.5230",
        "-2.4950",
        "United Kingdom",
        "GB",
        "Wigan",
        "",
        "22000"
    ],
    [
        "Rawtenstall",
        "53.6990",
        "-2.2910",
        "United Kingdom",
        "GB",
        "Lancashire",
        "",
        "22000"
    ],
    [
        "Musselburgh",
        "55.9420",
        "-3.0540",
        "United Kingdom",
        "GB",
        "East Lothian",
        "",
        "21900"
    ],
    [
        "Renfrew",
        "55.8791",
        "-4.3868",
        "United Kingdom",
        "GB",
        "Renfrewshire",
        "",
        "21854"
    ],
    [
        "Belper",
        "53.0290",
        "-1.4750",
        "United Kingdom",
        "GB",
        "Derbyshire",
        "",
        "21822"
    ],
    [
        "Reigate",
        "51.2370",
        "-0.2060",
        "United Kingdom",
        "GB",
        "Surrey",
        "",
        "21820"
    ],
    [
        "Sheldon",
        "52.4500",
        "-1.7666",
        "United Kingdom",
        "GB",
        "Solihull",
        "",
        "21817"
    ],
    [
        "Godalming",
        "51.1800",
        "-0.6100",
        "United Kingdom",
        "GB",
        "Surrey",
        "",
        "21804"
    ],
    [
        "Falmouth",
        "50.1500",
        "-5.0700",
        "United Kingdom",
        "GB",
        "Cornwall",
        "",
        "21797"
    ],
    [
        "Kilwinning",
        "55.6550",
        "-4.7030",
        "United Kingdom",
        "GB",
        "North Ayrshire",
        "",
        "21693"
    ],
    [
        "Potters Bar",
        "51.6980",
        "-0.1830",
        "United Kingdom",
        "GB",
        "Hertfordshire",
        "",
        "21639"
    ],
    [
        "Camborne",
        "50.2130",
        "-5.3000",
        "United Kingdom",
        "GB",
        "Cornwall",
        "",
        "21600"
    ],
    [
        "Linslade",
        "51.9243",
        "-0.6774",
        "United Kingdom",
        "GB",
        "Central Bedfordshire",
        "",
        "21590"
    ],
    [
        "Chesham",
        "51.7120",
        "-0.6120",
        "United Kingdom",
        "GB",
        "Buckinghamshire",
        "",
        "21483"
    ],
    [
        "Richmond",
        "51.4560",
        "-0.3010",
        "United Kingdom",
        "GB",
        "Richmond upon Thames",
        "",
        "21469"
    ],
    [
        "Chandlers Ford",
        "50.9840",
        "-1.3792",
        "United Kingdom",
        "GB",
        "Hampshire",
        "",
        "21436"
    ],
    [
        "Darton",
        "53.5850",
        "-1.5325",
        "United Kingdom",
        "GB",
        "Barnsley",
        "",
        "21345"
    ],
    [
        "Royton",
        "53.5660",
        "-2.1210",
        "United Kingdom",
        "GB",
        "Oldham",
        "",
        "21284"
    ],
    [
        "Clevedon",
        "51.4380",
        "-2.8540",
        "United Kingdom",
        "GB",
        "North Somerset",
        "",
        "21281"
    ],
    [
        "Dronfield",
        "53.3024",
        "-1.4664",
        "United Kingdom",
        "GB",
        "Derbyshire",
        "",
        "21261"
    ],
    [
        "Ossett",
        "53.6800",
        "-1.5800",
        "United Kingdom",
        "GB",
        "Wakefield",
        "",
        "21231"
    ],
    [
        "Penzance",
        "50.1190",
        "-5.5370",
        "United Kingdom",
        "GB",
        "Cornwall",
        "",
        "21200"
    ],
    [
        "Waltham Abbey",
        "51.6846",
        "0.0004",
        "United Kingdom",
        "GB",
        "Essex",
        "",
        "21149"
    ],
    [
        "Omagh",
        "54.5900",
        "-7.2900",
        "United Kingdom",
        "GB",
        "Fermanagh and Omagh",
        "",
        "21056"
    ],
    [
        "Caterham",
        "51.2803",
        "-0.0816",
        "United Kingdom",
        "GB",
        "Surrey",
        "",
        "21030"
    ],
    [
        "Woodlesford",
        "53.7567",
        "-1.4530",
        "United Kingdom",
        "GB",
        "Leeds",
        "",
        "21010"
    ],
    [
        "Maesteg",
        "51.6100",
        "-3.6500",
        "United Kingdom",
        "GB",
        "Bridgend",
        "",
        "21000"
    ],
    [
        "Normanton",
        "53.6970",
        "-1.4160",
        "United Kingdom",
        "GB",
        "Wakefield",
        "",
        "20872"
    ],
    [
        "Wallington",
        "51.3647",
        "-0.1403",
        "United Kingdom",
        "GB",
        "Sutton",
        "",
        "20850"
    ],
    [
        "Ripley",
        "53.0500",
        "-1.4070",
        "United Kingdom",
        "GB",
        "Derbyshire",
        "",
        "20807"
    ],
    [
        "Sandhurst",
        "51.3490",
        "-0.8000",
        "United Kingdom",
        "GB",
        "Hampshire",
        "",
        "20803"
    ],
    [
        "Leek",
        "53.1080",
        "-2.0234",
        "United Kingdom",
        "GB",
        "Staffordshire",
        "",
        "20768"
    ],
    [
        "Alloa",
        "56.1160",
        "-3.7930",
        "United Kingdom",
        "GB",
        "Clackmannanshire",
        "",
        "20730"
    ],
    [
        "Boscombe",
        "50.7250",
        "-1.8400",
        "United Kingdom",
        "GB",
        "Bournemouth",
        "",
        "20719"
    ],
    [
        "Llandudno",
        "53.3250",
        "-3.8260",
        "United Kingdom",
        "GB",
        "Conwy",
        "",
        "20701"
    ],
    [
        "Failsworth",
        "53.5102",
        "-2.1575",
        "United Kingdom",
        "GB",
        "Oldham",
        "",
        "20680"
    ],
    [
        "Kirkstall",
        "53.8160",
        "-1.6020",
        "United Kingdom",
        "GB",
        "Leeds",
        "",
        "20673"
    ],
    [
        "Kirkby in Ashfield",
        "53.0990",
        "-1.2450",
        "United Kingdom",
        "GB",
        "Nottinghamshire",
        "",
        "20672"
    ],
    [
        "Bellshill",
        "55.8165",
        "-4.0262",
        "United Kingdom",
        "GB",
        "North Lanarkshire",
        "",
        "20650"
    ],
    [
        "Crowborough",
        "51.0600",
        "0.1600",
        "United Kingdom",
        "GB",
        "East Sussex",
        "",
        "20607"
    ],
    [
        "Shoreham-by-Sea",
        "50.8340",
        "-0.2730",
        "United Kingdom",
        "GB",
        "West Sussex",
        "",
        "20547"
    ],
    [
        "Dumbarton",
        "55.9500",
        "-4.5667",
        "United Kingdom",
        "GB",
        "West Dunbartonshire",
        "",
        "20527"
    ],
    [
        "Hythe",
        "50.8690",
        "-1.3990",
        "United Kingdom",
        "GB",
        "Hampshire",
        "",
        "20526"
    ],
    [
        "Hailsham",
        "50.8647",
        "0.2577",
        "United Kingdom",
        "GB",
        "East Sussex",
        "",
        "20476"
    ],
    [
        "Maghull",
        "53.5174",
        "-2.9449",
        "United Kingdom",
        "GB",
        "Sefton",
        "",
        "20444"
    ],
    [
        "Bathgate",
        "55.9024",
        "-3.6431",
        "United Kingdom",
        "GB",
        "West Lothian",
        "",
        "20363"
    ],
    [
        "Rothwell",
        "53.7485",
        "-1.4780",
        "United Kingdom",
        "GB",
        "Leeds",
        "",
        "20354"
    ],
    [
        "Newquay",
        "50.4120",
        "-5.0757",
        "United Kingdom",
        "GB",
        "Cornwall",
        "",
        "20342"
    ],
    [
        "Hoddesdon",
        "51.7590",
        "-0.0150",
        "United Kingdom",
        "GB",
        "Hertfordshire",
        "",
        "20250"
    ],
    [
        "Seaham",
        "54.8400",
        "-1.3400",
        "United Kingdom",
        "GB",
        "Durham",
        "",
        "20172"
    ],
    [
        "Peterlee",
        "54.7600",
        "-1.3300",
        "United Kingdom",
        "GB",
        "Durham",
        "",
        "20164"
    ],
    [
        "Halewood",
        "53.3599",
        "-2.8400",
        "United Kingdom",
        "GB",
        "Knowsley",
        "",
        "20116"
    ],
    [
        "Ely",
        "52.3981",
        "0.2622",
        "United Kingdom",
        "GB",
        "Cambridgeshire",
        "",
        "20112"
    ],
    [
        "Killingworth",
        "55.0318",
        "-1.5557",
        "United Kingdom",
        "GB",
        "North Tyneside",
        "",
        "20079"
    ],
    [
        "Horwich",
        "53.5920",
        "-2.5400",
        "United Kingdom",
        "GB",
        "Bolton",
        "",
        "20067"
    ],
    [
        "Bispham",
        "53.8520",
        "-3.0410",
        "United Kingdom",
        "GB",
        "Blackpool",
        "",
        "20001"
    ],
    [
        "Antrim",
        "54.7173",
        "-6.2055",
        "United Kingdom",
        "GB",
        "Antrim and Newtownabbey",
        "",
        "19986"
    ],
    [
        "Wetherby",
        "53.9276",
        "-1.3839",
        "United Kingdom",
        "GB",
        "Leeds",
        "",
        "19979"
    ],
    [
        "Saint Austell",
        "50.3386",
        "-4.7922",
        "United Kingdom",
        "GB",
        "Cornwall",
        "",
        "19958"
    ],
    [
        "Irlam",
        "53.4450",
        "-2.4220",
        "United Kingdom",
        "GB",
        "Salford",
        "",
        "19933"
    ],
    [
        "Northwich",
        "53.2590",
        "-2.5180",
        "United Kingdom",
        "GB",
        "Cheshire West and Chester",
        "",
        "19924"
    ],
    [
        "Biddulph",
        "53.1200",
        "-2.1700",
        "United Kingdom",
        "GB",
        "Staffordshire",
        "",
        "19892"
    ],
    [
        "Spennymoor",
        "54.7000",
        "-1.5900",
        "United Kingdom",
        "GB",
        "Durham",
        "",
        "19816"
    ],
    [
        "Barrhead",
        "55.8016",
        "-4.3880",
        "United Kingdom",
        "GB",
        "East Renfrewshire",
        "",
        "19813"
    ],
    [
        "Garforth",
        "53.7920",
        "-1.3880",
        "United Kingdom",
        "GB",
        "Leeds",
        "",
        "19811"
    ],
    [
        "Tewkesbury",
        "51.9900",
        "-2.1600",
        "United Kingdom",
        "GB",
        "Gloucestershire",
        "",
        "19778"
    ],
    [
        "Stamford",
        "52.6560",
        "-0.4840",
        "United Kingdom",
        "GB",
        "Lincolnshire",
        "",
        "19701"
    ],
    [
        "Kirkintilloch",
        "55.9357",
        "-4.1547",
        "United Kingdom",
        "GB",
        "East Dunbartonshire",
        "",
        "19700"
    ],
    [
        "Davyhulme",
        "53.4559",
        "-2.3683",
        "United Kingdom",
        "GB",
        "Trafford",
        "",
        "19634"
    ],
    [
        "Skegness",
        "53.1400",
        "0.3400",
        "United Kingdom",
        "GB",
        "Lincolnshire",
        "",
        "19579"
    ],
    [
        "Burnham-on-Sea",
        "51.2376",
        "-2.9935",
        "United Kingdom",
        "GB",
        "Somerset",
        "",
        "19576"
    ],
    [
        "Abbots Langley",
        "51.7010",
        "-0.4160",
        "United Kingdom",
        "GB",
        "Hertfordshire",
        "",
        "19574"
    ],
    [
        "Mirfield",
        "53.6807",
        "-1.6888",
        "United Kingdom",
        "GB",
        "Kirklees",
        "",
        "19563"
    ],
    [
        "Tiverton",
        "50.9030",
        "-3.4880",
        "United Kingdom",
        "GB",
        "Devon",
        "",
        "19544"
    ],
    [
        "Goole",
        "53.6992",
        "-0.8692",
        "United Kingdom",
        "GB",
        "East Riding of Yorkshire",
        "",
        "19518"
    ],
    [
        "South Ockendon",
        "51.5207",
        "0.2956",
        "United Kingdom",
        "GB",
        "Thurrock",
        "",
        "19460"
    ],
    [
        "Romsey",
        "50.9890",
        "-1.4966",
        "United Kingdom",
        "GB",
        "Hampshire",
        "",
        "19441"
    ],
    [
        "Kempston",
        "52.1140",
        "-0.4970",
        "United Kingdom",
        "GB",
        "Bedford",
        "",
        "19440"
    ],
    [
        "Adel",
        "53.8489",
        "-1.5849",
        "United Kingdom",
        "GB",
        "Leeds",
        "",
        "19430"
    ],
    [
        "Liversedge",
        "53.7067",
        "-1.6900",
        "United Kingdom",
        "GB",
        "Kirklees",
        "",
        "19420"
    ],
    [
        "Hampton",
        "51.4220",
        "-0.3670",
        "United Kingdom",
        "GB",
        "Richmond upon Thames",
        "",
        "19372"
    ],
    [
        "Great Linford",
        "52.0680",
        "-0.7637",
        "United Kingdom",
        "GB",
        "Milton Keynes",
        "",
        "19350"
    ],
    [
        "Faversham",
        "51.3177",
        "0.8928",
        "United Kingdom",
        "GB",
        "Kent",
        "",
        "19316"
    ],
    [
        "Dukinfield",
        "53.4739",
        "-2.0828",
        "United Kingdom",
        "GB",
        "Tameside",
        "",
        "19306"
    ],
    [
        "Stowmarket",
        "52.1900",
        "1.0000",
        "United Kingdom",
        "GB",
        "Suffolk",
        "",
        "19280"
    ],
    [
        "Neath",
        "51.6600",
        "-3.8100",
        "United Kingdom",
        "GB",
        "Neath Port Talbot",
        "",
        "19258"
    ],
    [
        "Ecclesall",
        "53.3620",
        "-1.4980",
        "United Kingdom",
        "GB",
        "Sheffield",
        "",
        "19211"
    ],
    [
        "Molesey",
        "51.4010",
        "-0.3630",
        "United Kingdom",
        "GB",
        "Surrey",
        "",
        "19088"
    ],
    [
        "Cirencester",
        "51.7190",
        "-1.9680",
        "United Kingdom",
        "GB",
        "Gloucestershire",
        "",
        "19076"
    ],
    [
        "Dorchester",
        "50.7154",
        "-2.4367",
        "United Kingdom",
        "GB",
        "Dorset",
        "",
        "19060"
    ],
    [
        "Monkseaton",
        "55.0430",
        "-1.4590",
        "United Kingdom",
        "GB",
        "North Tyneside",
        "",
        "19044"
    ],
    [
        "Linlithgow",
        "55.9791",
        "-3.6105",
        "United Kingdom",
        "GB",
        "West Lothian",
        "",
        "19000"
    ],
    [
        "Southbourne",
        "50.7220",
        "-1.7980",
        "United Kingdom",
        "GB",
        "Bournemouth",
        "",
        "18960"
    ],
    [
        "Horsforth",
        "53.8341",
        "-1.6429",
        "United Kingdom",
        "GB",
        "Leeds",
        "",
        "18895"
    ],
    [
        "Prestatyn",
        "53.3310",
        "-3.4050",
        "United Kingdom",
        "GB",
        "Denbighshire",
        "",
        "18849"
    ],
    [
        "Kilbirnie",
        "55.7550",
        "-4.6860",
        "United Kingdom",
        "GB",
        "North Ayrshire",
        "",
        "18829"
    ],
    [
        "Lancing",
        "50.8320",
        "-0.3190",
        "United Kingdom",
        "GB",
        "West Sussex",
        "",
        "18810"
    ],
    [
        "Ware",
        "51.8109",
        "-0.0314",
        "United Kingdom",
        "GB",
        "Hertfordshire",
        "",
        "18799"
    ],
    [
        "Truro",
        "50.2600",
        "-5.0510",
        "United Kingdom",
        "GB",
        "Cornwall",
        "",
        "18766"
    ],
    [
        "Eastwood",
        "53.0180",
        "-1.3040",
        "United Kingdom",
        "GB",
        "Nottinghamshire",
        "",
        "18612"
    ],
    [
        "East Dereham",
        "52.6810",
        "0.9400",
        "United Kingdom",
        "GB",
        "Norfolk",
        "",
        "18609"
    ],
    [
        "Ebbw Vale",
        "51.7779",
        "-3.2117",
        "United Kingdom",
        "GB",
        "Blaenau Gwent",
        "",
        "18558"
    ],
    [
        "Peterhead",
        "57.5091",
        "-1.7832",
        "United Kingdom",
        "GB",
        "Aberdeenshire",
        "",
        "18537"
    ],
    [
        "Appley Bridge",
        "53.5790",
        "-2.7210",
        "United Kingdom",
        "GB",
        "Lancashire",
        "",
        "18500"
    ],
    [
        "Berkhampstead",
        "51.7600",
        "-0.5600",
        "United Kingdom",
        "GB",
        "Hertfordshire",
        "",
        "18500"
    ],
    [
        "Rawmarsh",
        "53.4636",
        "-1.3439",
        "United Kingdom",
        "GB",
        "Rotherham",
        "",
        "18498"
    ],
    [
        "Poulton le Fylde",
        "53.8470",
        "-2.9950",
        "United Kingdom",
        "GB",
        "Lancashire",
        "",
        "18495"
    ],
    [
        "Staines-upon-Thames",
        "51.4330",
        "-0.5170",
        "United Kingdom",
        "GB",
        "Surrey",
        "",
        "18484"
    ],
    [
        "Bedlington",
        "55.1330",
        "-1.5830",
        "United Kingdom",
        "GB",
        "Northumberland",
        "",
        "18470"
    ],
    [
        "Mill Hill",
        "51.6200",
        "-0.2300",
        "United Kingdom",
        "GB",
        "Barnet",
        "",
        "18451"
    ],
    [
        "Almondbury",
        "53.6344",
        "-1.7489",
        "United Kingdom",
        "GB",
        "Kirklees",
        "",
        "18346"
    ],
    [
        "Hadleigh",
        "51.5535",
        "0.6095",
        "United Kingdom",
        "GB",
        "Essex",
        "",
        "18300"
    ],
    [
        "Staveley",
        "53.2694",
        "-1.3484",
        "United Kingdom",
        "GB",
        "Derbyshire",
        "",
        "18247"
    ],
    [
        "Fulwood",
        "53.3650",
        "-1.5440",
        "United Kingdom",
        "GB",
        "Sheffield",
        "",
        "18233"
    ],
    [
        "Redhill",
        "51.2393",
        "-0.1726",
        "United Kingdom",
        "GB",
        "Surrey",
        "",
        "18163"
    ],
    [
        "Aberystwyth",
        "52.4140",
        "-4.0810",
        "United Kingdom",
        "GB",
        "Ceredigion",
        "",
        "18093"
    ],
    [
        "Sunbury",
        "51.4230",
        "-0.4240",
        "United Kingdom",
        "GB",
        "Surrey",
        "",
        "18041"
    ],
    [
        "Mickleover",
        "52.9010",
        "-1.5520",
        "United Kingdom",
        "GB",
        "Derby",
        "",
        "18000"
    ],
    [
        "Sandbach",
        "53.1460",
        "-2.3670",
        "United Kingdom",
        "GB",
        "Cheshire East",
        "",
        "17976"
    ],
    [
        "Madeley",
        "52.6370",
        "-2.4480",
        "United Kingdom",
        "GB",
        "Telford and Wrekin",
        "",
        "17935"
    ],
    [
        "Grangemouth",
        "56.0120",
        "-3.7170",
        "United Kingdom",
        "GB",
        "Falkirk",
        "",
        "17906"
    ],
    [
        "Ramsbottom",
        "53.6484",
        "-2.3169",
        "United Kingdom",
        "GB",
        "Bury",
        "",
        "17872"
    ],
    [
        "Colne",
        "53.8554",
        "-2.1756",
        "United Kingdom",
        "GB",
        "Lancashire",
        "",
        "17855"
    ],
    [
        "Alton",
        "51.1498",
        "-0.9769",
        "United Kingdom",
        "GB",
        "Hampshire",
        "",
        "17816"
    ],
    [
        "Portchester",
        "50.8420",
        "-1.1200",
        "United Kingdom",
        "GB",
        "Hampshire",
        "",
        "17789"
    ],
    [
        "Guisborough",
        "54.5350",
        "-1.0563",
        "United Kingdom",
        "GB",
        "Redcar and Cleveland",
        "",
        "17777"
    ],
    [
        "Harwich",
        "51.9340",
        "1.2660",
        "United Kingdom",
        "GB",
        "Essex",
        "",
        "17684"
    ],
    [
        "Sleaford",
        "52.9960",
        "-0.4130",
        "United Kingdom",
        "GB",
        "Lincolnshire",
        "",
        "17671"
    ],
    [
        "Moreton",
        "53.4010",
        "-3.1110",
        "United Kingdom",
        "GB",
        "Wirral",
        "",
        "17670"
    ],
    [
        "Quedgeley",
        "51.8250",
        "-2.2800",
        "United Kingdom",
        "GB",
        "Gloucestershire",
        "",
        "17519"
    ],
    [
        "Warminster",
        "51.2050",
        "-2.1810",
        "United Kingdom",
        "GB",
        "Wiltshire",
        "",
        "17490"
    ],
    [
        "Woodhouse",
        "53.3580",
        "-1.3730",
        "United Kingdom",
        "GB",
        "Sheffield",
        "",
        "17450"
    ],
    [
        "Bramhall",
        "53.3570",
        "-2.1640",
        "United Kingdom",
        "GB",
        "Stockport",
        "",
        "17436"
    ],
    [
        "Nantwich",
        "53.0670",
        "-2.5220",
        "United Kingdom",
        "GB",
        "Cheshire East",
        "",
        "17424"
    ],
    [
        "Hednesford",
        "52.7115",
        "-2.0006",
        "United Kingdom",
        "GB",
        "Staffordshire",
        "",
        "17343"
    ],
    [
        "Lewes",
        "50.8756",
        "0.0179",
        "United Kingdom",
        "GB",
        "East Sussex",
        "",
        "17297"
    ],
    [
        "Houghton Regis",
        "51.9039",
        "-0.5247",
        "United Kingdom",
        "GB",
        "Central Bedfordshire",
        "",
        "17280"
    ],
    [
        "Thornton",
        "53.7898",
        "-1.8504",
        "United Kingdom",
        "GB",
        "Bradford",
        "",
        "17276"
    ],
    [
        "Calne",
        "51.4380",
        "-2.0050",
        "United Kingdom",
        "GB",
        "Wiltshire",
        "",
        "17274"
    ],
    [
        "Heanor",
        "53.0140",
        "-1.3540",
        "United Kingdom",
        "GB",
        "Derbyshire",
        "",
        "17251"
    ],
    [
        "Friern Barnet",
        "51.6126",
        "-0.1584",
        "United Kingdom",
        "GB",
        "Barnet",
        "",
        "17250"
    ],
    [
        "Milton",
        "53.0500",
        "-2.1420",
        "United Kingdom",
        "GB",
        "Stoke-on-Trent",
        "",
        "17250"
    ],
    [
        "Glen Parva",
        "52.5867",
        "-1.1617",
        "United Kingdom",
        "GB",
        "Leicestershire",
        "",
        "17189"
    ],
    [
        "Cottingham",
        "53.7822",
        "-0.4136",
        "United Kingdom",
        "GB",
        "Kingston upon Hull, City of",
        "",
        "17164"
    ],
    [
        "Bideford",
        "51.0160",
        "-4.2090",
        "United Kingdom",
        "GB",
        "Devon",
        "",
        "17107"
    ],
    [
        "Oswestry",
        "52.8598",
        "-3.0538",
        "United Kingdom",
        "GB",
        "Shropshire",
        "",
        "17105"
    ],
    [
        "Mosbrough",
        "53.3250",
        "-1.3620",
        "United Kingdom",
        "GB",
        "Sheffield",
        "",
        "17097"
    ],
    [
        "Heysham",
        "54.0460",
        "-2.8940",
        "United Kingdom",
        "GB",
        "Lancashire",
        "",
        "17016"
    ],
    [
        "Golcar",
        "53.6378",
        "-1.8457",
        "United Kingdom",
        "GB",
        "Kirklees",
        "",
        "17000"
    ],
    [
        "Westbury",
        "51.2600",
        "-2.1910",
        "United Kingdom",
        "GB",
        "Wiltshire",
        "",
        "16989"
    ],
    [
        "Heckmondwike",
        "53.7080",
        "-1.6700",
        "United Kingdom",
        "GB",
        "Kirklees",
        "",
        "16986"
    ],
    [
        "Clayton",
        "53.7820",
        "-1.8135",
        "United Kingdom",
        "GB",
        "Bradford",
        "",
        "16982"
    ],
    [
        "Morriston",
        "51.6647",
        "-3.9389",
        "United Kingdom",
        "GB",
        "Swansea",
        "",
        "16928"
    ],
    [
        "High Blantyre",
        "55.7930",
        "-4.0970",
        "United Kingdom",
        "GB",
        "South Lanarkshire",
        "",
        "16900"
    ],
    [
        "Braunstone",
        "52.6160",
        "-1.1750",
        "United Kingdom",
        "GB",
        "Leicestershire",
        "",
        "16850"
    ],
    [
        "Haslingden",
        "53.7050",
        "-2.3280",
        "United Kingdom",
        "GB",
        "Lancashire",
        "",
        "16849"
    ],
    [
        "Northallerton",
        "54.3378",
        "-1.4285",
        "United Kingdom",
        "GB",
        "North Yorkshire",
        "",
        "16832"
    ],
    [
        "Haslemere",
        "51.0900",
        "-0.7120",
        "United Kingdom",
        "GB",
        "Surrey",
        "",
        "16826"
    ],
    [
        "Saint Andrews",
        "56.3404",
        "-2.7955",
        "United Kingdom",
        "GB",
        "Fife",
        "",
        "16801"
    ],
    [
        "Fazakerley",
        "53.4676",
        "-2.9408",
        "United Kingdom",
        "GB",
        "Liverpool",
        "",
        "16786"
    ],
    // [
    //     "Hatfield",
    //     "53.5800",
    //     "-1.0000",
    //     "United Kingdom",
    //     "GB",
    //     "Doncaster",
    //     "",
    //     "16776"
    // ],
    [
        "Windlesham",
        "51.3600",
        "-0.6600",
        "United Kingdom",
        "GB",
        "Surrey",
        "",
        "16775"
    ],
    [
        "Connahs Quay",
        "53.2179",
        "-3.0573",
        "United Kingdom",
        "GB",
        "Flintshire",
        "",
        "16774"
    ],
    [
        "Plumstead",
        "51.4900",
        "0.0900",
        "United Kingdom",
        "GB",
        "Greenwich",
        "",
        "16736"
    ],
    [
        "Ripon",
        "54.1380",
        "-1.5240",
        "United Kingdom",
        "GB",
        "North Yorkshire",
        "",
        "16702"
    ],
    [
        "Brixham",
        "50.3940",
        "-3.5160",
        "United Kingdom",
        "GB",
        "Devon",
        "",
        "16693"
    ],
    [
        "Maltby",
        "53.4260",
        "-1.2100",
        "United Kingdom",
        "GB",
        "Rotherham",
        "",
        "16688"
    ],
    [
        "Banstead",
        "51.3220",
        "-0.2040",
        "United Kingdom",
        "GB",
        "Surrey",
        "",
        "16666"
    ],
    [
        "Whickham",
        "54.9456",
        "-1.6726",
        "United Kingdom",
        "GB",
        "Gateshead",
        "",
        "16652"
    ],
    [
        "Keynsham",
        "51.4135",
        "-2.4968",
        "United Kingdom",
        "GB",
        "Bath and North East Somerset",
        "",
        "16641"
    ],
    [
        "Johnstone",
        "55.8346",
        "-4.5027",
        "United Kingdom",
        "GB",
        "Renfrewshire",
        "",
        "16625"
    ],
    [
        "Cleckheaton",
        "53.7250",
        "-1.7190",
        "United Kingdom",
        "GB",
        "Kirklees",
        "",
        "16622"
    ],
    [
        "Newmarket",
        "52.2459",
        "0.4105",
        "United Kingdom",
        "GB",
        "Suffolk",
        "",
        "16615"
    ],
    [
        "The Mumbles",
        "51.5730",
        "-3.9992",
        "United Kingdom",
        "GB",
        "Swansea",
        "",
        "16600"
    ],
    [
        "Biggleswade",
        "52.0855",
        "-0.2557",
        "United Kingdom",
        "GB",
        "Central Bedfordshire",
        "",
        "16551"
    ],
    [
        "Cowley",
        "51.7330",
        "-1.2150",
        "United Kingdom",
        "GB",
        "Oxfordshire",
        "",
        "16500"
    ],
    [
        "Hebburn",
        "54.9718",
        "-1.5128",
        "United Kingdom",
        "GB",
        "South Tyneside",
        "",
        "16492"
    ],
    [
        "Enfield Lock",
        "51.6686",
        "-0.0260",
        "United Kingdom",
        "GB",
        "Enfield",
        "",
        "16469"
    ],
    [
        "Louth",
        "53.3669",
        "-0.0061",
        "United Kingdom",
        "GB",
        "Lincolnshire",
        "",
        "16419"
    ],
    [
        "Buckhaven",
        "56.1776",
        "-3.0303",
        "United Kingdom",
        "GB",
        "Fife",
        "",
        "16391"
    ],
    [
        "Stone",
        "52.9000",
        "-2.1500",
        "United Kingdom",
        "GB",
        "Staffordshire",
        "",
        "16385"
    ],
    [
        "Saint Ives",
        "52.3344",
        "-0.0761",
        "United Kingdom",
        "GB",
        "Cambridgeshire",
        "",
        "16384"
    ],
    [
        "Denby Dale",
        "53.5720",
        "-1.6550",
        "United Kingdom",
        "GB",
        "Kirklees",
        "",
        "16365"
    ],
    [
        "Bangor",
        "53.2280",
        "-4.1280",
        "United Kingdom",
        "GB",
        "Isle of Anglesey",
        "",
        "16358"
    ],
    [
        "Birstall",
        "53.7343",
        "-1.6609",
        "United Kingdom",
        "GB",
        "Kirklees",
        "",
        "16298"
    ],
    [
        "Clitheroe",
        "53.8711",
        "-2.3916",
        "United Kingdom",
        "GB",
        "Lancashire",
        "",
        "16279"
    ],
    [
        "Queensbury",
        "53.7683",
        "-1.8453",
        "United Kingdom",
        "GB",
        "Calderdale",
        "",
        "16273"
    ],
    [
        "Stepney",
        "51.5152",
        "-0.0462",
        "United Kingdom",
        "GB",
        "Tower Hamlets",
        "",
        "16238"
    ],
    [
        "Basford",
        "52.9780",
        "-1.1690",
        "United Kingdom",
        "GB",
        "Nottingham",
        "",
        "16207"
    ],
    [
        "Saltash",
        "50.4080",
        "-4.2120",
        "United Kingdom",
        "GB",
        "Cornwall",
        "",
        "16184"
    ],
    [
        "Giffnock",
        "55.8051",
        "-4.2946",
        "United Kingdom",
        "GB",
        "East Renfrewshire",
        "",
        "16178"
    ],
    [
        "Tyldesley",
        "53.5166",
        "-2.4667",
        "United Kingdom",
        "GB",
        "Wigan",
        "",
        "16142"
    ],
    [
        "East Barnet",
        "51.6430",
        "-0.1630",
        "United Kingdom",
        "GB",
        "Barnet",
        "",
        "16137"
    ],
    [
        "Upton",
        "53.3850",
        "-3.0990",
        "United Kingdom",
        "GB",
        "Wirral",
        "",
        "16130"
    ],
    [
        "Whittlesey",
        "52.5580",
        "-0.1300",
        "United Kingdom",
        "GB",
        "Cambridgeshire",
        "",
        "16058"
    ],
    [
        "Worcester Park",
        "51.3752",
        "-0.2390",
        "United Kingdom",
        "GB",
        "Sutton",
        "",
        "16031"
    ],
    [
        "Porthcawl",
        "51.4800",
        "-3.6900",
        "United Kingdom",
        "GB",
        "Bridgend",
        "",
        "16005"
    ],
    [
        "East Finchley",
        "51.5902",
        "-0.1753",
        "United Kingdom",
        "GB",
        "Barnet",
        "",
        "15989"
    ],
    [
        "Chertsey",
        "51.3902",
        "-0.5074",
        "United Kingdom",
        "GB",
        "Surrey",
        "",
        "15967"
    ],
    [
        "Dawlish",
        "50.5810",
        "-3.4660",
        "United Kingdom",
        "GB",
        "Devon",
        "",
        "15954"
    ],
    [
        "Penicuik",
        "55.8260",
        "-3.2200",
        "United Kingdom",
        "GB",
        "Midlothian",
        "",
        "15926"
    ],
    [
        "Bingley",
        "53.8509",
        "-1.8380",
        "United Kingdom",
        "GB",
        "Bradford",
        "",
        "15925"
    ],
    [
        "Adwick le Street",
        "53.5677",
        "-1.1931",
        "United Kingdom",
        "GB",
        "Doncaster",
        "",
        "15911"
    ],
    [
        "Hayes",
        "51.3780",
        "0.0192",
        "United Kingdom",
        "GB",
        "Bromley",
        "",
        "15906"
    ],
    [
        "Addlestone",
        "51.3695",
        "-0.4901",
        "United Kingdom",
        "GB",
        "Surrey",
        "",
        "15883"
    ],
    [
        "Royston",
        "52.0471",
        "-0.0202",
        "United Kingdom",
        "GB",
        "Hertfordshire",
        "",
        "15781"
    ],
    [
        "Carterton",
        "51.7600",
        "-1.5900",
        "United Kingdom",
        "GB",
        "Oxfordshire",
        "",
        "15769"
    ],
    [
        "Bebington",
        "53.3500",
        "-3.0030",
        "United Kingdom",
        "GB",
        "Wirral",
        "",
        "15768"
    ],
    [
        "Lymington",
        "50.7500",
        "-1.5500",
        "United Kingdom",
        "GB",
        "Hampshire",
        "",
        "15726"
    ],
    [
        "Bonnyrigg",
        "55.8747",
        "-3.1031",
        "United Kingdom",
        "GB",
        "Midlothian",
        "",
        "15677"
    ],
    [
        "Buckley",
        "53.1720",
        "-3.0860",
        "United Kingdom",
        "GB",
        "Flintshire",
        "",
        "15665"
    ],
    [
        "Ince-in-Makerfield",
        "53.5402",
        "-2.5990",
        "United Kingdom",
        "GB",
        "Wigan",
        "",
        "15664"
    ],
    [
        "Nailsea",
        "51.4300",
        "-2.7600",
        "United Kingdom",
        "GB",
        "North Somerset",
        "",
        "15630"
    ],
    [
        "Thundersley",
        "51.5700",
        "0.5900",
        "United Kingdom",
        "GB",
        "Essex",
        "",
        "15600"
    ],
    [
        "Swinton",
        "53.4877",
        "-1.3149",
        "United Kingdom",
        "GB",
        "Rotherham",
        "",
        "15559"
    ],
    [
        "Wimborne Minster",
        "50.8040",
        "-1.9780",
        "United Kingdom",
        "GB",
        "Dorset",
        "",
        "15552"
    ],
    [
        "West Ham",
        "51.5347",
        "0.0077",
        "United Kingdom",
        "GB",
        "Newham",
        "",
        "15551"
    ],
    [
        "Saffron Walden",
        "52.0220",
        "0.2430",
        "United Kingdom",
        "GB",
        "Essex",
        "",
        "15504"
    ],
    [
        "Stoke Gifford",
        "51.5170",
        "-2.5480",
        "United Kingdom",
        "GB",
        "South Gloucestershire",
        "",
        "15494"
    ],
    [
        "Shipley",
        "53.8330",
        "-1.7770",
        "United Kingdom",
        "GB",
        "Bradford",
        "",
        "15483"
    ],
    [
        "Todmorden",
        "53.7130",
        "-2.0960",
        "United Kingdom",
        "GB",
        "Calderdale",
        "",
        "15481"
    ],
    [
        "Weybridge",
        "51.3620",
        "-0.4530",
        "United Kingdom",
        "GB",
        "Surrey",
        "",
        "15449"
    ],
    [
        "Knaresborough",
        "54.0084",
        "-1.4670",
        "United Kingdom",
        "GB",
        "North Yorkshire",
        "",
        "15441"
    ],
    [
        "Helensburgh",
        "56.0166",
        "-4.7333",
        "United Kingdom",
        "GB",
        "Argyll and Bute",
        "",
        "15430"
    ],
    [
        "Port Glasgow",
        "55.9340",
        "-4.6906",
        "United Kingdom",
        "GB",
        "Inverclyde",
        "",
        "15414"
    ],
    [
        "Seacombe",
        "53.4090",
        "-3.0290",
        "United Kingdom",
        "GB",
        "Wirral",
        "",
        "15387"
    ],
    [
        "Baildon",
        "53.8510",
        "-1.7630",
        "United Kingdom",
        "GB",
        "Bradford",
        "",
        "15360"
    ],
    [
        "Hemsworth",
        "53.6100",
        "-1.3500",
        "United Kingdom",
        "GB",
        "Wakefield",
        "",
        "15350"
    ],
    [
        "Perivale",
        "51.5383",
        "-0.3192",
        "United Kingdom",
        "GB",
        "Ealing",
        "",
        "15339"
    ],
    [
        "Wombwell",
        "53.5160",
        "-1.4000",
        "United Kingdom",
        "GB",
        "Barnsley",
        "",
        "15316"
    ],
    [
        "Stanley",
        "53.7145",
        "-1.4760",
        "United Kingdom",
        "GB",
        "Wakefield",
        "",
        "15314"
    ],
    [
        "Llantrisant",
        "51.5423",
        "-3.3785",
        "United Kingdom",
        "GB",
        "Rhondda Cynon Taff",
        "",
        "15313"
    ],
    [
        "Broxbourne",
        "51.7495",
        "-0.0216",
        "United Kingdom",
        "GB",
        "Essex",
        "",
        "15303"
    ],
    [
        "Hazel Grove",
        "53.3750",
        "-2.1110",
        "United Kingdom",
        "GB",
        "Stockport",
        "",
        "15265"
    ],
    [
        "Featherstone",
        "53.7000",
        "-1.3700",
        "United Kingdom",
        "GB",
        "Wakefield",
        "",
        "15244"
    ],
    [
        "Mexborough",
        "53.4992",
        "-1.2830",
        "United Kingdom",
        "GB",
        "Doncaster",
        "",
        "15244"
    ],
    [
        "Stapleford",
        "52.9290",
        "-1.2740",
        "United Kingdom",
        "GB",
        "Nottinghamshire",
        "",
        "15241"
    ],
    [
        "Neston",
        "53.2890",
        "-3.0740",
        "United Kingdom",
        "GB",
        "Cheshire West and Chester",
        "",
        "15221"
    ],
    [
        "Bidston",
        "53.4020",
        "-3.0780",
        "United Kingdom",
        "GB",
        "Wirral",
        "",
        "15216"
    ],
    [
        "Northenden",
        "53.4075",
        "-2.2583",
        "United Kingdom",
        "GB",
        "Manchester",
        "",
        "15200"
    ],
    [
        "Penrith",
        "54.6648",
        "-2.7548",
        "United Kingdom",
        "GB",
        "Cumbria",
        "",
        "15200"
    ],
    [
        "Chellaston",
        "52.8671",
        "-1.4384",
        "United Kingdom",
        "GB",
        "Derbyshire",
        "",
        "15198"
    ],
    [
        "Palmers Green",
        "51.6178",
        "-0.1092",
        "United Kingdom",
        "GB",
        "Enfield",
        "",
        "15162"
    ],
    [
        "Totteridge",
        "51.6354",
        "-0.2000",
        "United Kingdom",
        "GB",
        "Barnet",
        "",
        "15159"
    ],
    [
        "Blaydon",
        "54.9630",
        "-1.7187",
        "United Kingdom",
        "GB",
        "Gateshead",
        "",
        "15155"
    ],
    [
        "New Brighton",
        "53.4320",
        "-3.0490",
        "United Kingdom",
        "GB",
        "Wirral",
        "",
        "15149"
    ],
    [
        "Teignmouth",
        "50.5515",
        "-3.4886",
        "United Kingdom",
        "GB",
        "Devon",
        "",
        "15129"
    ],
    [
        "Newport Pagnell",
        "52.0870",
        "-0.7220",
        "United Kingdom",
        "GB",
        "Milton Keynes",
        "",
        "15118"
    ],
    [
        "Tredegar",
        "51.7776",
        "-3.2407",
        "United Kingdom",
        "GB",
        "Blaenau Gwent",
        "",
        "15103"
    ],
    [
        "Swallownest",
        "53.3623",
        "-1.3251",
        "United Kingdom",
        "GB",
        "Rotherham",
        "",
        "15022"
    ],
    [
        "Netherton",
        "52.4908",
        "-2.0835",
        "United Kingdom",
        "GB",
        "Dudley",
        "",
        "15017"
    ],
    [
        "Hessle",
        "53.7239",
        "-0.4319",
        "United Kingdom",
        "GB",
        "East Riding of Yorkshire",
        "",
        "15000"
    ],
    [
        "Winkfield",
        "51.4318",
        "-0.7096",
        "United Kingdom",
        "GB",
        "Bracknell Forest",
        "",
        "14998"
    ],
    [
        "Petersfield",
        "51.0038",
        "-0.9345",
        "United Kingdom",
        "GB",
        "Hampshire",
        "",
        "14974"
    ],
    [
        "Larkhall",
        "55.7370",
        "-3.9720",
        "United Kingdom",
        "GB",
        "South Lanarkshire",
        "",
        "14951"
    ],
    [
        "Sudbury",
        "51.5537",
        "-0.3199",
        "United Kingdom",
        "GB",
        "Ealing",
        "",
        "14950"
    ],
    [
        "Wyke",
        "53.7369",
        "-1.7700",
        "United Kingdom",
        "GB",
        "Bradford",
        "",
        "14950"
    ],
    [
        "Kew Green",
        "51.5308",
        "-0.2248",
        "United Kingdom",
        "GB",
        "Richmond upon Thames",
        "",
        "14915"
    ],
    [
        "Bromborough",
        "53.3360",
        "-2.9780",
        "United Kingdom",
        "GB",
        "Wirral",
        "",
        "14850"
    ],
    [
        "Chislehurst",
        "51.4120",
        "0.0750",
        "United Kingdom",
        "GB",
        "Bromley",
        "",
        "14831"
    ],
    [
        "Ilkley",
        "53.9250",
        "-1.8220",
        "United Kingdom",
        "GB",
        "Bradford",
        "",
        "14809"
    ],
    [
        "Baguley",
        "53.3990",
        "-2.2760",
        "United Kingdom",
        "GB",
        "Manchester",
        "",
        "14794"
    ],
    [
        "Minster",
        "51.4210",
        "0.8090",
        "United Kingdom",
        "GB",
        "Kent",
        "",
        "14789"
    ],
    [
        "Balham",
        "51.4434",
        "-0.1525",
        "United Kingdom",
        "GB",
        "Wandsworth",
        "",
        "14751"
    ],
    [
        "Prestwick",
        "55.4956",
        "-4.6142",
        "United Kingdom",
        "GB",
        "South Ayrshire",
        "",
        "14750"
    ],
    [
        "Banbridge",
        "54.3430",
        "-6.2600",
        "United Kingdom",
        "GB",
        "Armagh, Banbridge and Craigavon",
        "",
        "14744"
    ],
    [
        "Bodmin",
        "50.4660",
        "-4.7180",
        "United Kingdom",
        "GB",
        "Cornwall",
        "",
        "14736"
    ],
    [
        "Selby",
        "53.7818",
        "-1.0703",
        "United Kingdom",
        "GB",
        "North Yorkshire",
        "",
        "14731"
    ],
    [
        "Conwy",
        "53.2800",
        "-3.8300",
        "United Kingdom",
        "GB",
        "Conwy",
        "",
        "14723"
    ],
    [
        "Tilehurst",
        "51.4579",
        "-1.0406",
        "United Kingdom",
        "GB",
        "Reading",
        "",
        "14683"
    ],
    [
        "Troon",
        "55.5400",
        "-4.6600",
        "United Kingdom",
        "GB",
        "South Ayrshire",
        "",
        "14680"
    ],
    [
        "Melksham",
        "51.3710",
        "-2.1380",
        "United Kingdom",
        "GB",
        "Wiltshire",
        "",
        "14677"
    ],
    [
        "Wibsey",
        "53.7672",
        "-1.7728",
        "United Kingdom",
        "GB",
        "Bradford",
        "",
        "14671"
    ],
    [
        "Great Baddow",
        "51.7190",
        "0.5070",
        "United Kingdom",
        "GB",
        "Essex",
        "",
        "14650"
    ],
    [
        "Farnborough",
        "51.3591",
        "0.0741",
        "United Kingdom",
        "GB",
        "Bromley",
        "",
        "14632"
    ],
    [
        "Skipton",
        "53.9620",
        "-2.0170",
        "United Kingdom",
        "GB",
        "North Yorkshire",
        "",
        "14623"
    ],
    [
        "Lowton",
        "53.4710",
        "-2.5690",
        "United Kingdom",
        "GB",
        "Wigan",
        "",
        "14605"
    ],
    [
        "Burbage",
        "52.5277",
        "-1.3483",
        "United Kingdom",
        "GB",
        "Leicestershire",
        "",
        "14568"
    ],
    [
        "Thorpe Saint Andrew",
        "52.6354",
        "1.3431",
        "United Kingdom",
        "GB",
        "Norfolk",
        "",
        "14556"
    ],
    [
        "Wellington",
        "50.9755",
        "-3.2243",
        "United Kingdom",
        "GB",
        "Somerset",
        "",
        "14549"
    ],
    [
        "Moston",
        "53.5156",
        "-2.1848",
        "United Kingdom",
        "GB",
        "Manchester",
        "",
        "14518"
    ],
    [
        "Hythe",
        "51.0716",
        "1.0840",
        "United Kingdom",
        "GB",
        "Kent",
        "",
        "14516"
    ],
    [
        "Chelsfield",
        "51.3582",
        "0.1278",
        "United Kingdom",
        "GB",
        "Bromley",
        "",
        "14507"
    ],
    [
        "Uckfield",
        "50.9700",
        "0.1000",
        "United Kingdom",
        "GB",
        "East Sussex",
        "",
        "14493"
    ],
    [
        "Deysbrook",
        "53.4290",
        "-2.9340",
        "United Kingdom",
        "GB",
        "Liverpool",
        "",
        "14490"
    ],
    [
        "Bo’ness",
        "56.0168",
        "-3.6089",
        "United Kingdom",
        "GB",
        "Falkirk",
        "",
        "14490"
    ],
    [
        "Armthorpe",
        "53.5352",
        "-1.0522",
        "United Kingdom",
        "GB",
        "Doncaster",
        "",
        "14457"
    ],
    [
        "Southgate",
        "51.6316",
        "-0.1265",
        "United Kingdom",
        "GB",
        "Enfield",
        "",
        "14454"
    ],
    [
        "Dollis Hill",
        "51.5641",
        "-0.2341",
        "United Kingdom",
        "GB",
        "Brent",
        "",
        "14425"
    ],
    [
        "Wymondham",
        "52.5700",
        "1.1160",
        "United Kingdom",
        "GB",
        "Norfolk",
        "",
        "14405"
    ],
    [
        "Hetton le Hole",
        "54.8208",
        "-1.4488",
        "United Kingdom",
        "GB",
        "Sunderland",
        "",
        "14402"
    ],
    [
        "Amersham",
        "51.6770",
        "-0.6030",
        "United Kingdom",
        "GB",
        "Buckinghamshire",
        "",
        "14384"
    ],
    [
        "West Derby",
        "53.4338",
        "-2.9070",
        "United Kingdom",
        "GB",
        "Liverpool",
        "",
        "14382"
    ],
    [
        "West Drayton",
        "51.5043",
        "-0.4646",
        "United Kingdom",
        "GB",
        "Hillingdon",
        "",
        "14370"
    ],
    [
        "Conisbrough",
        "53.4790",
        "-1.2270",
        "United Kingdom",
        "GB",
        "Doncaster",
        "",
        "14333"
    ],
    [
        "Kidbrooke",
        "51.4650",
        "0.0330",
        "United Kingdom",
        "GB",
        "Greenwich",
        "",
        "14300"
    ],
    [
        "Rock Ferry",
        "53.3730",
        "-3.0080",
        "United Kingdom",
        "GB",
        "Wirral",
        "",
        "14298"
    ],
    [
        "Shirley",
        "51.3813",
        "-0.0543",
        "United Kingdom",
        "GB",
        "Croydon",
        "",
        "14296"
    ],
    [
        "Hawick",
        "55.4220",
        "-2.7870",
        "United Kingdom",
        "GB",
        "Scottish Borders, The",
        "",
        "14294"
    ],
    [
        "Patcham",
        "50.8640",
        "-0.1500",
        "United Kingdom",
        "GB",
        "Brighton and Hove",
        "",
        "14277"
    ],
    [
        "West Wickham",
        "51.3765",
        "-0.0193",
        "United Kingdom",
        "GB",
        "Bromley",
        "",
        "14276"
    ],
    [
        "Weston",
        "53.4130",
        "-2.7980",
        "United Kingdom",
        "GB",
        "Halton",
        "",
        "14263"
    ],
    [
        "Poynton",
        "53.3492",
        "-2.1222",
        "United Kingdom",
        "GB",
        "Cheshire East",
        "",
        "14260"
    ],
    [
        "Seacroft",
        "53.8222",
        "-1.4599",
        "United Kingdom",
        "GB",
        "Leeds",
        "",
        "14246"
    ],
    [
        "Maldon",
        "51.7318",
        "0.6758",
        "United Kingdom",
        "GB",
        "Essex",
        "",
        "14220"
    ],
    [
        "Kearsley",
        "53.5300",
        "-2.3700",
        "United Kingdom",
        "GB",
        "Bolton",
        "",
        "14212"
    ],
    [
        "Caerfyrddin",
        "51.8560",
        "-4.3160",
        "United Kingdom",
        "GB",
        "Carmarthenshire",
        "",
        "14185"
    ],
    [
        "Leyton",
        "51.5606",
        "-0.0155",
        "United Kingdom",
        "GB",
        "Waltham Forest",
        "",
        "14184"
    ],
    [
        "Mackworth",
        "52.9277",
        "-1.5373",
        "United Kingdom",
        "GB",
        "Derby",
        "",
        "14180"
    ],
    [
        "Ashtead",
        "51.3100",
        "-0.2990",
        "United Kingdom",
        "GB",
        "Surrey",
        "",
        "14169"
    ],
    [
        "Wombourn",
        "52.5302",
        "-2.1857",
        "United Kingdom",
        "GB",
        "Staffordshire",
        "",
        "14157"
    ],
    [
        "Smethwick",
        "52.4928",
        "-1.9682",
        "United Kingdom",
        "GB",
        "Sandwell",
        "",
        "14146"
    ],
    [
        "Childwall",
        "53.3950",
        "-2.8810",
        "United Kingdom",
        "GB",
        "Liverpool",
        "",
        "14085"
    ],
    [
        "Cowdenbeath",
        "56.1100",
        "-3.3500",
        "United Kingdom",
        "GB",
        "Fife",
        "",
        "14081"
    ],
    [
        "Forfar",
        "56.6442",
        "-2.8884",
        "United Kingdom",
        "GB",
        "Angus",
        "",
        "14048"
    ],
    [
        "Redruth",
        "50.2330",
        "-5.2240",
        "United Kingdom",
        "GB",
        "Cornwall",
        "",
        "14018"
    ],
    [
        "Morpeth",
        "55.1675",
        "-1.6908",
        "United Kingdom",
        "GB",
        "Northumberland",
        "",
        "14017"
    ],
    [
        "Marlow",
        "51.5700",
        "-0.7800",
        "United Kingdom",
        "GB",
        "Buckinghamshire",
        "",
        "14004"
    ],
    [
        "Pemberton",
        "53.5360",
        "-2.6738",
        "United Kingdom",
        "GB",
        "Wigan",
        "",
        "13982"
    ],
    [
        "Verwood",
        "50.8815",
        "-1.8785",
        "United Kingdom",
        "GB",
        "Dorset",
        "",
        "13969"
    ],
    [
        "Bourne",
        "52.7684",
        "-0.3775",
        "United Kingdom",
        "GB",
        "Lincolnshire",
        "",
        "13961"
    ],
    [
        "Ringwood",
        "50.8500",
        "-1.7800",
        "United Kingdom",
        "GB",
        "Hampshire",
        "",
        "13943"
    ],
    [
        "Brierley Hill",
        "52.4795",
        "-2.1245",
        "United Kingdom",
        "GB",
        "Dudley",
        "",
        "13935"
    ],
    [
        "Streetly",
        "52.5770",
        "-1.8840",
        "United Kingdom",
        "GB",
        "Walsall",
        "",
        "13934"
    ],
    [
        "Milford Haven",
        "51.7142",
        "-5.0427",
        "United Kingdom",
        "GB",
        "Pembrokeshire",
        "",
        "13907"
    ],
    [
        "Bickley",
        "51.4003",
        "0.0466",
        "United Kingdom",
        "GB",
        "Bromley",
        "",
        "13904"
    ],
    [
        "North Hykeham",
        "53.1819",
        "-0.5849",
        "United Kingdom",
        "GB",
        "Lincolnshire",
        "",
        "13884"
    ],
    [
        "Rustington",
        "50.8102",
        "-0.5052",
        "United Kingdom",
        "GB",
        "West Sussex",
        "",
        "13883"
    ],
    [
        "Eastham",
        "53.3130",
        "-2.9620",
        "United Kingdom",
        "GB",
        "Liverpool",
        "",
        "13882"
    ],
    [
        "Cosham",
        "50.8424",
        "-1.0660",
        "United Kingdom",
        "GB",
        "Portsmouth",
        "",
        "13830"
    ],
    [
        "Kidlington",
        "51.8230",
        "-1.2910",
        "United Kingdom",
        "GB",
        "Oxfordshire",
        "",
        "13723"
    ],
    [
        "Knottingley",
        "53.7050",
        "-1.2490",
        "United Kingdom",
        "GB",
        "Wakefield",
        "",
        "13710"
    ],
    [
        "Otley",
        "53.9050",
        "-1.6870",
        "United Kingdom",
        "GB",
        "Leeds",
        "",
        "13668"
    ],
    [
        "Rottingdean",
        "50.8150",
        "-0.0650",
        "United Kingdom",
        "GB",
        "Brighton and Hove",
        "",
        "13651"
    ],
    [
        "Allestree",
        "52.9519",
        "-1.4856",
        "United Kingdom",
        "GB",
        "Derby",
        "",
        "13622"
    ],
    [
        "Middlewich",
        "53.1920",
        "-2.4430",
        "United Kingdom",
        "GB",
        "Cheshire East",
        "",
        "13595"
    ],
    [
        "Bredbury",
        "53.4200",
        "-2.1130",
        "United Kingdom",
        "GB",
        "Stockport",
        "",
        "13593"
    ],
    [
        "Bridport",
        "50.7336",
        "-2.7584",
        "United Kingdom",
        "GB",
        "Dorset",
        "",
        "13569"
    ],
    [
        "Rossington",
        "53.4759",
        "-1.0613",
        "United Kingdom",
        "GB",
        "Doncaster",
        "",
        "13557"
    ],
    [
        "Hilsea",
        "50.8300",
        "-1.0700",
        "United Kingdom",
        "GB",
        "Portsmouth",
        "",
        "13552"
    ],
    [
        "Clifton",
        "53.9721",
        "-1.0979",
        "United Kingdom",
        "GB",
        "York",
        "",
        "13548"
    ],
    [
        "Milngavie",
        "55.9421",
        "-4.3137",
        "United Kingdom",
        "GB",
        "East Dunbartonshire",
        "",
        "13537"
    ],
    [
        "Shepshed",
        "52.7711",
        "-1.2951",
        "United Kingdom",
        "GB",
        "Leicestershire",
        "",
        "13505"
    ],
    [
        "Ystrad Mynach",
        "51.6419",
        "-3.2405",
        "United Kingdom",
        "GB",
        "Caerphilly",
        "",
        "13500"
    ],
    [
        "Little Hulton",
        "53.5300",
        "-2.4180",
        "United Kingdom",
        "GB",
        "Salford",
        "",
        "13469"
    ],
    [
        "Alexandria",
        "55.9800",
        "-4.5800",
        "United Kingdom",
        "GB",
        "West Dunbartonshire",
        "",
        "13444"
    ],
    [
        "Rosyth",
        "56.0339",
        "-3.4323",
        "United Kingdom",
        "GB",
        "Fife",
        "",
        "13440"
    ],
    [
        "Chaddesden",
        "52.9301",
        "-1.4383",
        "United Kingdom",
        "GB",
        "Derby",
        "",
        "13413"
    ],
    [
        "Heswall",
        "53.3280",
        "-3.0990",
        "United Kingdom",
        "GB",
        "Wirral",
        "",
        "13401"
    ],
    [
        "Amblecote",
        "52.4600",
        "-2.1600",
        "United Kingdom",
        "GB",
        "Dudley",
        "",
        "13393"
    ],
    [
        "Saint Budeaux",
        "50.4033",
        "-4.1856",
        "United Kingdom",
        "GB",
        "Plymouth",
        "",
        "13369"
    ],
    [
        "Egg Buckland",
        "50.4006",
        "-4.1136",
        "United Kingdom",
        "GB",
        "Plymouth",
        "",
        "13351"
    ],
    [
        "Bacup",
        "53.7040",
        "-2.1990",
        "United Kingdom",
        "GB",
        "Lancashire",
        "",
        "13323"
    ],
    [
        "Ampthill",
        "52.0263",
        "-0.4906",
        "United Kingdom",
        "GB",
        "Central Bedfordshire",
        "",
        "13307"
    ],
    [
        "Shirebrook",
        "53.2048",
        "-1.2197",
        "United Kingdom",
        "GB",
        "Derbyshire",
        "",
        "13300"
    ],
    [
        "Carluke",
        "55.7337",
        "-3.8343",
        "United Kingdom",
        "GB",
        "South Lanarkshire",
        "",
        "13300"
    ],
    [
        "Standish",
        "53.5860",
        "-2.6640",
        "United Kingdom",
        "GB",
        "Wigan",
        "",
        "13278"
    ],
    [
        "West Boldon",
        "54.9447",
        "-1.4409",
        "United Kingdom",
        "GB",
        "South Tyneside",
        "",
        "13271"
    ],
    [
        "Dingle",
        "53.3774",
        "-2.9613",
        "United Kingdom",
        "GB",
        "Liverpool",
        "",
        "13246"
    ],
    [
        "Whitby",
        "54.4858",
        "-0.6206",
        "United Kingdom",
        "GB",
        "North Yorkshire",
        "",
        "13213"
    ],
    [
        "Walsall Wood",
        "52.6277",
        "-1.9301",
        "United Kingdom",
        "GB",
        "Walsall",
        "",
        "13207"
    ],
    [
        "Southwick",
        "50.8360",
        "-0.2390",
        "United Kingdom",
        "GB",
        "West Sussex",
        "",
        "13195"
    ],
    [
        "Knutsford",
        "53.3025",
        "-2.3708",
        "United Kingdom",
        "GB",
        "Cheshire East",
        "",
        "13191"
    ],
    [
        "Broughty Ferry",
        "56.4672",
        "-2.8699",
        "United Kingdom",
        "GB",
        "Dundee City",
        "",
        "13155"
    ],
    [
        "Hamworthy",
        "50.7207",
        "-2.0109",
        "United Kingdom",
        "GB",
        "Poole",
        "",
        "13141"
    ],
    [
        "Fraserburgh",
        "57.6930",
        "-2.0050",
        "United Kingdom",
        "GB",
        "Aberdeenshire",
        "",
        "13100"
    ],
    [
        "Wollaston",
        "52.4619",
        "-2.1663",
        "United Kingdom",
        "GB",
        "Dudley",
        "",
        "13092"
    ],
    [
        "Uttoxeter",
        "52.8980",
        "-1.8600",
        "United Kingdom",
        "GB",
        "Staffordshire",
        "",
        "13089"
    ],
    [
        "Great Driffield",
        "54.0050",
        "-0.4380",
        "United Kingdom",
        "GB",
        "East Riding of Yorkshire",
        "",
        "13080"
    ],
    [
        "Chard",
        "50.8728",
        "-2.9587",
        "United Kingdom",
        "GB",
        "Somerset",
        "",
        "13074"
    ],
    [
        "Goodmayes",
        "51.5584",
        "0.1119",
        "United Kingdom",
        "GB",
        "Redbridge",
        "",
        "13069"
    ],
    [
        "Pendlebury",
        "53.5075",
        "-2.3154",
        "United Kingdom",
        "GB",
        "Salford",
        "",
        "13069"
    ],
    [
        "Sudbury",
        "52.0417",
        "0.7282",
        "United Kingdom",
        "GB",
        "Suffolk",
        "",
        "13063"
    ],
    [
        "Milnrow",
        "53.6101",
        "-2.1111",
        "United Kingdom",
        "GB",
        "Rochdale",
        "",
        "13061"
    ],
    [
        "Holborn",
        "51.5172",
        "-0.1182",
        "United Kingdom",
        "GB",
        "Camden",
        "",
        "13023"
    ],
    [
        "Brackley",
        "52.0320",
        "-1.1470",
        "United Kingdom",
        "GB",
        "Northamptonshire",
        "",
        "13018"
    ],
    [
        "Midsomer Norton",
        "51.2842",
        "-2.4817",
        "United Kingdom",
        "GB",
        "Bath and North East Somerset",
        "",
        "13000"
    ],
    [
        "Corsham",
        "51.4300",
        "-2.1900",
        "United Kingdom",
        "GB",
        "Wiltshire",
        "",
        "13000"
    ],
    [
        "Cumnock",
        "55.4529",
        "-4.2638",
        "United Kingdom",
        "GB",
        "East Ayrshire",
        "",
        "13000"
    ],
    [
        "Gornalwood",
        "52.5230",
        "-2.1240",
        "United Kingdom",
        "GB",
        "Dudley",
        "",
        "12992"
    ],
    [
        "Yiewsley",
        "51.5130",
        "-0.4710",
        "United Kingdom",
        "GB",
        "Hillingdon",
        "",
        "12979"
    ],
    [
        "Shenley Church End",
        "52.0220",
        "-0.7880",
        "United Kingdom",
        "GB",
        "Milton Keynes",
        "",
        "12961"
    ],
    [
        "Flint",
        "53.2482",
        "-3.1358",
        "United Kingdom",
        "GB",
        "Flintshire",
        "",
        "12953"
    ],
    [
        "Woolton",
        "53.3740",
        "-2.8650",
        "United Kingdom",
        "GB",
        "Liverpool",
        "",
        "12921"
    ],
    [
        "Leagrave",
        "51.9030",
        "-0.4660",
        "United Kingdom",
        "GB",
        "Luton",
        "",
        "12910"
    ],
    [
        "Cliftonville",
        "51.3881",
        "1.4046",
        "United Kingdom",
        "GB",
        "Kent",
        "",
        "12900"
    ],
    [
        "Buckingham",
        "51.9950",
        "-0.9860",
        "United Kingdom",
        "GB",
        "Buckinghamshire",
        "",
        "12890"
    ],
    [
        "Chilwell",
        "52.9160",
        "-1.2350",
        "United Kingdom",
        "GB",
        "Nottinghamshire",
        "",
        "12864"
    ],
    [
        "Syston",
        "52.7000",
        "-1.0800",
        "United Kingdom",
        "GB",
        "Leicestershire",
        "",
        "12804"
    ],
    [
        "Little Lever",
        "53.5630",
        "-2.3690",
        "United Kingdom",
        "GB",
        "Bolton",
        "",
        "12803"
    ],
    [
        "Sanderstead",
        "51.3358",
        "-0.0818",
        "United Kingdom",
        "GB",
        "Croydon",
        "",
        "12777"
    ],
    [
        "Chalfont Saint Peter",
        "51.6070",
        "-0.5560",
        "United Kingdom",
        "GB",
        "Buckinghamshire",
        "",
        "12766"
    ],
    [
        "Ainsdale",
        "53.6021",
        "-3.0405",
        "United Kingdom",
        "GB",
        "Sefton",
        "",
        "12723"
    ],
    [
        "Flitwick",
        "52.0038",
        "-0.4966",
        "United Kingdom",
        "GB",
        "Central Bedfordshire",
        "",
        "12700"
    ],
    [
        "Brownhills",
        "52.6470",
        "-1.9330",
        "United Kingdom",
        "GB",
        "Walsall",
        "",
        "12676"
    ],
    [
        "Hornsey",
        "51.5870",
        "-0.1180",
        "United Kingdom",
        "GB",
        "Haringey",
        "",
        "12659"
    ],
    [
        "Sutton on Hull",
        "53.7806",
        "-0.3047",
        "United Kingdom",
        "GB",
        "Kingston upon Hull, City of",
        "",
        "12649"
    ],
    [
        "Horndean",
        "50.9136",
        "-0.9961",
        "United Kingdom",
        "GB",
        "Hampshire",
        "",
        "12639"
    ],
    [
        "North Walsham",
        "52.8210",
        "1.3870",
        "United Kingdom",
        "GB",
        "Norfolk",
        "",
        "12634"
    ],
    [
        "Galashiels",
        "55.6194",
        "-2.8033",
        "United Kingdom",
        "GB",
        "Scottish Borders, The",
        "",
        "12600"
    ],
    [
        "Selston",
        "53.0700",
        "-1.3000",
        "United Kingdom",
        "GB",
        "Nottinghamshire",
        "",
        "12596"
    ],
    [
        "Forres",
        "57.6080",
        "-3.6200",
        "United Kingdom",
        "GB",
        "Moray",
        "",
        "12587"
    ],
    [
        "Wordsley",
        "52.4830",
        "-2.1500",
        "United Kingdom",
        "GB",
        "Dudley",
        "",
        "12582"
    ],
    [
        "Tranent",
        "55.9450",
        "-2.9540",
        "United Kingdom",
        "GB",
        "East Lothian",
        "",
        "12582"
    ],
    [
        "Sidmouth",
        "50.6800",
        "-3.2390",
        "United Kingdom",
        "GB",
        "Devon",
        "",
        "12569"
    ],
    [
        "Croxley Green",
        "51.6470",
        "-0.4450",
        "United Kingdom",
        "GB",
        "Hertfordshire",
        "",
        "12562"
    ],
    [
        "Mablethorpe",
        "53.3409",
        "0.2610",
        "United Kingdom",
        "GB",
        "Lincolnshire",
        "",
        "12531"
    ],
    [
        "Abergavenny",
        "51.8240",
        "-3.0167",
        "United Kingdom",
        "GB",
        "Monmouthshire",
        "",
        "12515"
    ],
    [
        "Wolverton",
        "52.0626",
        "-0.8102",
        "United Kingdom",
        "GB",
        "Milton Keynes",
        "",
        "12492"
    ],
    [
        "Costessey",
        "52.6602",
        "1.2161",
        "United Kingdom",
        "GB",
        "Norfolk",
        "",
        "12463"
    ],
    [
        "Barton upon Irwell",
        "53.4760",
        "-2.3600",
        "United Kingdom",
        "GB",
        "Salford",
        "",
        "12462"
    ],
    [
        "Bickenhill",
        "52.4390",
        "-1.7250",
        "United Kingdom",
        "GB",
        "Solihull",
        "",
        "12456"
    ],
    [
        "Tilbury",
        "51.4606",
        "0.3582",
        "United Kingdom",
        "GB",
        "Thurrock",
        "",
        "12450"
    ],
    [
        "Chigwell",
        "51.6225",
        "0.0723",
        "United Kingdom",
        "GB",
        "Essex",
        "",
        "12449"
    ],
    [
        "Blunsdon Saint Andrew",
        "51.6100",
        "-1.7900",
        "United Kingdom",
        "GB",
        "Swindon",
        "",
        "12414"
    ],
    [
        "Hersham",
        "51.3681",
        "-0.4008",
        "United Kingdom",
        "GB",
        "Surrey",
        "",
        "12414"
    ],
    [
        "Spondon",
        "52.9200",
        "-1.4010",
        "United Kingdom",
        "GB",
        "Derby",
        "",
        "12377"
    ],
    [
        "Ashby de la Zouch",
        "52.7460",
        "-1.4760",
        "United Kingdom",
        "GB",
        "Leicestershire",
        "",
        "12370"
    ],
    [
        "Coseley",
        "52.5500",
        "-2.0830",
        "United Kingdom",
        "GB",
        "Dudley",
        "",
        "12357"
    ],
    [
        "Ovenden",
        "53.7432",
        "-1.8779",
        "United Kingdom",
        "GB",
        "Calderdale",
        "",
        "12351"
    ],
    [
        "Chepstow",
        "51.6420",
        "-2.6750",
        "United Kingdom",
        "GB",
        "Monmouthshire",
        "",
        "12350"
    ],
    [
        "Lymm",
        "53.3834",
        "-2.4750",
        "United Kingdom",
        "GB",
        "Cheshire East",
        "",
        "12350"
    ],
    [
        "Lye",
        "52.4590",
        "-2.1160",
        "United Kingdom",
        "GB",
        "Dudley",
        "",
        "12346"
    ],
    [
        "Thornbury",
        "51.6094",
        "-2.5249",
        "United Kingdom",
        "GB",
        "South Gloucestershire",
        "",
        "12342"
    ],
    [
        "Dalkeith",
        "55.8958",
        "-3.0583",
        "United Kingdom",
        "GB",
        "Midlothian",
        "",
        "12342"
    ],
    [
        "Tonyrefail",
        "51.5840",
        "-3.4306",
        "United Kingdom",
        "GB",
        "Rhondda Cynon Taff",
        "",
        "12301"
    ],
    [
        "New Mills",
        "53.3670",
        "-2.0070",
        "United Kingdom",
        "GB",
        "Derbyshire",
        "",
        "12291"
    ],
    [
        "Thatto Heath",
        "53.4352",
        "-2.7481",
        "United Kingdom",
        "GB",
        "St. Helens",
        "",
        "12280"
    ],
    [
        "Harrow on the Hill",
        "51.5655",
        "-0.3327",
        "United Kingdom",
        "GB",
        "Harrow",
        "",
        "12270"
    ],
    [
        "Newhaven",
        "50.8000",
        "0.0600",
        "United Kingdom",
        "GB",
        "East Sussex",
        "",
        "12232"
    ],
    [
        "Caldicot",
        "51.5910",
        "-2.7492",
        "United Kingdom",
        "GB",
        "Monmouthshire",
        "",
        "12230"
    ],
    [
        "Olton",
        "52.4377",
        "-1.8058",
        "United Kingdom",
        "GB",
        "Solihull",
        "",
        "12167"
    ],
    [
        "Cheadle",
        "52.9849",
        "-1.9865",
        "United Kingdom",
        "GB",
        "Staffordshire",
        "",
        "12165"
    ],
    [
        "Bamber Bridge",
        "53.7281",
        "-2.6606",
        "United Kingdom",
        "GB",
        "Lancashire",
        "",
        "12126"
    ],
    [
        "Huntington",
        "53.9926",
        "-1.0430",
        "United Kingdom",
        "GB",
        "York",
        "",
        "12108"
    ],
    [
        "Sedgley",
        "52.5400",
        "-2.1230",
        "United Kingdom",
        "GB",
        "Dudley",
        "",
        "12087"
    ],
    [
        "Beaconsfield",
        "51.6009",
        "-0.6347",
        "United Kingdom",
        "GB",
        "Buckinghamshire",
        "",
        "12081"
    ],
    [
        "Bridgnorth",
        "52.5350",
        "-2.4195",
        "United Kingdom",
        "GB",
        "Shropshire",
        "",
        "12079"
    ],
    [
        "Fenton",
        "52.9977",
        "-2.1578",
        "United Kingdom",
        "GB",
        "Stoke-on-Trent",
        "",
        "12070"
    ],
    [
        "Berwick-Upon-Tweed",
        "55.7710",
        "-2.0070",
        "United Kingdom",
        "GB",
        "Northumberland",
        "",
        "12043"
    ],
    [
        "Hwlffordd",
        "51.8000",
        "-4.9700",
        "United Kingdom",
        "GB",
        "Pembrokeshire",
        "",
        "12042"
    ],
    [
        "Wells",
        "51.2090",
        "-2.6470",
        "United Kingdom",
        "GB",
        "Somerset",
        "",
        "12000"
    ],
    [
        "Broxburn",
        "55.9340",
        "-3.4710",
        "United Kingdom",
        "GB",
        "West Lothian",
        "",
        "12000"
    ],
    [
        "Warsop",
        "53.2000",
        "-1.1500",
        "United Kingdom",
        "GB",
        "Nottinghamshire",
        "",
        "11999"
    ],
    [
        "Minehead",
        "51.2038",
        "-3.4738",
        "United Kingdom",
        "GB",
        "Somerset",
        "",
        "11981"
    ],
    [
        "Montrose",
        "56.7080",
        "-2.4670",
        "United Kingdom",
        "GB",
        "Angus",
        "",
        "11955"
    ],
    [
        "Broughton Astley",
        "52.5278",
        "-1.2275",
        "United Kingdom",
        "GB",
        "Leicestershire",
        "",
        "11940"
    ],
    [
        "Sheerness",
        "51.4410",
        "0.7600",
        "United Kingdom",
        "GB",
        "Kent",
        "",
        "11938"
    ],
    [
        "Halstead",
        "51.9451",
        "0.6411",
        "United Kingdom",
        "GB",
        "Essex",
        "",
        "11906"
    ],
    [
        "Bargoed",
        "51.6900",
        "-3.2400",
        "United Kingdom",
        "GB",
        "Caerphilly",
        "",
        "11900"
    ],
    [
        "Rushall",
        "52.6110",
        "-1.9570",
        "United Kingdom",
        "GB",
        "Walsall",
        "",
        "11871"
    ],
    [
        "Snaresbrook",
        "51.5870",
        "0.0146",
        "United Kingdom",
        "GB",
        "Redbridge",
        "",
        "11868"
    ],
    [
        "Sandown",
        "50.6551",
        "-1.1541",
        "United Kingdom",
        "GB",
        "Isle of Wight",
        "",
        "11868"
    ],
    [
        "Hoyland Nether",
        "53.4985",
        "-1.4406",
        "United Kingdom",
        "GB",
        "Barnsley",
        "",
        "11852"
    ],
    [
        "Ivybridge",
        "50.3890",
        "-3.9210",
        "United Kingdom",
        "GB",
        "Devon",
        "",
        "11851"
    ],
    [
        "Torton",
        "52.4522",
        "-2.1606",
        "United Kingdom",
        "GB",
        "Worcestershire",
        "",
        "11841"
    ],
    [
        "Trentham",
        "52.9663",
        "-2.1899",
        "United Kingdom",
        "GB",
        "Staffordshire",
        "",
        "11836"
    ],
    [
        "Hexham",
        "54.9710",
        "-2.1010",
        "United Kingdom",
        "GB",
        "Northumberland",
        "",
        "11829"
    ],
    [
        "Honiton",
        "50.8000",
        "-3.1900",
        "United Kingdom",
        "GB",
        "Devon",
        "",
        "11822"
    ],
    [
        "Wath upon Dearne",
        "53.5022",
        "-1.3402",
        "United Kingdom",
        "GB",
        "Rotherham",
        "",
        "11816"
    ],
    [
        "Street",
        "51.1235",
        "-2.7381",
        "United Kingdom",
        "GB",
        "Somerset",
        "",
        "11805"
    ],
    [
        "Oswaldtwistle",
        "53.7430",
        "-2.3930",
        "United Kingdom",
        "GB",
        "Lancashire",
        "",
        "11803"
    ],
    [
        "Alsager",
        "53.0961",
        "-2.3048",
        "United Kingdom",
        "GB",
        "Cheshire East",
        "",
        "11775"
    ],
    [
        "Market Drayton",
        "52.9044",
        "-2.4848",
        "United Kingdom",
        "GB",
        "Staffordshire",
        "",
        "11773"
    ],
    [
        "Gillingham",
        "51.0375",
        "-2.2748",
        "United Kingdom",
        "GB",
        "Dorset",
        "",
        "11756"
    ],
    [
        "Hackney",
        "51.5414",
        "-0.0266",
        "United Kingdom",
        "GB",
        "Hackney",
        "",
        "11734"
    ],
    [
        "Tring",
        "51.7962",
        "-0.6592",
        "United Kingdom",
        "GB",
        "Hertfordshire",
        "",
        "11730"
    ],
    [
        "Devizes",
        "51.3530",
        "-1.9940",
        "United Kingdom",
        "GB",
        "Wiltshire",
        "",
        "11715"
    ],
    [
        "Sowerby Bridge",
        "53.7100",
        "-1.9100",
        "United Kingdom",
        "GB",
        "Calderdale",
        "",
        "11703"
    ],
    [
        "Risca",
        "51.6080",
        "-3.0910",
        "United Kingdom",
        "GB",
        "Caerphilly",
        "",
        "11693"
    ],
    [
        "Leominster",
        "52.2282",
        "-2.7385",
        "United Kingdom",
        "GB",
        "Herefordshire",
        "",
        "11691"
    ],
    [
        "Ulverston",
        "54.1930",
        "-3.0900",
        "United Kingdom",
        "GB",
        "Cumbria",
        "",
        "11678"
    ],
    [
        "Elland",
        "53.6830",
        "-1.8400",
        "United Kingdom",
        "GB",
        "Calderdale",
        "",
        "11676"
    ],
    [
        "Prudhoe",
        "54.9610",
        "-1.8490",
        "United Kingdom",
        "GB",
        "Northumberland",
        "",
        "11675"
    ],
    [
        "Bolsover",
        "53.2304",
        "-1.2875",
        "United Kingdom",
        "GB",
        "Derbyshire",
        "",
        "11673"
    ],
    [
        "Bryn",
        "53.4990",
        "-2.6570",
        "United Kingdom",
        "GB",
        "Wigan",
        "",
        "11662"
    ],
    [
        "Sandy",
        "52.1310",
        "-0.2970",
        "United Kingdom",
        "GB",
        "Central Bedfordshire",
        "",
        "11657"
    ],
    [
        "Henley on Thames",
        "51.5360",
        "-0.8980",
        "United Kingdom",
        "GB",
        "Oxfordshire",
        "",
        "11619"
    ],
    [
        "Ascot",
        "51.4084",
        "-0.6707",
        "United Kingdom",
        "GB",
        "Windsor and Maidenhead",
        "",
        "11603"
    ],
    [
        "Sunninghill",
        "51.4050",
        "-0.6560",
        "United Kingdom",
        "GB",
        "Windsor and Maidenhead",
        "",
        "11603"
    ],
    [
        "Stonehaven",
        "56.9640",
        "-2.2110",
        "United Kingdom",
        "GB",
        "Aberdeenshire",
        "",
        "11602"
    ],
    [
        "Abertillery",
        "51.7300",
        "-3.1300",
        "United Kingdom",
        "GB",
        "Blaenau Gwent",
        "",
        "11601"
    ],
    [
        "Wallingford",
        "51.5990",
        "-1.1250",
        "United Kingdom",
        "GB",
        "Oxfordshire",
        "",
        "11600"
    ],
    [
        "Thame",
        "51.7500",
        "-0.9700",
        "United Kingdom",
        "GB",
        "Oxfordshire",
        "",
        "11561"
    ],
    [
        "Belgrave",
        "52.6566",
        "-1.1262",
        "United Kingdom",
        "GB",
        "Leicester",
        "",
        "11558"
    ],
    [
        "Wanstead",
        "51.5778",
        "0.0286",
        "United Kingdom",
        "GB",
        "Redbridge",
        "",
        "11543"
    ],
    [
        "Blundellsands",
        "53.4800",
        "-3.0500",
        "United Kingdom",
        "GB",
        "Sefton",
        "",
        "11514"
    ],
    [
        "Brislington",
        "51.4316",
        "-2.5439",
        "United Kingdom",
        "GB",
        "Bristol, City of",
        "",
        "11511"
    ],
    [
        "Gourock",
        "55.9538",
        "-4.8173",
        "United Kingdom",
        "GB",
        "Inverclyde",
        "",
        "11511"
    ],
    [
        "Pelsall",
        "52.6310",
        "-1.9720",
        "United Kingdom",
        "GB",
        "Walsall",
        "",
        "11505"
    ]
];