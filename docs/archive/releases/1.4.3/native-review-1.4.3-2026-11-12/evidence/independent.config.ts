import {resolve} from 'node:path';
import {defineConfig} from '@playwright/test';
const root = resolve(__dirname, '../../../../../..');
export default defineConfig({testDir:'.',testMatch:'independent.spec.ts',timeout:30000,workers:3,reporter:[['list']],outputDir:resolve(root, 'test-artifacts/native-143/independent-results'),use:{baseURL:'http://127.0.0.1:18767',channel:'msedge',screenshot:'only-on-failure',trace:'retain-on-failure'},webServer:{command:'node scripts/serve-web.cjs',cwd:root,port:18767,env:{PORT:'18767'},reuseExistingServer:false}});
