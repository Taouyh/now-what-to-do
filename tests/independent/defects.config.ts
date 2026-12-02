import base from './config';
import {defineConfig} from '@playwright/test';
export default defineConfig({...base,testMatch:'defects.spec.ts',timeout:30000,
 outputDir:'../../test-artifacts/independent/defect-results',
 reporter:[['list'],['json',{outputFile:'../../test-artifacts/independent/defect-results.json'}]],
});
