import { readFile, writeFile } from 'node:fs/promises';

const patches = [
  {
    file: 'engine/src/search/pool.ts',
    from: 'return Math.max(1, Math.min(16, n));',
    to: 'return Math.max(1, Math.min(32, n));',
  },
  {
    file: 'engine/src/main.ts',
    from: '        : Math.min(16, Math.round(requested));',
    to: '        : Math.min(32, Math.round(requested));',
  },
  {
    file: 'engine/src/index.html',
    from: 'id="threads" type="number" min="0" max="16"',
    to: 'id="threads" type="number" min="0" max="32"',
  },
];

for (const patch of patches) {
  const source = await readFile(patch.file, 'utf8');
  const occurrences = source.split(patch.from).length - 1;
  if (occurrences !== 1) {
    throw new Error(`Expected exactly one occurrence in ${patch.file}, found ${occurrences}. Refusing an unsafe patch.`);
  }
  await writeFile(patch.file, source.replace(patch.from, patch.to));
  console.log(`Applied performance patch: ${patch.file}`);
}
