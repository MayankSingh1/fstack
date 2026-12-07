#!/usr/bin/env node
// Bump the fstack version everywhere it is stored, in one step.
//
//   npm run bump -- patch     1.4.0 -> 1.4.1  (fixes, wording)
//   npm run bump -- minor     1.4.0 -> 1.5.0  (new skills or guidance)
//   npm run bump -- major     1.4.0 -> 2.0.0  (removed/renamed skills, new install command)
//   npm run bump -- 1.6.2     set an exact version
//
// Merging the bump to main releases it: the Release workflow tags vX.Y.Z,
// creates the GitHub release and publishes to npm.

const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const arg = process.argv[2];
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const write = (f, s) => fs.writeFileSync(path.join(root, f), s);

const pkg = JSON.parse(read('package.json'));
const current = pkg.version;
const m = /^(\d+)\.(\d+)\.(\d+)$/.exec(current);
if (!m) {
  console.error(`package.json version "${current}" is not X.Y.Z`);
  process.exit(1);
}
let [maj, min, pat] = m.slice(1).map(Number);

let next;
if (arg === 'major') next = `${maj + 1}.0.0`;
else if (arg === 'minor') next = `${maj}.${min + 1}.0`;
else if (arg === 'patch') next = `${maj}.${min}.${pat + 1}`;
else if (/^\d+\.\d+\.\d+$/.test(arg || '')) next = arg;
else {
  console.error('Usage: npm run bump -- <patch|minor|major|X.Y.Z>');
  process.exit(1);
}

// JSON files: replace only the top-level "version" value, keeping formatting.
for (const f of ['package.json', 'skill.json']) {
  const text = read(f);
  const updated = text.replace(/("version"\s*:\s*")[^"]+(")/, `$1${next}$2`);
  if (updated === text) {
    console.error(`No "version" field found in ${f}`);
    process.exit(1);
  }
  write(f, updated);
}

// Example version in the bug report template.
const bug = '.github/ISSUE_TEMPLATE/bug.yml';
if (fs.existsSync(path.join(root, bug))) {
  write(bug, read(bug).replace(/fstack \d+\.\d+\.\d+/, `fstack ${next}`));
}

console.log(`fstack ${current} -> ${next}`);
console.log('Updated package.json, skill.json and the bug report template.');
console.log(`Merge to main to release v${next} to GitHub and npm.`);
