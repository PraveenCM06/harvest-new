export default function CapacityBar({ planned = 0,capacity =0 }) {
    const pct = capacity ? Math.round((planned / capacity) * 100): 0;
    const tone  = pct > 100 ? 'over' : pct >= 85 ? 'good' :pct >=50 ? 'mid' : 'low';
    return (
        <div className="capbar" title={`${Math.round(planned)} of ${capacity} t (${pct}%)`} >
        <div className={`capbar-fill capbar-${tone}`} style={{ width: `${Math.min(pct, 100)}%` }} />
        <span className="capbar-label">
            {Math.round(planned)} / {capacity} t . {pct}%
        </span>
        </div>
    );
    }