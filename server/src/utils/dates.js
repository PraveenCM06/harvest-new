export function addMonths(date, months){
    const d = new Date(date);
    d.setMonth(d.getMonth() + months);
    return d;
}

export function startOfDay(date){
    const d = new Date(date);
    d.setUTCHours(0,0,0,0);
    return d;
}

export function addDays(date, days){
    const d= new Date(date);
    d.setUTCDate(d.getUTCDate() + days);
    return d;
}