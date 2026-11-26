
self.importScripts("offline-core.js");
const META_CACHE = "ss-offline-meta";
const CONTENT_CACHE = "ss-offline-content-v1";
const VERSION = /^[a-f0-9]+$/i;
const SCOPE = self.registration.scope;
const SCOPE_PATH = new URL(SCOPE).pathname;
const INDEX_PATH = new URL("index.html", SCOPE).pathname;
const OPPORTUNISTIC_MAX_BYTES = 67108864;
const SHELL_NAVIGATION_GRACE_MS = 60000;
const RETRYABLE_STATUS = new Set([408, 425, 429, 500, 502, 503, 504]);
const SERVER_FAILURE_STATUS = new Set([500, 502, 503, 504]);
const clientPins = new Map();
const servedShellVersions = new Map();
const shellNavigations = new Map();
const inFlightOpportunistic = new Set();
const contentClientPins = new Map();
const contentGenerations = new Map();
function rememberShellNavigation(_0x32fd41, _0x3a6804) {
  shellNavigations.delete(_0x32fd41);
  shellNavigations.set(_0x32fd41, _0x3a6804);
  while (shellNavigations.size > 64) {
    shellNavigations.delete(shellNavigations.keys().next().value);
  }
}
async function recordShellNavigation(_0x56bafb, _0x4c4ea0) {
  if (!_0x56bafb) {
    return;
  }
  const _0x168342 = {
    version: _0x4c4ea0,
    time: Date.now()
  };
  rememberShellNavigation(_0x56bafb, _0x168342);
  try {
    const _0x1d9e60 = await caches.open(META_CACHE);
    await _0x1d9e60.put(metaURL("shell-navigation/" + encodeURIComponent(_0x56bafb)), new Response(JSON.stringify(_0x168342), {
      headers: {
        "Content-Type": "application/json"
      }
    }));
  } catch (_0x101ab9) {
    console.warn("[sw] Shell navigation metadata unavailable:", _0x101ab9);
  }
}
async function getShellNavigation(_0x1b264f) {
  if (!_0x1b264f || clientPins.has(_0x1b264f)) {
    return null;
  }
  if (shellNavigations.has(_0x1b264f)) {
    return shellNavigations.get(_0x1b264f);
  }
  try {
    const _0x392b3c = await caches.open(META_CACHE);
    const _0x26cded = await _0x392b3c.match(metaURL("shell-navigation/" + encodeURIComponent(_0x1b264f)));
    const _0x300a17 = _0x26cded && (await _0x26cded.json());
    if (_0x300a17 && (_0x300a17.version === null || validVersion(_0x300a17.version))) {
      if (clientPins.has(_0x1b264f)) {
        return null;
      }
      rememberShellNavigation(_0x1b264f, _0x300a17);
      return _0x300a17;
    }
  } catch (_0x5099a3) {
    console.warn("[sw] Unable to restore shell navigation:", _0x5099a3);
  }
  return null;
}
let approvedContent = null;
let approvedContentVersion = null;
let contentHydratePromise = null;
let metadataQueue = Promise.resolve();
let pruningContent = false;
function validVersion(_0x1f9803) {
  return typeof _0x1f9803 === "string" && VERSION.test(_0x1f9803);
}
function metaURL(_0xbfddc0) {
  return new URL("meta/" + _0xbfddc0, self.registration.scope).href;
}
function localURL(_0x1076b1) {
  try {
    const _0x586de6 = new URL(_0x1076b1);
    if (_0x586de6.pathname.toLowerCase().endsWith("/local.html")) {
      return true;
    }
    if (_0x586de6.searchParams.get("offline") === "0" || _0x586de6.searchParams.get("sw") === "0") {
      return true;
    }
    return false;
  } catch {
    return false;
  }
}
function serializeMetadata(_0xfb7cd0) {
  const _0x118cba = metadataQueue.then(_0xfb7cd0);
  metadataQueue = _0x118cba.catch(() => {});
  return _0x118cba;
}
function parseContentManifest(_0x3e8c44) {
  SSOfflineCore.validateManifest(_0x3e8c44, SCOPE);
  const {
    prepared: _0x3dfa73
  } = SSOfflineCore.prepareEntries(_0x3e8c44.entries, SCOPE);
  const _0x527ce4 = new Map();
  for (const _0x13743b of _0x3dfa73) {
    _0x527ce4.set(_0x13743b.url, {
      entry: _0x13743b.entry,
      crossOrigin: _0x13743b.crossOrigin
    });
  }
  return _0x527ce4;
}
function rememberContent(_0x1a1e55) {
  const _0x59a5a8 = {
    version: _0x1a1e55.version,
    entries: _0x1a1e55.entries,
    map: parseContentManifest(_0x1a1e55)
  };
  contentGenerations.set(_0x59a5a8.version, _0x59a5a8);
  return _0x59a5a8;
}
async function hydrateApprovedContent(_0x347cb8) {
  if (approvedContent) {
    return approvedContent;
  }
  const _0x3a7560 = await _0x347cb8.match(metaURL("content-manifest"));
  if (!_0x3a7560) {
    return null;
  }
  const _0x2a0ca6 = await _0x3a7560.json();
  if (!approvedContent) {
    approvedContent = rememberContent(_0x2a0ca6).map;
    approvedContentVersion = _0x2a0ca6.version;
  }
  return approvedContent;
}
async function ensureApprovedContent() {
  if (approvedContent) {
    return approvedContent;
  }
  if (contentHydratePromise) {
    return contentHydratePromise;
  }
  contentHydratePromise = serializeMetadata(async () => {
    if (approvedContent) {
      return approvedContent;
    }
    try {
      return await hydrateApprovedContent(await caches.open(META_CACHE));
    } catch (_0x49657f) {
      console.warn("[sw] Unable to hydrate content manifest from metadata:", _0x49657f);
    }
    return approvedContent;
  });
  try {
    return await contentHydratePromise;
  } finally {
    contentHydratePromise = null;
  }
}
async function contentGeneration(_0x41bd76, _0x3bdd72) {
  if (contentGenerations.has(_0x3bdd72)) {
    return contentGenerations.get(_0x3bdd72);
  }
  const _0x2879b4 = await _0x41bd76.match(metaURL("content-versions/" + _0x3bdd72));
  const _0x4f732c = _0x2879b4 && (await _0x2879b4.json());
  if (!_0x4f732c || _0x4f732c.version !== _0x3bdd72) {
    return null;
  }
  return rememberContent(_0x4f732c);
}
async function contentForClient(_0x12706b) {
  if (_0x12706b && !contentClientPins.has(_0x12706b)) {
    try {
      const _0x5272a3 = await caches.open(META_CACHE);
      const _0x425ffc = await _0x5272a3.match(metaURL("content-pins/" + encodeURIComponent(_0x12706b)));
      const _0x174c8d = _0x425ffc && (await _0x425ffc.json());
      if (!contentClientPins.has(_0x12706b)) {
        contentClientPins.set(_0x12706b, validVersion(_0x174c8d?.version) ? _0x174c8d.version : null);
      }
    } catch (_0x2f2cab) {
      console.warn("[sw] Content pin metadata unavailable:", _0x2f2cab);
    }
  }
  const _0x1538e7 = contentClientPins.get(_0x12706b);
  if (_0x1538e7) {
    if (contentGenerations.has(_0x1538e7)) {
      return contentGenerations.get(_0x1538e7);
    }
    return await contentGeneration(await caches.open(META_CACHE), _0x1538e7);
  }
  const _0x39bc4a = await ensureApprovedContent();
  if (_0x39bc4a) {
    return {
      version: approvedContentVersion,
      map: _0x39bc4a
    };
  } else {
    return null;
  }
}
async function contentPruningInputs(_0x2e212d, _0xbbd028) {
  const _0x3fd33c = await self.clients.matchAll({
    type: "all",
    includeUncontrolled: true
  });
  const _0x351c14 = new Set(_0x3fd33c.map(_0x21e2fe => _0x21e2fe.id));
  const _0x3804bc = new Set([_0xbbd028]);
  const _0x3f737b = new Set();
  const _0x8e27e9 = metaURL("content-pins/");
  const _0x16b422 = metaURL("content-versions/");
  const _0xe72fa7 = await _0x2e212d.keys();
  for (const _0x558584 of _0xe72fa7.filter(_0x54a002 => _0x54a002.url.startsWith(_0x8e27e9))) {
    const _0x352d9a = decodeURIComponent(_0x558584.url.slice(_0x8e27e9.length));
    if (!_0x351c14.has(_0x352d9a)) {
      contentClientPins.delete(_0x352d9a);
      await _0x2e212d.delete(_0x558584);
      continue;
    }
    const _0x184b96 = await (await _0x2e212d.match(_0x558584))?.json();
    if (!validVersion(_0x184b96?.version)) {
      throw new Error("A live content pin is unreadable");
    }
    const _0x15b51d = contentClientPins.get(_0x352d9a);
    if (_0x15b51d && _0x15b51d !== _0x184b96.version) {
      throw new Error("A live content pin is inconsistent");
    }
    _0x3f737b.add(_0x352d9a);
    _0x3804bc.add(_0x184b96.version);
  }
  if (_0x3fd33c.some(_0x2adc53 => _0x2adc53.type === "window" && _0x2adc53.url.startsWith(SCOPE) && !localURL(_0x2adc53.url) && !_0x3f737b.has(_0x2adc53.id))) {
    throw new Error("A live page has not bound its content manifest");
  }
  for (const _0x5ed6b2 of contentClientPins.keys()) {
    if (!_0x351c14.has(_0x5ed6b2)) {
      contentClientPins.delete(_0x5ed6b2);
    } else if (contentClientPins.get(_0x5ed6b2) && !_0x3f737b.has(_0x5ed6b2)) {
      throw new Error("A live content pin is missing");
    }
  }
  const _0x5d2f47 = [];
  for (const _0xb554bf of _0x3804bc) {
    if (_0xb554bf === _0xbbd028) {
      continue;
    }
    const _0x25d5f3 = await contentGeneration(_0x2e212d, _0xb554bf);
    if (!_0x25d5f3) {
      throw new Error("A live content pin has no manifest");
    }
    _0x5d2f47.push(_0x25d5f3.entries);
  }
  for (const _0x45a3c6 of _0xe72fa7.filter(_0x1fde09 => _0x1fde09.url.startsWith(_0x16b422))) {
    const _0x361c98 = _0x45a3c6.url.slice(_0x16b422.length);
    if (!_0x3804bc.has(_0x361c98)) {
      contentGenerations.delete(_0x361c98);
      await _0x2e212d.delete(_0x45a3c6);
    }
  }
  return _0x5d2f47;
}
async function pruneRetiredContent(_0x564bcd, _0x502db9) {
  if (inFlightOpportunistic.size || approvedContentVersion !== _0x502db9.version) {
    return false;
  }
  pruningContent = true;
  try {
    const _0x2878d5 = await contentPruningInputs(_0x564bcd, _0x502db9.version);
    await SSOfflineCore.pruneContentCache({
      cache: await caches.open(CONTENT_CACHE),
      entries: _0x502db9.entries,
      baseURL: SCOPE,
      retained: _0x2878d5
    });
    return true;
  } finally {
    pruningContent = false;
  }
}
async function reclaimRetiredContent(_0xe0b2ff, _0x1ee5c0) {
  const _0x119ad5 = _0xe0b2ff.source;
  let _0x41a837 = false;
  try {
    if (!_0x119ad5?.id || !_0x119ad5.url?.startsWith(SCOPE) || localURL(_0x119ad5.url) || !validVersion(_0x1ee5c0)) {
      return;
    }
    const _0x133bbe = await caches.open(META_CACHE);
    await hydrateApprovedContent(_0x133bbe);
    if (approvedContentVersion !== _0x1ee5c0) {
      return;
    }
    const _0x25686a = await (await _0x133bbe.match(metaURL("content-pins/" + encodeURIComponent(_0x119ad5.id))))?.json();
    if (_0x25686a?.version !== _0x1ee5c0) {
      return;
    }
    const _0x12d830 = await contentGeneration(_0x133bbe, _0x1ee5c0);
    if (_0x12d830) {
      _0x41a837 = await pruneRetiredContent(_0x133bbe, _0x12d830);
    }
  } catch (_0x49d0bc) {
    console.warn("[sw] Content cache reclamation deferred:", _0x49d0bc);
  } finally {
    try {
      _0x119ad5?.postMessage({
        type: "PRUNE_RETIRED_CONTENT_ACK",
        version: _0x1ee5c0,
        persisted: _0x41a837
      });
    } catch {}
  }
}
self.addEventListener("install", () => {});
self.addEventListener("activate", _0x7a1dd8 => {
  _0x7a1dd8.waitUntil(self.clients.claim());
});
async function pruneUnpinnedCaches(_0x3ac554, _0x49d84c) {
  const _0x25c82c = await self.clients.matchAll({
    type: "all",
    includeUncontrolled: true
  });
  const _0x3607d0 = new Set(_0x25c82c.map(_0x157f1e => _0x157f1e.id));
  const _0x3010b0 = new Set([_0x49d84c]);
  for (const [_0x3a2b88, _0x3408e9] of clientPins) {
    if (_0x3607d0.has(_0x3a2b88)) {
      _0x3010b0.add(_0x3408e9);
    } else {
      clientPins.delete(_0x3a2b88);
    }
  }
  for (const [_0x2b993f, _0x7037e8] of servedShellVersions) {
    if (_0x3607d0.has(_0x2b993f)) {
      _0x3010b0.add(_0x7037e8);
    } else {
      servedShellVersions.delete(_0x2b993f);
    }
  }
  const _0x5b7f4e = metaURL("pins/");
  const _0x1aaadb = metaURL("shell-navigation/");
  for (const [_0x648048, _0x301fdd] of shellNavigations) {
    if (!_0x3607d0.has(_0x648048) && Date.now() - _0x301fdd.time > SHELL_NAVIGATION_GRACE_MS) {
      shellNavigations.delete(_0x648048);
    }
  }
  for (const _0x24ce34 of await _0x3ac554.keys()) {
    if (_0x24ce34.url.startsWith(_0x1aaadb)) {
      const _0xa0a682 = decodeURIComponent(_0x24ce34.url.slice(_0x1aaadb.length));
      const _0x55d361 = await (await _0x3ac554.match(_0x24ce34))?.json();
      if (!_0x55d361 || clientPins.has(_0xa0a682) || !_0x3607d0.has(_0xa0a682) && Date.now() - _0x55d361.time > SHELL_NAVIGATION_GRACE_MS) {
        shellNavigations.delete(_0xa0a682);
        await _0x3ac554.delete(_0x24ce34);
      } else if (validVersion(_0x55d361.version)) {
        _0x3010b0.add(_0x55d361.version);
      }
      continue;
    }
    const _0x206fe0 = new URL(_0x24ce34.url).pathname;
    const _0x17afec = _0x24ce34.url.startsWith(_0x5b7f4e);
    const _0x4def68 = !_0x17afec && /\/meta\/pins\/[^/]+$/.test(_0x206fe0);
    const _0x52b373 = /\/meta\/active-version$/.test(_0x206fe0);
    if (!_0x17afec && !_0x4def68 && !_0x52b373) {
      continue;
    }
    if (_0x17afec) {
      const _0x32662a = decodeURIComponent(_0x24ce34.url.slice(_0x5b7f4e.length));
      if (!_0x3607d0.has(_0x32662a)) {
        await _0x3ac554.delete(_0x24ce34);
        continue;
      }
    }
    const _0x5c6b32 = await _0x3ac554.match(_0x24ce34);
    if (!_0x5c6b32) {
      continue;
    }
    const _0x12eb9e = await _0x5c6b32.json();
    if (!_0x12eb9e || !validVersion(_0x12eb9e.version)) {
      throw new Error("Invalid pin metadata; cache pruning deferred");
    }
    _0x3010b0.add(_0x12eb9e.version);
  }
  for (const _0x5a97ab of await caches.keys()) {
    const _0x119de5 = /^ss-offline-([a-f0-9]+)$/i.exec(_0x5a97ab);
    if (_0x119de5 && !_0x3010b0.has(_0x119de5[1])) {
      await caches.delete(_0x5a97ab);
    }
  }
}
async function pinRelease(_0x1fa5a7, _0x2bf146) {
  const _0x22e8b8 = _0x1fa5a7.source;
  const _0x5f33f6 = _0x22e8b8 && _0x22e8b8.id;
  const {
    version: _0x113f5c,
    manifest: _0x20b97d
  } = _0x2bf146;
  const _0x305be7 = _0x5f33f6 ? servedShellVersions.get(_0x5f33f6) || (await getShellNavigation(_0x5f33f6))?.version || null : null;
  let _0x37cd1c = false;
  let _0x3d0cdd = null;
  let _0x399c08;
  try {
    if (!_0x5f33f6 || !validVersion(_0x113f5c)) {
      throw new Error("Invalid release pin source or version");
    }
    if (_0x22e8b8.url && (!_0x22e8b8.url.startsWith(SCOPE) || localURL(_0x22e8b8.url))) {
      throw new Error("Release pin source is outside the release-page scope");
    }
    SSOfflineCore.validateManifest(_0x20b97d, SCOPE);
    if (_0x20b97d.version !== _0x113f5c) {
      throw new Error("Release pin version mismatch");
    }
    const _0x1bf2e6 = await caches.open("ss-offline-" + _0x113f5c);
    const _0x5247d9 = await SSOfflineCore.verifyCache({
      cache: _0x1bf2e6,
      entries: _0x20b97d.entries,
      baseURL: SCOPE
    });
    if (_0x5247d9.missing.length) {
      _0x3d0cdd = "incomplete-or-unverified-shell";
      throw new Error("Cannot pin an incomplete or unverified shell cache");
    }
    _0x399c08 = await caches.open(META_CACHE);
    const _0x4ba7f8 = _0x1ca963 => new Response(JSON.stringify(_0x1ca963), {
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-store"
      }
    });
    await _0x399c08.put(metaURL("manifests/" + _0x113f5c), _0x4ba7f8(_0x20b97d));
    await _0x399c08.put(metaURL("pins/" + encodeURIComponent(_0x5f33f6)), _0x4ba7f8({
      version: _0x113f5c,
      time: Date.now()
    }));
    await _0x399c08.put(metaURL("active-version"), _0x4ba7f8({
      version: _0x113f5c
    }));
    clientPins.set(_0x5f33f6, _0x113f5c);
    servedShellVersions.set(_0x5f33f6, _0x113f5c);
    shellNavigations.delete(_0x5f33f6);
    _0x37cd1c = true;
  } catch (_0x39efc2) {
    console.warn("[sw] Failed to persist release pin:", _0x39efc2);
  }
  const _0x46c3f2 = Boolean(_0x37cd1c && _0x305be7 && _0x305be7 !== _0x113f5c);
  if (_0x22e8b8 && typeof _0x22e8b8.postMessage === "function") {
    try {
      _0x22e8b8.postMessage({
        type: "PIN_ACK",
        version: _0x113f5c,
        persisted: _0x37cd1c,
        reason: _0x3d0cdd,
        priorServedVersion: _0x305be7,
        cohortChanged: _0x46c3f2
      });
    } catch {}
  }
  if (_0x37cd1c) {
    try {
      await pruneUnpinnedCaches(_0x399c08, _0x113f5c);
    } catch (_0x14e39c) {
      console.warn("[sw] Old-cache pruning deferred:", _0x14e39c);
    }
  }
}
async function pinContentManifest(_0x37733f, _0x30ec54) {
  const _0x244247 = _0x37733f.source;
  const _0x3b3426 = _0x244247 && _0x244247.id;
  const {
    version: _0x52487c,
    manifest: _0x40e24c
  } = _0x30ec54;
  let _0x27cbab = false;
  let _0x1ddbe4 = null;
  try {
    if (!_0x3b3426 || !validVersion(_0x52487c)) {
      throw new Error("Invalid content manifest source or version");
    }
    if (_0x244247.url && (!_0x244247.url.startsWith(SCOPE) || localURL(_0x244247.url))) {
      throw new Error("Content manifest source is outside the release-page scope");
    }
    if (!_0x40e24c || _0x40e24c.version !== _0x52487c) {
      throw new Error("Content manifest version mismatch");
    }
    const _0x2cc4b2 = rememberContent(_0x40e24c);
    const _0x202655 = await caches.open(META_CACHE);
    await hydrateApprovedContent(_0x202655);
    const _0x292a36 = metaURL("content-pins/" + encodeURIComponent(_0x3b3426));
    const _0x53ce55 = await (await _0x202655.match(_0x292a36))?.json();
    const _0x667760 = _0x5cfacc => new Response(JSON.stringify(_0x5cfacc), {
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-store"
      }
    });
    await _0x202655.put(metaURL("content-versions/" + _0x52487c), _0x667760(_0x40e24c));
    await _0x202655.put(_0x292a36, _0x667760({
      version: _0x52487c
    }));
    contentClientPins.set(_0x3b3426, _0x52487c);
    const _0x5c8ccc = await getPinnedVersion(_0x3b3426);
    const _0x5b4819 = await getPinnedVersion(null);
    const _0x4a3910 = _0x53ce55?.version === _0x52487c && _0x52487c !== approvedContentVersion;
    if (!approvedContentVersion || _0x5c8ccc === _0x5b4819 && !_0x4a3910) {
      await _0x202655.put(metaURL("content-manifest"), _0x667760(_0x40e24c));
      approvedContent = _0x2cc4b2.map;
      approvedContentVersion = _0x52487c;
    }
    _0x27cbab = true;
    if (inFlightOpportunistic.size === 0 && approvedContentVersion === _0x52487c) {
      _0x1ddbe4 = () => pruneRetiredContent(_0x202655, _0x2cc4b2);
    }
  } catch (_0x5b7f3a) {
    console.warn("[sw] Failed to persist content manifest:", _0x5b7f3a);
  }
  if (_0x244247 && typeof _0x244247.postMessage === "function") {
    try {
      _0x244247.postMessage({
        type: "PIN_CONTENT_ACK",
        version: _0x52487c,
        persisted: _0x27cbab,
        contentAddressed: true,
        reclaimsRetiredContent: true
      });
    } catch {}
  }
  if (_0x1ddbe4) {
    try {
      await _0x1ddbe4();
    } catch (_0x4ffe32) {
      console.warn("[sw] Content cache pruning deferred:", _0x4ffe32);
    }
  }
}
self.addEventListener("message", _0x12caaa => {
  const _0x33e59c = _0x12caaa.data;
  if (!_0x33e59c || typeof _0x33e59c !== "object") {
    return;
  }
  if (_0x33e59c.type === "CLAIM_CLIENT") {
    _0x12caaa.waitUntil(self.clients.claim());
  } else if (_0x33e59c.type === "PIN_RELEASE") {
    _0x12caaa.waitUntil(serializeMetadata(() => pinRelease(_0x12caaa, _0x33e59c)));
  } else if (_0x33e59c.type === "PIN_CONTENT_MANIFEST") {
    _0x12caaa.waitUntil(serializeMetadata(() => pinContentManifest(_0x12caaa, _0x33e59c)));
  } else if (_0x33e59c.type === "PRUNE_RETIRED_CONTENT") {
    _0x12caaa.waitUntil(serializeMetadata(() => reclaimRetiredContent(_0x12caaa, _0x33e59c.version)));
  }
});
async function getPinnedVersion(_0x330c29) {
  if (_0x330c29 && clientPins.has(_0x330c29)) {
    return clientPins.get(_0x330c29);
  }
  try {
    const _0x29c5d0 = await caches.open(META_CACHE);
    if (_0x330c29) {
      const _0x28bf1b = await _0x29c5d0.match(metaURL("pins/" + encodeURIComponent(_0x330c29)));
      if (_0x28bf1b) {
        const _0xc2e04e = await _0x28bf1b.json();
        if (_0xc2e04e && validVersion(_0xc2e04e.version)) {
          clientPins.set(_0x330c29, _0xc2e04e.version);
          return _0xc2e04e.version;
        }
      }
    }
    const _0x45e94f = await _0x29c5d0.match(metaURL("active-version"));
    if (_0x45e94f) {
      const _0x2bdc7f = await _0x45e94f.json();
      if (_0x2bdc7f && validVersion(_0x2bdc7f.version)) {
        return _0x2bdc7f.version;
      }
    }
  } catch {}
  return null;
}
async function isLocalClient(_0x3761a2) {
  let _0x2fee14 = localURL(_0x3761a2.request.referrer);
  if (_0x3761a2.clientId) {
    try {
      const _0x380430 = await self.clients.get(_0x3761a2.clientId);
      if (_0x380430 && localURL(_0x380430.url)) {
        _0x2fee14 = true;
      }
    } catch {
      return true;
    }
  }
  return _0x2fee14;
}
async function discardBody(_0xaad1ac) {
  if (_0xaad1ac && _0xaad1ac.body && !_0xaad1ac.body.locked) {
    try {
      await _0xaad1ac.body.cancel();
    } catch {}
  }
}
async function headResponse(_0xd089fb, _0x1f59c3) {
  if (_0x1f59c3 !== "HEAD" || !_0xd089fb.body) {
    return _0xd089fb;
  }
  const _0x27c059 = new Response(null, {
    status: _0xd089fb.status,
    statusText: _0xd089fb.statusText,
    headers: _0xd089fb.headers
  });
  await discardBody(_0xd089fb);
  return _0x27c059;
}
async function serveCachedRepresentation(_0x3047b1, _0x5c1bac) {
  const _0xd46220 = _0x5c1bac.headers.get("Range");
  if (_0xd46220 !== null) {
    if (_0x3047b1.headers.get("X-SS-Offline-Bytes") === null) {
      await discardBody(_0x3047b1);
      return null;
    }
    return await SSOfflineCore.rangeResponse(_0x3047b1, _0xd46220, {
      head: _0x5c1bac.method === "HEAD"
    });
  }
  return await headResponse(_0x3047b1, _0x5c1bac.method);
}
async function pinnedShellResponse(_0x4c87cf, _0x539136, _0x2e9b5e) {
  if (!_0x539136) {
    return null;
  }
  const _0x3f644c = _0x4c87cf.request;
  try {
    const _0x7a5d08 = _0x2e9b5e ?? (await getPinnedVersion(_0x4c87cf.clientId));
    if (!_0x7a5d08) {
      return null;
    }
    const _0xfda057 = await caches.open("ss-offline-" + _0x7a5d08);
    let _0x3969c6;
    if (_0x3f644c.mode === "navigate") {
      if (!_0x3f644c.url.startsWith(SCOPE)) {
        return null;
      }
      _0x3969c6 = await _0xfda057.match(new URL("index.html", SCOPE).href, {
        ignoreVary: true
      });
    } else {
      _0x3969c6 = await _0xfda057.match(_0x3f644c.url, {
        ignoreMethod: true,
        ignoreVary: true
      });
    }
    if (!_0x3969c6) {
      return null;
    }
    if (_0x3f644c.mode !== "navigate" && _0x4c87cf.clientId && !servedShellVersions.has(_0x4c87cf.clientId)) {
      servedShellVersions.set(_0x4c87cf.clientId, _0x7a5d08);
    }
    return await serveCachedRepresentation(_0x3969c6, _0x3f644c);
  } catch (_0x32934e) {
    console.warn("[sw] Pinned shell cache unavailable:", _0x32934e);
    return null;
  }
}
async function pinnedContentResponse(_0x9878e8, _0x2b0f87) {
  if (!_0x2b0f87) {
    return null;
  }
  try {
    const _0x66efec = await caches.open(CONTENT_CACHE);
    const _0x3f118f = await SSOfflineCore.matchContentEntry(_0x66efec, _0x9878e8.url, _0x2b0f87.entry);
    if (!_0x3f118f) {
      return null;
    }
    return await serveCachedRepresentation(_0x3f118f, _0x9878e8);
  } catch (_0x4a3b8d) {
    console.warn("[sw] Content cache read failed:", _0x4a3b8d);
    return null;
  }
}
async function cachedNavigationResponse(_0x318b24, _0x239589) {
  const _0x312cbd = await getShellNavigation(_0x318b24.clientId);
  const _0xa71fa8 = _0x312cbd?.version ?? (await getPinnedVersion(_0x318b24.clientId));
  const _0x4c9bf6 = await pinnedShellResponse(_0x318b24, _0x239589, _0xa71fa8);
  if (_0x4c9bf6) {
    await recordShellNavigation(_0x318b24.resultingClientId, _0xa71fa8);
  }
  return _0x4c9bf6;
}
function scheduleOpportunisticSave(_0x41deac, _0x1ab470, _0x3b6ca0, _0x2dd61f) {
  if (pruningContent) {
    return;
  }
  if (!_0x2dd61f || _0x1ab470.method !== "GET" || _0x1ab470.headers.get("Range") !== null) {
    return;
  }
  if (!_0x3b6ca0 || _0x3b6ca0.status !== 200 || _0x3b6ca0.redirected && !_0x2dd61f.crossOrigin) {
    return;
  }
  if (_0x2dd61f.entry.bytes > OPPORTUNISTIC_MAX_BYTES) {
    return;
  }
  const _0x482658 = _0x1ab470.url + " " + _0x2dd61f.entry.sha256;
  if (inFlightOpportunistic.has(_0x482658)) {
    return;
  }
  let _0x5d9a3c;
  try {
    _0x5d9a3c = _0x3b6ca0.clone();
  } catch {
    return;
  }
  inFlightOpportunistic.add(_0x482658);
  _0x41deac.waitUntil((async () => {
    try {
      const _0xc610aa = await caches.open(CONTENT_CACHE);
      const _0xae9002 = await SSOfflineCore.matchContentEntry(_0xc610aa, _0x1ab470.url, _0x2dd61f.entry);
      if (_0xae9002) {
        await discardBody(_0xae9002);
        await discardBody(_0x5d9a3c);
        return;
      }
      await SSOfflineCore.putVerifiedResponse({
        cache: _0xc610aa,
        entry: _0x2dd61f.entry,
        url: _0x1ab470.url,
        response: _0x5d9a3c,
        crossOrigin: _0x2dd61f.crossOrigin,
        contentAddressed: true
      });
    } catch {
      await discardBody(_0x5d9a3c);
    } finally {
      inFlightOpportunistic.delete(_0x482658);
    }
  })());
}
async function fetchCrossOriginWithRetry(_0x243733, _0x2d96ad) {
  const _0x3eb495 = [350, 1000];
  let _0x511784;
  for (let _0x371bf0 = 0; _0x371bf0 <= _0x3eb495.length; _0x371bf0++) {
    try {
      const _0x4e8c35 = await fetch(_0x243733, _0x2d96ad);
      if (_0x371bf0 < _0x3eb495.length && RETRYABLE_STATUS.has(_0x4e8c35.status)) {
        await discardBody(_0x4e8c35);
        await new Promise(_0x5087e7 => setTimeout(_0x5087e7, _0x3eb495[_0x371bf0]));
        continue;
      }
      return _0x4e8c35;
    } catch (_0x49f5b1) {
      _0x511784 = _0x49f5b1;
      if (_0x371bf0 < _0x3eb495.length && (typeof navigator === "undefined" || navigator.onLine !== false)) {
        await new Promise(_0x36a365 => setTimeout(_0x36a365, _0x3eb495[_0x371bf0]));
        continue;
      }
      throw _0x49f5b1;
    }
  }
  throw _0x511784 || new TypeError("Failed to fetch");
}
self.addEventListener("fetch", _0x18fe4e => {
  const _0x216759 = _0x18fe4e.request;
  if (_0x216759.method !== "GET" && _0x216759.method !== "HEAD") {
    return;
  }
  const _0x12fca1 = new URL(_0x216759.url);
  const _0x334070 = _0x12fca1.origin === self.location.origin;
  if (!_0x334070 && !_0x12fca1.pathname.includes("/StreamingAssets/")) {
    return;
  }
  for (const _0x4d49d0 of _0x12fca1.searchParams.keys()) {
    if (/^(?:token|__auth|__gate|sig|cookie)$/i.test(_0x4d49d0)) {
      return;
    }
  }
  if (_0x334070 && localURL(_0x216759.url)) {
    return;
  }
  const _0x8ae489 = _0x216759.headers.get("X-SS-Offline-Bypass") === "1" || _0x216759.cache === "no-store" || _0x216759.cache === "reload";
  if (_0x8ae489) {
    return;
  }
  _0x18fe4e.respondWith((async () => {
    if (await isLocalClient(_0x18fe4e)) {
      return fetch(_0x216759);
    }
    if (_0x216759.mode === "navigate") {
      try {
        const _0x1062aa = await headResponse(await fetch(_0x216759), _0x216759.method);
        if ((_0x12fca1.pathname === SCOPE_PATH || _0x12fca1.pathname === INDEX_PATH) && SERVER_FAILURE_STATUS.has(_0x1062aa.status)) {
          const _0x4bcb4d = await cachedNavigationResponse(_0x18fe4e, _0x334070);
          if (_0x4bcb4d) {
            await discardBody(_0x1062aa);
            return _0x4bcb4d;
          }
        }
        await recordShellNavigation(_0x18fe4e.resultingClientId, null);
        return _0x1062aa;
      } catch (_0x2564a8) {
        const _0xa1ab0e = await cachedNavigationResponse(_0x18fe4e, _0x334070);
        if (_0xa1ab0e) {
          return _0xa1ab0e;
        }
        throw _0x2564a8;
      }
    }
    if (_0x334070) {
      const _0x43fda6 = await getShellNavigation(_0x18fe4e.clientId);
      if (_0x43fda6?.version === null) {
        try {
          return await headResponse(await fetch(_0x216759), _0x216759.method);
        } catch {
          const _0x4c7d3b = await pinnedShellResponse(_0x18fe4e, true);
          if (_0x4c7d3b) {
            return _0x4c7d3b;
          }
        }
      } else {
        const _0x3395b4 = await pinnedShellResponse(_0x18fe4e, true, _0x43fda6?.version);
        if (_0x3395b4) {
          return _0x3395b4;
        }
      }
    }
    const _0x11e332 = await contentForClient(_0x18fe4e.clientId);
    const _0x1bc27b = _0x11e332?.map.get(_0x216759.url);
    if (!_0x334070 && !_0x1bc27b) {
      return fetch(_0x216759);
    }
    if (_0x1bc27b) {
      const _0x24524a = await pinnedContentResponse(_0x216759, _0x1bc27b);
      if (_0x24524a) {
        return _0x24524a;
      }
      const _0x48dd58 = await ensureApprovedContent();
      const _0x443e55 = _0x48dd58?.get(_0x216759.url);
      if (_0x48dd58 && _0x11e332.version !== approvedContentVersion && (!_0x443e55 || _0x443e55.entry.sha256 !== _0x1bc27b.entry.sha256 || _0x443e55.entry.bytes !== _0x1bc27b.entry.bytes || _0x443e55.entry.mime !== _0x1bc27b.entry.mime)) {
        return new Response("This game release needs an older asset. Save and reload the page to update.", {
          status: 409,
          headers: {
            "Content-Type": "text/plain",
            "Cache-Control": "no-store"
          }
        });
      }
    }
    let _0x8bb08c;
    if (!_0x334070 && _0x1bc27b) {
      const _0x47c2b9 = _0x216759.headers.get("Range");
      const _0x53a961 = _0x47c2b9 && _0x47c2b9.length <= 128 && /^bytes=\d+-\d*$/i.test(_0x47c2b9.trim()) ? _0x47c2b9.trim() : null;
      if (_0x47c2b9 && !_0x53a961) {
        const _0x2396d8 = await fetchCrossOriginWithRetry(_0x216759.url, {
          method: "GET",
          mode: "cors",
          credentials: "omit",
          cache: "no-store",
          redirect: "follow"
        });
        return await SSOfflineCore.rangeResponse(_0x2396d8, _0x47c2b9, {
          head: _0x216759.method === "HEAD"
        });
      }
      const _0x4843e9 = {
        method: _0x216759.method === "HEAD" ? "HEAD" : "GET",
        mode: "cors",
        credentials: "omit",
        cache: "no-store",
        redirect: "follow"
      };
      if (_0x53a961) {
        _0x4843e9.headers = {
          Range: _0x53a961
        };
      }
      _0x8bb08c = await fetchCrossOriginWithRetry(_0x216759.url, _0x4843e9);
    } else {
      _0x8bb08c = await fetch(_0x216759);
    }
    if (_0x1bc27b) {
      scheduleOpportunisticSave(_0x18fe4e, _0x216759, _0x8bb08c, _0x1bc27b);
    }
    return headResponse(_0x8bb08c, _0x216759.method);
  })());
});