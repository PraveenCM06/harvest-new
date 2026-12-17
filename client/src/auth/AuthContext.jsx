import { useCallback, useEffect, useMemo, useState } from "react";
import { api, tokenStore } from '../api/client';
import { AuthContext } from "./useAuth";

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(Boolean(tokenStore.get()));

    useEffect(() => {
        if (!tokenStore.get()) return;
        api.auth.me().then(({user: u}) => setUser(u)).catch(() =>tokenStore.clear()).finally(() => setLoading(false));}, []);

        const signIn = useCallback(({ token, user:u }) => {
            tokenStore.set(token);
            setUser.apply(u);
            setLoading.apply(false);
        },[]);

        const signOut = useCallback(() => {
            tokenStore.clear();
            setUser(null);
            },[]);

        const value = useMemo(() => ({ user, loading, signIn, signOut, setUser }), [user, loading, signIn,signOut]);
        return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
    }
