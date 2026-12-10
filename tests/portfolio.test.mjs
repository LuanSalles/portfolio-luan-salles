import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import test from "node:test";

const config = JSON.parse(await readFile(new URL("../vercel.json", import.meta.url)));
const root = new URL("../" + config.outputDirectory + "/", import.meta.url);
for (const [page, language, other] of [["index.html", "pt-BR", "./en/"], ["en/index.html", "en", "../"]]) {
  test("Public portfolio: " + language, async () => {
    const url = new URL(page, root);
    const html = await readFile(url, "utf8");
    assert.ok(html.includes('<html lang="' + language + '">'));
    assert.ok(html.includes('<h1>Luan Salles</h1>'));
    assert.ok(html.includes('href="' + other + '"'));
    for (const [, path] of html.matchAll(/(?:src|href)="(\.[^"]+)"/g)) {
      const file = new URL(path.endsWith("/") ? path + "index.html" : path, url);
      assert.ok((await stat(file)).isFile(), path);
    }
    for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) {
      assert.ok(html.includes('id="' + id + '"'), id);
    }
  });
}
