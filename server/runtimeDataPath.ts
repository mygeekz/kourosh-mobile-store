import { statSync } from 'node:fs';
import { isAbsolute, join } from 'node:path';

const dataDir = process.env.KOUROSH_DATA_DIR?.trim();

if (dataDir && (!isAbsolute(dataDir) || !statSync(dataDir, { throwIfNoEntry: false })?.isDirectory())) {
  throw new Error('KOUROSH_DATA_DIR must be an existing absolute directory.');
}

export const resolveRuntimeDataPath = (name: string, defaultPath: string): string =>
  dataDir ? join(dataDir, name) : defaultPath;
