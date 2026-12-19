import { readFile, readdir, writeFile } from 'node:fs/promises';
import { parse } from 'yaml';

const root = new URL('../', import.meta.url);
const [gamesYaml, promptMarkdown, screenshots] = await Promise.all([
  readFile(new URL('games.yaml', root), 'utf8'),
  readFile(new URL('02-GPT-6.3-Astra-提示词.md', root), 'utf8'),
  readdir(new URL('assets/screenshots/', root)),
]);

const images = new Set(screenshots);
const games = parse(gamesYaml).map(({ id, title, url, tags, status, collection, added, note, author, source }) => ({
  id, title, url, tags, status, collection, added, note, author, source,
  image: images.has(id + '.jpg') ? 'assets/screenshots/' + id + '.jpg' : null,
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
