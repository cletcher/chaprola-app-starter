// Typescript typings for the CDN chaprola-auth.js global.
// Kept here so the app's React code can treat window.chaprolaAuth as typed
// without pulling in a real @chaprola/auth package.

export interface ChaprolaUser {
    sub: string;
    email: string;
    email_verified?: boolean;
    display_name?: string;
    created_at?: string;
    last_login?: string;
}

export interface LoginInput {
    email: string;
    password: string;
}

export interface SignupInput extends LoginInput {
    display_name?: string;
}

export interface ChaprolaAuth {
    login(input: LoginInput): Promise<ChaprolaUser>;
    signup(input: SignupInput): Promise<{ sub: string; email: string; verification_required: boolean }>;
    logout(): Promise<void>;
    me(): Promise<ChaprolaUser>;
    isAuthenticated(): boolean;
    getUser(): ChaprolaUser | null;
    getAccessToken(): Promise<string | null>;
    onAuthChange(cb: (user: ChaprolaUser | null) => void): () => void;
    fetch(url: string, init?: RequestInit): Promise<Response>;
    loginWithGoogle(opts?: { return_to?: string }): void;
    completeGoogleLogin(urlSearch?: string): Promise<ChaprolaUser>;
}
