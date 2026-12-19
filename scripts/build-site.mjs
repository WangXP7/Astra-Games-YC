import { access, readFile, readdir, writeFile } from 'node:fs/promises';
import { parse } from 'yaml';

const root = new URL('../', import.meta.url);
const [gamesYaml, promptMarkdown, screenshots, sourcesJson, linkAuditJson] = await Promise.all([
  readFile(new URL('games.yaml', root), 'utf8'),
  readFile(new URL('02-GPT-6.3-Astra-提示词.md', root), 'utf8'),
  readdir(new URL('assets/screenshots/', root)),
  readFile(new URL('gallery/source-games.json', root), 'utf8'),
  readFile(new URL('gallery/link-audit.json', root), 'utf8'),
]);

const images = new Set(screenshots);
const sources = JSON.parse(sourcesJson);
const audits = JSON.parse(linkAuditJson);
const auditedKinds = new Set(['reachable', 'introduction', 'login', 'unavailable', 'unverified', 'blocked', 'collection', 'tool', 'download', 'store', 'source']);
const catalog = parse(gamesYaml);
const ids = new Set(catalog.map(({ id }) => id));
for (const [id, audit] of Object.entries(audits)) {
  if (!ids.has(id) || !auditedKinds.has(audit.kind) || (audit.kind !== 'reachable' && !audit.reason)) {
    throw new Error('Invalid link audit record: ' + id);
  }
  if (audit.url && !['https:', 'http:'].includes(new URL(audit.url).protocol)) {
    throw new Error('Invalid audited URL: ' + id);
  }
}
for (const { playPath, cover } of Object.values(sources)) {
  if (cover && !images.has(cover)) throw new Error('Missing game cover: ' + cover);
  if (!playPath) continue;
  if (!/^play\/[\w/-]+\.html$/.test(playPath)) throw new Error('Invalid game path: ' + playPath);
  await access(new URL(playPath, root));
}
const games = catalog.map(({ id, title, url, tags, status, collection, added, note, author, source }) => ({
  id, title, url: audits[id]?.url || url, tags, status: audits[id]?.status || status, collection, added, note, author, source,
  image: sources[id]?.cover ? 'assets/screenshots/' + sources[id].cover :
    images.has(id + '.jpg') ? 'assets/screenshots/' + id + '.jpg' : null,
  playPath: sources[id]?.playPath,
  sourceRepo: sources[id]?.sourceRepo,
  revision: sources[id]?.revision,
  linkKind: audits[id]?.kind === 'reachable' ? undefined : audits[id]?.kind,
  linkReason: audits[id]?.reason,
}));
const prompts = [];
for (const block of promptMarkdown.matchAll(/^\x60{3}yaml\s*\r?\n([\s\S]*?)^\x60{3}\s*$/gm)) {
  const entries = parse(block[1]);
  if (!Array.isArray(entries)) continue;
  for (const { id, title, author, kind, language, prompt_completeness, prompt_text, game_url, source, url } of entries) {
    if (!id || !title || typeof prompt_text !== 'string') continue;
    prompts.push({ id, title, author, kind, language, completeness: prompt_completeness, text: prompt_text, gameUrl: game_url, source: source || url });
  }
}

for (const [filename, entries] of [['games.json', games], ['prompts.json', prompts]]) {
  if (!entries.length || new Set(entries.map(({ id }) => id)).size !== entries.length) {
    throw new Error(filename + ' is empty or has duplicate IDs');
  }
  await writeFile(new URL('gallery/' + filename, root), JSON.stringify(entries) + '\n');
}
await writeFile(new URL('gallery/stats.json', root), JSON.stringify({ prompts: prompts.length }) + '\n');
console.log(games.length + ' game entries, ' + prompts.length + ' prompt entries');
