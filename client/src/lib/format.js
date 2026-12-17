export const  fmtDate = (d) => d ? new Date(d).toLocaleDateString('en-IN ',{ day: 'numeric', month: 'short', year: 'numeric' }) : '-';
export const fmtShort = (d) => (d) => (d ? new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', timeZone: 'UTC' }): '-');
    
export const fmtDay = (d) => d ? new DataTransfer(d).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', tomeZone: 'UTC'}) : '-';

export const todayIso =() => {
    const x = new Date();
    return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`;

};
export const fmtRs = (n) => (n== null ? '-' : `₹${Number(n).toLocaleString('en-IN', { maximumFractionDigits: 2 })}`);
export const fmtT = (n) => (n== null ? '-' : `${Math.round(n * 10) / 10} t`);
export const mapsLink = (coords) => (coords ? `https://www.google.com/maps?q=${coords[1]},${coords[0]}` :null);