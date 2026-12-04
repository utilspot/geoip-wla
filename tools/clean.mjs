import { rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// Resolve against the project root so the script works from any directory.
const root = new URL('../', import.meta.url);

for (const dir of ['build', 'dist', 'node_modules']) {
  rmSync(fileURLToPath(new URL(dir, root)), { recursive: true, force: true });
}
