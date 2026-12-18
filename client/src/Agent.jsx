import { useState } from "react";
import {Link, useParams} from 'react-router-dom';
import {api} from './api';
import {VARIETIES} from './data';
import {Alert, Field, Kv, fmtDate, fmtT, todayIso, useAsync, useLoad} from './ui';

export function AgentAssignments(){
    const {data} = useLoad(()=> api.agent.assignments(), [], 20000);
    return (
        <section className="stack">
            <h1>Farms to Visit</h1>
            {data?.assignments.map((a) => (
                <div className="box bar" key={a._id}>
                    <div className="grow">
                        <h3>{a.farmer.name}</h3>
                        <a href={`tel:${a.farmer.phone}`}>Call {a.farmer.phone} </a>
                        <p className="muted">{a.farm.label} - {a.farm.areaAcres} acres - requested {fmtDate(a.createdAt)}  </p>
                    </div>
                    <Link className="btn" to={`/agent/verify/${a._id}`}>Start verification</Link>
                </div>
            ))}
            {data?.assignments.length === 0 && <p className="muted">No farms to visit right now</p> }
        </section>
    )
}


export function AgentVerify(){
    const {id} = useParams();
    const {data} = useLoad(()=> api.agent.assignment(id), [id]);
    const [f, setF] = useState({variety: '', plantingDate: '', acres: '', photo:null})
    const [done, setDone] = useState(null);
    const {loading, error, run} = useAsync();
    const a = data?.assignment;
    if(!a) return null;
    const set = (k)=> (e) => setF({ ...f, [k]: e.target.files ? e.target.files[0] : e.target.value });
    const submit = (e) =>{
        e.preventDefault();
        run(async ()=> setDone((await api.agent.verify(id, f)).verification));
    };

    if(done){
        return (
            <div className="box stack">
                <h1>Verification complete</h1>
                <Alert type="ok">{a.farmer.name}'s farm is verified. The farmer has been sent an SMS</Alert>
                <Kv rows={[['Parchi no.', <b>{done.parchiNo}</b>], ['Harvest window', `${fmtDate(done.harvestWindow.start)} to ${fmtDate(done.harvestWindow.end)}`], ['Estimated yield', fmtT(done.estimatedYieldTonnes)]]}/>
                <Link to='/agent' >Back to my farms</Link>
            </div>
        );
    }
    return(
        <form className="box" onSubmit={submit}>
            <Link to='/agent'> Back to my farms </Link>
            <h1>Verify farm</h1>
            <p>{a.farmer.name} | {a.farmer.phone} | {a.farm.label}, {a.farm.areaAcres} acres declared </p>
            <Field as="select" label="Sugarcane variety" value={f.variety} onChange={set('variety')} required >
                <option value="">Choose...</option>
                {Object.keys(VARIETIES).map((n)=> <option key={n}>{n}</option> )}
            </Field>
            <Field label="Planting date" type="date" max={todayIso()} value={f.plantingDate} onChange={set('plantingDate')} required/>
            <Field label="Measured are (acres)" type="number" min="0.1" step="0.1" value={f.acres} onChange={set('acres')}  required/>
            <Field label="Photo of farmer in the field" type="file" accept="image/*" onChange={set('photo')} required />
            <p className="muted">The parchi number is issued when you submit and sent to the farmer by SMS.</p>
            <Alert>{error}</Alert>
            <button disabled={loading}>Complete verification</button>
        </form>
    )
}