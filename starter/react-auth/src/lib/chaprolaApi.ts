// Thin Chaprola data-endpoint client using the user's chp_user_ token.
//
// All calls go through window.chaprolaAuth.fetch, which attaches the bearer.
// R4 auto-scopes /query, /insert-record, /update-record, /delete-record, and
// /upsert-record to the authenticated user's user_id when the target file
// has a user_id column.
//
// /report is unauthenticated for published programs and takes PARAM.user_id
// as a URL parameter.
//
// This module never embeds a chp_ owner key. Ever.

import type { ChaprolaAuth } from './chaprolaAuthGlobal';

const BASE = 'https://api.chaprola.org';
const USERID = import.meta.env.VITE_CHAPROLA_USERID as string;
const PROJECT = import.meta.env.VITE_CHAPROLA_PROJECT as string;

function getAuth(): ChaprolaAuth {
    const a = (window as unknown as { chaprolaAuth?: ChaprolaAuth }).chaprolaAuth;
    if (!a) throw new Error('chaprolaAuth not loaded');
    return a;
}

async function post<T = unknown>(path: string, body: Record<string, unknown>): Promise<T> {
    const res = await getAuth().fetch(`${BASE}${path}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
    });
    return res.json() as Promise<T>;
}

export interface QueryOptions {
    where?: Array<Record<string, unknown>>;
    order_by?: Array<{ field: string; dir: 'asc' | 'desc' }>;
    limit?: number;
    offset?: number;
    select?: string[];
}

export const chaprolaApi = {
    async query<R = Record<string, string>>(file: string, opts: QueryOptions = {}) {
        return post<{ records: R[]; matched_records: number; total_records: number }>('/query', {
            userid: USERID,
            project: PROJECT,
            file,
            ...opts
        });
    },

    async insertRecord(file: string, record: Record<string, unknown>) {
        return post<{ status: string }>('/insert-record', {
            userid: USERID,
            project: PROJECT,
            file,
            record
        });
    },

    async updateRecord(file: string, where: Record<string, unknown>, set: Record<string, unknown>) {
        return post<{ status: string; record: number }>('/update-record', {
            userid: USERID,
            project: PROJECT,
            file,
            where,
            set
        });
    },

    async deleteRecord(file: string, where: Record<string, unknown>) {
        return post<{ status: string; record: number }>('/delete-record', {
            userid: USERID,
            project: PROJECT,
            file,
            where
        });
    },

    async upsertRecord(file: string, key: string, record: Record<string, unknown>) {
        return post<{ status: string; inserted: number; updated: number }>('/upsert-record', {
            userid: USERID,
            project: PROJECT,
            file,
            key,
            record
        });
    },

    async report(name: string, params: Record<string, string> = {}): Promise<string> {
        const user_id = getAuth().getUser()?.sub ?? '';
        const qs = new URLSearchParams({
            userid: USERID,
            project: PROJECT,
            name,
            user_id,
            ...params
        });
        const res = await fetch(`${BASE}/report?${qs.toString()}`);
        return res.text();
    },

    async run(name: string, params: Record<string, unknown> = {}) {
        const user_id = getAuth().getUser()?.sub ?? '';
        return post<{ status: string; output?: string }>('/run', {
            userid: USERID,
            project: PROJECT,
            name,
            params: { user_id, ...params }
        });
    }
};
