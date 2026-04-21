import { ReactNode } from 'react';
import { useChaprolaAuth } from '../hooks/useChaprolaAuth';
import { LoginCard } from './LoginCard';

// Renders LoginCard for unauthenticated users; renders children once the
// user is signed in. The hook handles the loading flicker while chaprolaAuth
// checks localStorage.
export function AuthGate({ children }: { children: ReactNode }) {
    const { loading, isAuthenticated } = useChaprolaAuth();

    if (loading) {
        return <div style={{ padding: '3rem', textAlign: 'center', color: '#888' }}>Loading…</div>;
    }

    if (!isAuthenticated) {
        return <LoginCard />;
    }

    return <>{children}</>;
}
