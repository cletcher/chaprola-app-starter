import { useCallback, useEffect, useState } from 'react';
import type { ChaprolaAuth, ChaprolaUser, LoginInput } from '../lib/chaprolaAuthGlobal';

interface Hook {
    user: ChaprolaUser | null;
    isAuthenticated: boolean;
    loading: boolean;
    login: (creds: LoginInput) => Promise<void>;
    logout: () => Promise<void>;
    // Optional guest-login helper: pass {email, password} of the shared guest
    // account. Guest credentials are public by design (checked into your app's
    // code); the guest account should own only shareable sample data.
    guestLogin: (creds: LoginInput) => Promise<void>;
}

function getAuth(): ChaprolaAuth | null {
    if (typeof window === 'undefined') return null;
    return (window as unknown as { chaprolaAuth?: ChaprolaAuth }).chaprolaAuth || null;
}

export function useChaprolaAuth(): Hook {
    const [user, setUser] = useState<ChaprolaUser | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const a = getAuth();
        if (!a) {
            setLoading(false);
            return;
        }
        // Initial state.
        if (a.isAuthenticated()) {
            setUser(a.getUser());
        }
        setLoading(false);
        // Subscribe to future changes.
        const unsubscribe = a.onAuthChange((u) => setUser(u));
        return unsubscribe;
    }, []);

    const login = useCallback(async (creds: LoginInput) => {
        const a = getAuth();
        if (!a) throw new Error('chaprolaAuth not loaded');
        await a.login(creds);
        setUser(a.getUser());
    }, []);

    const guestLogin = login; // same path; caller supplies guest credentials

    const logout = useCallback(async () => {
        const a = getAuth();
        if (!a) return;
        await a.logout();
        setUser(null);
    }, []);

    return {
        user,
        isAuthenticated: user !== null,
        loading,
        login,
        logout,
        guestLogin
    };
}
