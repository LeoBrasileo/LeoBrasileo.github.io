// Runs the compiled interpreter off the main thread, so a looping program can be stopped.
importScripts('hoppl.js');
const api = self.hoppl.hoppl.web;

onmessage = ({ data: { fn, args } }) => {
  try {
    postMessage({ ok: api[fn](...args) });
  } catch (e) {
    postMessage({ error: e.message || String(e) });
  }
};
