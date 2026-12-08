import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

/** True when the owner has added public/resume.pdf. Gates the Resume button. */
export const hasResume = existsSync(resolve(process.cwd(), 'public/resume.pdf'));
