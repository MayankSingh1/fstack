#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const os = require('os');

const PACKAGE_ROOT = path.resolve(__dirname, '..');
const VERSION = require(path.join(PACKAGE_ROOT, 'package.json')).version;
const SKILLS_SOURCE = path.join(PACKAGE_ROOT, 'skills');
const MARKER = '.fstack-install.json';
const NPX = 'npx fstack-skills';

const PLATFORMS = {
  cursor: {
    name: 'Cursor',
    local: '.cursor/skills/fstack',
    global: path.join(os.homedir(), '.cursor', 'skills', 'fstack'),
    description: 'Cursor IDE'
  },
  'claude-code': {
    name: 'Claude Code',
    local: '.claude/commands/fstack',
    global: path.join(os.homedir(), '.claude', 'commands', 'fstack'),
    description: 'Anthropic Claude Code'
  },
  codex: {
    name: 'Codex',
    local: '.codex/skills/fstack',
    global: path.join(os.homedir(), '.codex', 'skills', 'fstack'),
    description: 'OpenAI Codex'
  },
  antigravity: {
    name: 'Antigravity IDE',
    local: '.antigravity/skills/fstack',
    global: path.join(os.homedir(), '.antigravity', 'skills', 'fstack'),
    description: 'Antigravity IDE'
  },
  opencode: {
    name: 'Open Code',
    local: '.opencode/skills/fstack',
    global: path.join(os.homedir(), '.opencode', 'skills', 'fstack'),
    description: 'Open Code'
  },
  windsurf: {
    name: 'Windsurf',
    local: '.windsurf/skills/fstack',
    global: path.join(os.homedir(), '.windsurf', 'skills', 'fstack'),
    description: 'Codeium Windsurf'
  },
  copilot: {
    name: 'GitHub Copilot',
    local: '.github/copilot/skills/fstack',
    global: path.join(os.homedir(), '.config', 'github-copilot', 'skills', 'fstack'),
    description: 'GitHub Copilot'
  }
};

class UserError extends Error {}

function isPlatform(name) {
  return typeof name === 'string' && Object.prototype.hasOwnProperty.call(PLATFORMS, name);
}

function platformTarget(config, scope) {
  return scope === 'global'
    ? { dest: config.global, base: os.homedir() }
    : { dest: path.resolve(config.local), base: process.cwd() };
}

function isKnownInstallPath(dest) {
  return Object.values(PLATFORMS).some(
    (c) => dest === c.global || dest === path.resolve(c.local)
  );
}

function lstatOrNull(p) {
  try {
    return fs.lstatSync(p);
  } catch (err) {
    if (err.code === 'ENOENT') return null;
    throw err;
  }
}

// Refuse to write through a symlink between `base` and `dest` (e.g. a cloned
// repo that ships `.cursor/skills` as a link to somewhere else on disk).
function assertNoSymlinks(dest, base) {
  const rel = path.relative(base, dest);
  const parts = rel && !rel.startsWith('..') && !path.isAbsolute(rel) ? rel.split(path.sep) : [];
  let current = base;
  const checks = parts.length ? parts.map((p) => (current = path.join(current, p))) : [dest];
  for (const p of checks) {
    const st = lstatOrNull(p);
    if (st && st.isSymbolicLink()) {
      throw new UserError(`Refusing to write through a symbolic link: ${p}`);
    }
  }
}

function looksLikeFstack(dir) {
  return (
    fs.existsSync(path.join(dir, MARKER)) ||
    fs.existsSync(path.join(dir, 'flash-mode', 'SKILL.md'))
  );
}

// Decide whether an existing folder may be replaced. Only folders fstack
// created (marker file or known install path holding fstack skills), or empty
// folders, are removed. Anything else needs --force.
function prepareTarget(dest, base, force) {
  assertNoSymlinks(dest, base);
  const st = lstatOrNull(dest);
  if (!st) return;
  if (!st.isDirectory()) {
    throw new UserError(`${dest} exists and is not a folder. Choose another --path.`);
  }
  const empty = fs.readdirSync(dest).length === 0;
  const ours = fs.existsSync(path.join(dest, MARKER)) ||
    (isKnownInstallPath(dest) && looksLikeFstack(dest));
  if (!empty && !ours && !force) {
    throw new UserError(
      `${dest} is not empty and was not created by fstack, so it was left untouched.\n` +
      '  Choose an empty or new folder (for example --path ./skills/fstack),\n' +
      '  or add --force if you really want to replace this folder.'
    );
  }
  fs.rmSync(dest, { recursive: true, force: true });
}

function copyRecursive(src, dest) {
  let copied = 0;
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      copied += copyRecursive(path.join(src, entry), path.join(dest, entry));
    }
  } else {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(src, dest);
    if (path.basename(src) === 'SKILL.md') copied++;
  }
  return copied;
}

function countSkills(dir = SKILLS_SOURCE) {
  let count = 0;
  if (!fs.existsSync(dir)) return 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) count += countSkills(path.join(dir, entry.name));
    else if (entry.name === 'SKILL.md') count++;
  }
  return count;
}

function installTo(dest, base, force) {
  if (!fs.existsSync(SKILLS_SOURCE)) {
    throw new UserError(`Skills folder not found in the package: ${SKILLS_SOURCE}`);
  }
  prepareTarget(dest, base, force);
  const copied = copyRecursive(SKILLS_SOURCE, dest);
  fs.writeFileSync(
    path.join(dest, MARKER),
    JSON.stringify({ name: 'fstack-skills', version: VERSION, installedAt: new Date().toISOString() }, null, 2) + '\n'
  );
  return copied;
}

function install(platform, scope, targetPath, force) {
  if (targetPath) {
    const dest = path.resolve(targetPath);
    console.log(`\n📦 Installing fstack skills to: ${dest}\n`);
    const copied = installTo(dest, dest, force);
    done(copied);
    return;
  }

  if (platform === 'all') {
    console.log('\n📦 Installing fstack to all detected platforms...\n');
    let installed = 0;
    for (const config of Object.values(PLATFORMS)) {
      const detected = fs.existsSync(path.dirname(config.global)) ||
        fs.existsSync(path.dirname(path.resolve(config.local)));
      if (!detected) continue;
      const { dest, base } = platformTarget(config, scope);
      try {
        const copied = installTo(dest, base, force);
        console.log(`  ✓ ${config.name}: ${dest} (${copied} skills)`);
        installed++;
      } catch (err) {
        if (!(err instanceof UserError)) throw err;
        console.log(`  ✗ ${config.name}: ${err.message}`);
      }
    }
    if (installed === 0) {
      console.log('  No supported platforms detected. Use --platform to specify one.');
    }
    console.log(`\n✨ Installed to ${installed} platform(s)\n`);
    return;
  }

  const config = requirePlatform(platform);
  const { dest, base } = platformTarget(config, scope);
  console.log(`\n📦 Installing fstack skills to: ${dest}\n`);
  done(installTo(dest, base, force));
}

function done(copied) {
  console.log(`  ✓ Copied ${copied} skills`);
  console.log(`\n✨ fstack v${VERSION} installed successfully!\n`);
  console.log('Start with: /flash-mode <your task>\n');
}

function requirePlatform(platform) {
  if (!isPlatform(platform)) {
    throw new UserError(
      `Unknown platform: ${platform}\n  Supported platforms: ${Object.keys(PLATFORMS).join(', ')}, all`
    );
  }
  return PLATFORMS[platform];
}

function removeInstall(dest, base) {
  assertNoSymlinks(dest, base);
  if (!fs.existsSync(dest)) return 'missing';
  if (!looksLikeFstack(dest)) {
    console.log(`  ! Left ${dest} in place: it doesn't look like an fstack install.`);
    return 'skipped';
  }
  fs.rmSync(dest, { recursive: true, force: true });
  return 'removed';
}

function uninstall(platform, scope, platformGiven) {
  if (!platformGiven) {
    throw new UserError(
      `Tell fstack which install to remove, for example:\n  ${NPX} uninstall --platform cursor\n  ${NPX} uninstall --platform all`
    );
  }

  if (platform === 'all') {
    console.log('\n🗑️  Uninstalling fstack from all platforms...\n');
    let removed = 0;
    for (const config of Object.values(PLATFORMS)) {
      for (const s of ['global', 'local']) {
        const { dest, base } = platformTarget(config, s);
        if (removeInstall(dest, base) === 'removed') {
          console.log(`  ✓ Removed: ${dest}`);
          removed++;
        }
      }
    }
    console.log(`\n✨ Removed ${removed} installation(s)\n`);
    return;
  }

  const config = requirePlatform(platform);
  const { dest, base } = platformTarget(config, scope);
  const result = removeInstall(dest, base);
  if (result === 'removed') console.log(`\n✓ Removed fstack from: ${dest}\n`);
  else if (result === 'missing') console.log(`\nfstack not found at: ${dest}\n`);
}

function list() {
  console.log('\n📋 Supported Platforms:\n');
  for (const [key, config] of Object.entries(PLATFORMS)) {
    console.log(`  ${key.padEnd(15)} ${config.name} (${config.description})`);
    console.log(`                  Local:  ${config.local}`);
    console.log(`                  Global: ${config.global}\n`);
  }
}

function status() {
  console.log('\n📊 fstack Installation Status:\n');
  let found = false;

  for (const config of Object.values(PLATFORMS)) {
    const globalExists = fs.existsSync(config.global);
    const localExists = fs.existsSync(path.resolve(config.local));

    if (globalExists || localExists) {
      found = true;
      console.log(`  ${config.name}:`);
      if (globalExists) console.log(`    ✓ Global: ${config.global}`);
      if (localExists) console.log(`    ✓ Local:  ${path.resolve(config.local)}`);
      console.log();
    }
  }

  if (!found) {
    console.log('  No installations found.\n');
    console.log(`  Run: ${NPX} init --platform cursor\n`);
  }
}

function info(quiet = false) {
  if (quiet) return;

  const skillCount = countSkills();
  const W = 63;
  const row = (text = '') => `║   ${text.padEnd(W - 3)}║`;
  console.log([
    '',
    `╔${'═'.repeat(W)}╗`,
    row(),
    row(`fstack v${VERSION}`),
    row('Agent skills for designers & frontend developers'),
    row(),
    row(`${skillCount} skills: playbooks, helpers, principles`),
    row(),
    row('Quick Start:'),
    row(`  ${NPX} init --platform cursor`),
    row(`  ${NPX} init --platform claude-code --global`),
    row(),
    row('Then in your IDE:'),
    row('  /flash-mode implement this Figma design'),
    row(),
    row('Docs: https://fstack-skills.vercel.app'),
    row(),
    `╚${'═'.repeat(W)}╝`,
    ''
  ].join('\n'));
}

function showHelp() {
  console.log(`
fstack v${VERSION} - Agent skills for designers & frontend developers

USAGE:
  ${NPX} <command> [options]

COMMANDS:
  init              Install fstack skills to a platform
  uninstall         Remove fstack from a platform (needs --platform)
  list              Show supported platforms
  status            Check installation status
  info              Show package info
  help              Show this help

OPTIONS:
  --platform, -p    Target platform (cursor, claude-code, codex, antigravity, opencode, windsurf, copilot, all)
  --global, -g      Install to user home directory (available to all projects)
  --local, -l       Install to current project directory (default)
  --path            Custom installation path (must be empty, new, or an earlier fstack install)
  --force           Replace a non-empty --path folder that fstack did not create

EXAMPLES:
  ${NPX} init --platform cursor              # Local project install for Cursor
  ${NPX} init --platform cursor --global     # Global install for Cursor
  ${NPX} init --platform claude-code -g      # Global install for Claude Code
  ${NPX} init --platform all                 # Install to all detected platforms
  ${NPX} init --path ./my-skills/fstack      # Custom path
  ${NPX} uninstall --platform cursor         # Remove from Cursor
  ${NPX} status                              # Check what's installed

SUPPORTED PLATFORMS:
  cursor          Cursor IDE
  claude-code     Anthropic Claude Code
  codex           OpenAI Codex
  antigravity     Antigravity IDE
  opencode        Open Code
  windsurf        Codeium Windsurf
  copilot         GitHub Copilot
  all             All detected platforms

After installing, start with:
  /flash-mode <your task>

Documentation: https://fstack-skills.vercel.app
`);
}

function parseArgs(argv) {
  const opts = { command: argv[0], platform: 'cursor', platformGiven: false, scope: 'local', path: null, quiet: false, force: false };
  const valueOf = (i, flag) => {
    const v = argv[i];
    if (v === undefined || v.startsWith('-')) throw new UserError(`${flag} needs a value.`);
    return v;
  };
  for (let i = 1; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--platform' || arg === '-p') {
      opts.platform = valueOf(++i, arg);
      opts.platformGiven = true;
    } else if (arg === '--global' || arg === '-g') {
      opts.scope = 'global';
    } else if (arg === '--local' || arg === '-l') {
      opts.scope = 'local';
    } else if (arg === '--path') {
      opts.path = valueOf(++i, arg);
    } else if (arg === '--quiet' || arg === '-q') {
      opts.quiet = true;
    } else if (arg === '--force') {
      opts.force = true;
    } else {
      throw new UserError(`Unknown option: ${arg}`);
    }
  }
  return opts;
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  switch (opts.command) {
    case 'init':
    case 'install':
      install(opts.platform, opts.scope, opts.path, opts.force);
      break;
    case 'uninstall':
    case 'remove':
      uninstall(opts.platform, opts.scope, opts.platformGiven);
      break;
    case 'list':
    case 'platforms':
      list();
      break;
    case 'status':
      status();
      break;
    case 'info':
    case undefined:
      info(opts.quiet);
      break;
    case 'help':
    case '--help':
    case '-h':
      showHelp();
      break;
    case '--version':
    case '-v':
      console.log(VERSION);
      break;
    default:
      throw new UserError(`Unknown command: ${opts.command}\n  Run "${NPX} help" to see the commands.`);
  }
}

try {
  main();
} catch (err) {
  if (err instanceof UserError) {
    console.error(`\n✗ ${err.message}\n`);
  } else {
    console.error(`\n✗ fstack failed: ${err.message}`);
    if (err.code === 'EACCES' || err.code === 'EPERM') {
      console.error('  Permission denied. Check you can write to that folder.');
    }
    console.error('');
  }
  process.exit(1);
}
