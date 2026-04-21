import { AuthGate } from './components/AuthGate';
import { useChaprolaAuth } from './hooks/useChaprolaAuth';

export function App() {
    return (
        <AuthGate>
            <Home />
        </AuthGate>
    );
}

function Home() {
    const { user, logout } = useChaprolaAuth();
    const name = user?.display_name || user?.email || 'there';

    return (
        <main style={{ maxWidth: 640, margin: '3rem auto', padding: '0 1rem', fontFamily: 'system-ui, sans-serif' }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h1>Hello, {name}</h1>
                <button onClick={() => { logout(); }}>Log out</button>
            </header>
            <p style={{ color: '#666' }}>
                You're signed in with a <code>chp_user_</code> token. Every call you make via{' '}
                <code>chaprolaApi</code> will be auto-scoped to your own records by R4.
            </p>
            <p style={{ color: '#666' }}>
                Edit <code>src/App.tsx</code> to build your app. Fetch data with{' '}
                <code>chaprolaApi.query</code> / <code>chaprolaApi.insertRecord</code>.
            </p>
        </main>
    );
}
