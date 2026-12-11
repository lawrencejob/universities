export function interpretLatLng(latlon: string): [number, number] | null {
    let split = latlon.split(/([0-9]+\.[0-9]+)+/);

    const asNum = split
        .map(numstr => parseFloat(numstr))
        .filter(num => num !== 0 && !isNaN(num))
        .map(num => num.toFixed(3))
        .map(numstr => parseFloat(numstr));

    if (asNum.length === 2) {
        return asNum as [number, number];
    } else {
        return null;
    }
}