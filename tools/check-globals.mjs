// Checks the game's classic <script> files, which all share ONE global scope.
// Fails if a script listed in index.html is missing or won't parse, or if two files declare the same top-level name
// (a duplicate let/const/class stops the second file from loading at all; a duplicate function silently replaces the first).
// Usage: node tools/check-globals.mjs
import { readFileSync, existsSync } from 'node:fs';
import { parse } from 'acorn';

const html = readFileSync('index.html', 'utf8');
const files = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m => m[1]);
const seen = new Map(); // name -> {file, kind}
const problems = [];

function names(pattern, out) {
  if (!pattern) return;
  switch (pattern.type) {
    case 'Identifier': out.push(pattern.name); break;
    case 'ObjectPattern': for (const p of pattern.properties) names(p.type === 'RestElement' ? p.argument : p.value, out); break;
    case 'ArrayPattern': for (const e of pattern.elements) names(e, out); break;
    case 'AssignmentPattern': names(pattern.left, out); break;
    case 'RestElement': names(pattern.argument, out); break;
  }
}

for (const file of files) {
  if (!existsSync(file)) { problems.push(`${file}: listed in index.html but missing`); continue; }
  let ast;
  try { ast = parse(readFileSync(file, 'utf8'), { ecmaVersion: 'latest', sourceType: 'script', locations: true }); }
  catch (e) { problems.push(`${file}: does not parse (${e.message})`); continue; }
  for (const node of ast.body) {
    const found = [];
    if (node.type === 'FunctionDeclaration' || node.type === 'ClassDeclaration') found.push([node.id.name, node.type === 'ClassDeclaration' ? 'class' : 'function', node.loc.start.line]);
    if (node.type === 'VariableDeclaration') for (const d of node.declarations) { const n = []; names(d.id, n); for (const x of n) found.push([x, node.kind, d.loc.start.line]); }
    for (const [name, kind, line] of found) {
      const prev = seen.get(name);
      if (prev) problems.push(`"${name}" is declared twice: ${prev.file}:${prev.line} (${prev.kind}) and ${file}:${line} (${kind})`);
      else seen.set(name, { file, kind, line });
    }
  }
}

if (problems.length) {
  console.error(`check-globals: ${problems.length} problem(s)\n` + problems.map(p => '  - ' + p).join('\n'));
  process.exit(1);
}
console.log(`check-globals: ${files.length} scripts, ${seen.size} top-level names, no clashes.`);
