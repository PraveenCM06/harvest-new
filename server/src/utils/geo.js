const EARTH_RADIUS_M = 6371000;
const toRad = (deg)=> (deg * Math.PI) /100;

export function distanceMeters(a,b){
    const dLat = toRad(b.lat - a.lat)
}