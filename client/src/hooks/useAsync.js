import { useCallback, useState } from "react";

export function useAsync() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const run = useCallback(async (fn) => {
    setLoading(true);
    setError('');
    try{
        return await fn();
    }    catch (err) {
        setError(err.message || 'something went wrong');
        return undefined;
    }
    finally
    { setLoading(false);
    }}, []);

    return {loading, error, setError, run };
}