import { useEffect, useState } from "react";
import {useSearchParams} from 'react-router-dom'
import {api} from './api'
import {Alert, Badge, CapacityBar, Field, Kv, fmtDay, fmtRs, fmtT, todayIso, useAsync, useLoad} from './ui';

export function MillPlan(){
    const {data, error, reload} = useLoad(()=>api.mill.plan(todayIso(), 7));
    const gen = useAsync();
    const generate = ()=> gen.run(async ()=> {
        await api.mill.generatePlan(todayIso(), 7);
        reload();
    });
    return(
        <section className="stack">
            <h1>Harvest Plan (next 7 days)</h1>
            <p><button onClick={generate} disabled={gen.loading}>Generate AI plan</button></p>
            <Alert>{gen.error || error }</Alert>
            {data?.plans.map((p)=>(
                <div key={p.date} className="box stack" >
                    <div className="bar">
                        <h3>{fmtDay(p.date)}</h3>
                        <CapacityBar planned={p.entries.reduce((s,e)=> s+e.tonnes, 0)} capacity={data.capacityTonnes} ></CapacityBar>
                    </div>
                    <table>
                        <tbody>
                            {p.entries.map((e)=>(
                                <tr key={e.verification._id}>
                                    <td><b>{e.farmer.name}</b><div className="muted">{e.farmer.phone}</div></td>
                                    <td className="num">{fmtT(e.tonnes)}{e.part && <div className="muted">{e.part}</div> }</td>
                                    <td><Badge s={e.size} /></td>
                                    <td className="muted">{e.reason}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {!p.entries.length && <p className="muted">No farms planned</p> }
                </div>
            ))}

        </section>
    )
}



export function MillWeighbridge(){
    const [params] = useSearchParams();
    const [parchi, setParchi] = useState(params.get('parchi') || '');
    const [found, setFound] = useState(null);
    const [weight, setWeight] = useState('');
    const [saved, setSaved] = useState(null)
    const {loading, error, run} = useAsync();
    const find = (p)=> run(async ()=>{
        setSaved(null);
        setFound(await api.mill.findParchi(p));
    });
    useEffect(()=>{
        if(parchi) find(parchi);
    },[])

    const v = found?.verification;
    const rate = found?.ratePerQuintal;
    const amount = weight > 0 ? Math.round(weight *10 *rate *100) /100 : null
    const submit = (e)=>{
        e.preventDefault();
        run(async ()=>{
            setSaved((await api.mill.recordWeight(v._id, weight)).delivery);
            setFound(null);
            setWeight('');
            setParchi('');
        })
    }

    return(
        <section className="stack">
            <h1>Weighbridge</h1>
            {saved &&(
                <div className="box ok">
                    <h2>Harvest completed</h2>
                    <Kv rows={[['Receipt no.', saved.receiptNo], ['Parchi no.', saved.parchiNo], ['Net weight', `${saved.weightTonnes} t`], ['Rate', `${fmtRs(saved.ratePerQuintal)} per quintal`], ['Amount', <b className="amount">{fmtRs(saved.amount)}</b>]]} />
                    <p className="muted">The farmer got an SMS and see payment in their app </p>
                </div>
            )}
            <form className="box" onSubmit={(e)=> {e.preventDefault(); find(parchi)}} >
                <Field label="Parchi number" value={parchi} onChange={e=>setParchi(e.target.value.replace(/\D/g, '').slice(0,8))} placeholder="8 digits" required />
                <button className="sec" disabled={parchi.length !==8 } >Find</button>
            </form>
                <Alert>{error}</Alert>
                {v && (
                    <form className="box" onSubmit={submit}>
                        <h2>{v.farmer.name} <Badge s={v.status} /> </h2>
                        <Kv rows={[['Farm', `${v.farm.label} · ${v.acres} acres · ${v.variety}`], ['Estimated', fmtT(v.estimatedYieldTonnes)], ['Rate', `${fmtRs(rate)} per quintal`]]} />
                        {v.status === 'verified' ?(
                            <>
                            <Field label="Total net cane weight(tinnes)" type="number" min="0.001" step="0.001" value={weight} onChange={e=> setWeight(e.target.value)} required  />
                            {amount !=null &&  <p className="amount">{weight} tx10x {fmtRs(rate)} ={fmtRs(amount)} </p> }
                            <button disabled={loading || amount == null}>Ok, complete harvest</button>
                            </>
                        ) :(
                            <Alert type="warn">This farm cannot be weighed (status: {v.status})</Alert>
                        )}
                    </form>       
                )}
        </section>
    );
}