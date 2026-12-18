import {Fragment, useState} from 'react'
import { Link } from 'react-router-dom'
import {api} from './api'
import {Alert, Badge, Field, Kv, fmtDate, fmtT, useAsync, useLoad} from './ui';


export function MillDashboard(){
    const {data} = useLoad(()=> api.mill.dashboard(), [], 30000 );
    if(!data) return null;
    const {mill, counts:c, upcoming} = data;
    return (
        <section className='stack'>
            <h1>{mill.name}</h1>
            <Link to='/mill/requests'>{(c.requested || 0) + (c.assigned || 0)} open verification requests</Link>
            <div className='box'>
                <h2>Upcoming Harvests</h2>
                <table>
                    <thead><tr><th>Harvest</th><th>Farmer</th><th>Parchi</th><th className='num'>Est.</th></tr></thead>
                    <tbody>
                        {upcoming.map((v)=>(
                            <tr key={v._id}>
                                <td>{fmtDate(v.plannedDate || v.harvestWindow.start)}{v.plannedDate && <div className='muted'>planned</div> }</td>
                                <td><b>{v.farmer.name}</b><div className='muted'>{v.farmer.phone}</div></td>
                                <td>{v.parchiNo}</td>
                                <td className='num'>{fmtT(v.estimatedYieldTonnes)}</td>
                                <td><Link className="btn sec sm" to={`/mill/weighbridge?parchi=${v.parchiNo}`} >Weigh</Link></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}

const TABS = [['requested,assigned', 'Open requests'], ['verified', 'Verified'], ['harvested', 'Harvested']];

function Assign({v, agents, onDone}){
    const [agentId, setAgentId] = useState('');
    const {error, run} = useAsync();
    return(
        <div className='stack'>
            {v.agent && <b>{v.agent.name}</b>}
            <div className='bar'>
                <select value={agentId} onChange={(e)=> setAgentId(e.target.value) } >
                    <option value="">{v.agent? 'Move to..' : 'Choose agent'}</option>
                    {agents.map((a)=> <option key={a._id} value={a._id}>{a.name} ({a.openAssignments} open)</option> )}
                </select>
                <button className='sm' disabled={!agentId} onClick={()=>run(async ()=>{await api.mill.assign(v._id, agentId); onDone();})} >
                    {v.agent? 'Reassign' : 'Assign' }
                </button>
            </div>
            <Alert>{error}</Alert>
        </div>
    )
}

export function MillRequests(){
    const [tab, setTab] = useState(TABS[0][0]);
    const [open, setOpen] = useState(null);
    const list = useLoad(()=> api.mill.verifications(tab), [tab], 20000);
    const agents = useLoad(()=> api.mill.agents(), [], 20000);
    const reload = ()=>{
        list.reload();
        agents.reload();
    };

    return(
        <section className='stack'>
            <h1>Verification requests</h1>
            <p className='muted'>New requests go automatically to the agent with the fewest open visits. You can move any visit to another agent.</p>
            <div className='tabs'>
                {TABS.map(([key, label])=> <button key={key} aria-pressed={tab ===key } onClick={()=>setTab(key)} >{label}</button> )}
            </div>
            <div className='box'>
                <table>
                    <thead><tr><th>Farmer</th><th>Farm</th><th>Status</th><th>{tab === TABS[0][0] ? 'Agent' : 'Harvest Window' }</th><th /></tr></thead>
                    <tbody>
                        {list.data?.verifications.map((v)=>{
                            <Fragment key={v._id}>
                                <tr>
                                    <td> <b>{v.farmer.name}</b> <div className='muted'>{v.farmer.phone}</div></td>
                                    <td>{v.farm.label} | {v.declaredAcres} acres</td>
                                    <td><Badge s={v.status} /> </td>
                                    <td>
                                        {v.parchiNo
                                            ? <>{fmtDate(v.harvestWindow.start)} to {fmtDate(v.harvestWindow.end)} <div className='muted'>Parchi {v.parchiNo}</div></>
                                            : <Assign v={v} agents={agents.data?.agents || []} onDone={reload} />
                                        }
                                    </td>
                                    <td>{v.parchiNo && <button className='sec sm' onClick={()=> setOpen(open === v._id ? null : v._id)} >Details</button> }</td>
                                </tr>
                                {open === v._id &&(
                                    <tr>
                                        <td colSpan={5} className='bar'> 
                                            {v.photoUrl && <img src={v.photoUrl} alt="Farmer in field" className='photo' /> }
                                            <Kv rows={[['Verified by', v.agent?.name ], ['Variety', v.variety], ['Area', `${v.acres} acres`], ['Planted', fmtDate(v.plantingDate)], ['Estimate', fmtT(v.estimatedYieldTonnes)], ['GPS (dummy)', v.agentGps && `${v.agentGps.lat}, ${v.agentGps.lng}`]]} />
                                        </td>
                                    </tr>
                                )}
                            </Fragment >
                        })}
                    </tbody>
                </table>
                {list.data?.verifications.length === 0 && <p className='muted'> Nothing here.</p> }
            </div>
        </section>
    )
}

export function MillAgents(){
    const {data, reload} = useLoad(()=>api.mill.agents());
    const [f, setF] = useState({name: '', phone: ''});
    const [note, setNote] = useState('');
    const {error, run} = useAsync();
    const set = (k)=> (e)=> setF({...f, [k]: e.target.value});
    const submit = (e) =>{
        e.preventDefault();
        run(async()=>{
            const r = await api.mill.createAgent(f);
            setNote(`${f.name} added. ${r.waitingAssigned} waiting requests assigned `)
            setF({name: '', phone:''})
            reload();
        });
    }
    const remove = (a)=> run(async()=>{
        const r = await api.mill.deleteAgent(a._id);
        setNote(`${a.name} removed ${r.requestsReturnedToQueue} open visits went back to queue`)
        reload();
    });
    return(
        <section className='stack'>
            <h1>Field agents</h1>
            <div className='grid2'>
                <form className='box' onSubmit={submit}>
                    <h2>Add an agent</h2>
                    <Field label="Full name" value={f.name} onChange={set('name')} required />
                    <Field label="Phone" type="tel" value={f.phone} onChange={set('phone')} />
                    <button>Create Agent</button>
                </form>
                <div className='box'>
                    <Alert>{error}</Alert>
                    <Alert type="ok">{note}</Alert>
                    <table>
                        <thead><tr><th>Agent</th><th className='num'>Open</th><th /></tr></thead>
                        <tbody>
                            {data?.agents.map((a)=>(
                                <tr key={a._id}>
                                    <td><b>{a.name}</b><div className='muted'>{a.phone}</div></td>
                                    <td className='num'>{a.openAssignments}</td>
                                    <td className='num'>{a.completed}</td>
                                    <td className='num'><button className='danger sm' onClick={()=>remove(a)} >Delete</button></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    )
}