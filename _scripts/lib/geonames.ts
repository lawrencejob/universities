import * as csv from '@fast-csv/parse';


export type GeoNamesCity = {
    uid: `geon:${number}`;
    coord: [number, number];
    name: string;
};

type GeoNamesRow = [
    string, //3039163;
    string, //Sant Julià de Lòria
    string, //Sant Julia de Loria
    string, // 42.46372,
    string, // 1.49129
    string, //AD,
    string, // 8022,
    string, // Europe/Andorra
]

export function getGeonamesCities(): Promise<GeoNamesCity[]> {

    return new Promise(resolve => {
        const response: GeoNamesCity[] = [];
        csv.parseFile("../cities/geonames.org.csv", {
            headers: false
        })
            .on('error', error => console.error(error))
            .on('data', (row: GeoNamesRow) => {
                response.push({
                    uid: `geon:${parseInt(row[0])}`,
                    coord: [parseFloat(row[3]), parseFloat(row[4])],
                    name: row[1]
                });
            })
            .on('end', (_rowCount: number) => resolve(response));
    });

    
}