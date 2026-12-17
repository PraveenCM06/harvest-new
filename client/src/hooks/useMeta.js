import { useEffect, useState } from "react";
import { api } from '../api/client';

let cache = null;
let pending= null;

export function useMeta(){
    const [meta, setMeta] = useState(cache);
    useEffect(() => {
        if (cache) return;
        pending =pending || api.meta().then((m) => (cache = m));
        pending.then(setMeta).catch(() => {}); }, []);
        return meta;
}