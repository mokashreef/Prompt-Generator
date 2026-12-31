/**
 * Storage regression tests: corrupted localStorage entries must not crash
 * history/favorites readers or the operations built on top of them.
 */
import assert from "node:assert/strict";

const store = new Map();
globalThis.localStorage = {
  getItem: (key) => (store.has(key) ? store.get(key) : null),
  setItem: (key, value) => store.set(key, String(value)),
  removeItem: (key) => store.delete(key),
};

const { storage } = await import("../js/engine/storage.js");

const valid = { id: "gen_1", typeId: "general", prompt: "hello", timestamp: 1 };
const corrupted = JSON.stringify([
  null,
  "junk",
  42,
  [],
  {},
  { id: "no-prompt" },
  { prompt: "no id" },
  { id: "bad-prompt", prompt: 123 },
  valid,
]);

// A lone [null] entry (the reported crash) reads back as empty.
store.set("promptgen_history", "[null]");
store.set("promptgen_favorites", "[null]");
assert.deepEqual(storage.getHistory(), []);
assert.deepEqual(storage.getFavorites(), []);

// Mixed corruption keeps only the valid item, in both lists.
store.set("promptgen_history", corrupted);
store.set("promptgen_favorites", corrupted);
assert.deepEqual(storage.getHistory(), [valid]);
assert.deepEqual(storage.getFavorites(), [valid]);

// Downstream operations on corrupted data must not throw.
store.set("promptgen_history", "[null]");
store.set("promptgen_favorites", "[null]");
assert.equal(storage.isFavorite("gen_1"), false);
assert.deepEqual(storage.saveToHistory(valid), [valid]);
assert.deepEqual(storage.deleteHistoryItem("gen_1"), []);
const toggled = storage.toggleFavorite(valid);
assert.equal(toggled.isFavorite, true);
assert.equal(toggled.favorites.length, 1);
assert.equal(toggled.favorites[0].id, "gen_1");
assert.deepEqual(storage.removeFavorite("gen_1"), []);

// Non-array and unparsable payloads still read back as empty.
store.set("promptgen_history", '{"id":"x"}');
store.set("promptgen_favorites", "not json{");
assert.deepEqual(storage.getHistory(), []);
assert.deepEqual(storage.getFavorites(), []);

console.log("storage.test.js: all assertions passed");
