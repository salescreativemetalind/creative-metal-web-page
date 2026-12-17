import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const out = fs.mkdtempSync(path.join(os.tmpdir(), 'phase11-'));
console.log('Phase 11 evidence:', out);
const env = {...process.env, OUT:out};
for (const key of ['CSS','LAYOUT_ONLY','P11_SMOKE']) delete env[key];
if (process.argv.includes('--smoke')) env.P11_SMOKE='1';
for (const script of ['responsive-browser','products-chart-browser']) {
  const result = spawnSync(process.execPath,[`scripts/${script}.mjs`],{env,encoding:'utf8',timeout:600000});
  const log = [result.stdout,result.stderr,result.error?.message].filter(Boolean).join('\n');
  fs.writeFileSync(path.join(out,script+'.log'),log);
  console.log(log);
  if (result.status!==0) process.exitCode=1;
}
