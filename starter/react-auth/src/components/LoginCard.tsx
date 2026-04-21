import { FormEvent, useState } from 'react';
import { useChaprolaAuth } from '../hooks/useChaprolaAuth';

// Minimal sign-in card: email + password + "create account" link.
// If your app has a guest identity, pass credentials via `guestLogin`
// (see useChaprolaAuth) and add a "Continue as guest" button here.
export function LoginCard() {
    const { login } = useChaprolaAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [msg, setMsg] = useState<string | null>(null);
    const [busy, setBusy] = useState(false);

    async function onSubmit(e: FormEvent) {
        e.preventDefault();
        setBusy(true);
        setMsg('Signing in…');
        try {
            await login({ email, password });
            // AuthGate re-renders from the hook state.
        } catch (err) {
            const m = err instanceof Error ? err.message : 'Login failed';
            setMsg(m);
        } finally {
            setBusy(false);
        }
    }

    const returnTo = typeof window !== 'undefined' ? window.location.href : '';

    return (
        <main style={{ maxWidth: 400, margin: '4rem auto', padding: '2rem', border: '1px solid #ddd', borderRadius: 8, fontFamily: 'system-ui, sans-serif' }}>
            <h2>Sign in</h2>
            <form onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label>
                    Email
                    <input
                        type="email"
                        autoComplete="username"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        style={{ width: '100%', padding: '0.5rem', marginTop: '0.25rem', boxSizing: 'border-box' }}
                    />
                </label>
                <label>
                    Password
                    <input
                        type="password"
                        autoComplete="current-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        style={{ width: '100%', padding: '0.5rem', marginTop: '0.25rem', boxSizing: 'border-box' }}
                    />
                </label>
                <button type="submit" disabled={busy} style={{ marginTop: '0.5rem', padding: '0.5rem' }}>
                    Sign in
                </button>
            </form>
            {msg && <p style={{ color: '#a33', fontSize: '0.9rem', marginTop: '0.5rem' }}>{msg}</p>}
            <p style={{ fontSize: '0.9rem', color: '#666', marginTop: '1.5rem' }}>
                No account?{' '}
                <a href={`https://chaprola.org/signup/?return_to=${encodeURIComponent(returnTo)}`}>Create one</a>
                .
            </p>
        </main>
    );
}
