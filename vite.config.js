import { defineConfig } from 'vite';

const configuredBase = process.env.NEXT_PUBLIC_BASE_PATH || '/';
const base = configuredBase.endsWith('/') ? configuredBase : configuredBase + '/';

export default defineConfig({ base });
