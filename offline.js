
(function () {
  'use strict';

  const _0x1fa4da = "ss-offline-meta";
  const _0x33c290 = "ss-offline-content-v1";
  const _0x586d25 = "ss_offline_autofull";
  const _0x13641a = "ss_hud_mode";
  const _0x2166df = /^[a-f0-9]+$/i;
  const _0x1503fa = {
    supported: false,
    online: typeof navigator !== "undefined" ? navigator.onLine !== false : true,
    shellCached: false,
    engineCached: false,
    fullCached: false,
    syncing: false,
    paused: false,
    error: null,
    activePath: null,
    shellVersion: null,
    contentVersion: null,
    shellBytes: 0,
    shellFiles: 0,
    contentCachedBytes: 0,
    contentTotalBytes: 0,
    contentCachedFiles: 0,
    contentTotalFiles: 0,
    totalCachedBytes: 0,
    totalGameBytes: 0,
    cachedFiles: 0,
    totalFiles: 0,
    pct: 0,
    storageQuotaBytes: null,
    storageUsageBytes: null,
    persistedStorage: false,
    autoFullSync: false,
    hudMode: "compact"
  };
  try {
    _0x1503fa.autoFullSync = localStorage.getItem(_0x586d25) === "1";
    const _0x439cb8 = localStorage.getItem(_0x13641a);
    if (_0x439cb8 === "compact" || _0x439cb8 === "detailed" || _0x439cb8 === "warnings" || _0x439cb8 === "hidden") {
      _0x1503fa.hudMode = _0x439cb8;
    }
  } catch {}
  const _0x3b4f00 = new Set();
  let _0x18e05d = null;
  let _0x2def70 = null;
  let _0x4dd7ea = null;
  let _0x460c8a = null;
  let _0xd35e2f = false;
  let _0x8978ee = false;
  let _0x217d60 = null;
  let _0x359321 = null;
  let _0x451384 = null;
  let _0x3bb8a = null;
  let _0x2b765b = null;
  let _0x1adc03 = null;
  function _0x45eef9(_0x1a5d50) {
    if (!Number.isFinite(_0x1a5d50) || _0x1a5d50 <= 0) {
      return "0 MB";
    }
    if (_0x1a5d50 >= 1073741824) {
      return (_0x1a5d50 / 1073741824).toFixed(2) + " GB";
    }
    return (_0x1a5d50 / 1048576).toFixed(1) + " MB";
  }
  function _0x1c16d7(_0x4f867c) {
    const _0x50767b = Number.isFinite(_0x4f867c) ? _0x4f867c : _0x1503fa.contentCachedBytes;
    const _0x2eecf5 = _0x1503fa.shellCached ? _0x1503fa.shellBytes : 0;
    _0x1503fa.totalGameBytes = _0x1503fa.shellBytes + _0x1503fa.contentTotalBytes;
    _0x1503fa.totalCachedBytes = Math.min(_0x1503fa.totalGameBytes, _0x2eecf5 + _0x50767b);
    _0x1503fa.totalFiles = _0x1503fa.shellFiles + _0x1503fa.contentTotalFiles;
    _0x1503fa.cachedFiles = (_0x1503fa.shellCached ? _0x1503fa.shellFiles : 0) + _0x1503fa.contentCachedFiles;
    _0x1503fa.pct = _0x1503fa.totalGameBytes > 0 ? Math.min(100, Math.round(_0x1503fa.totalCachedBytes / _0x1503fa.totalGameBytes * 1000) / 10) : _0x1503fa.shellCached ? 100 : 0;
    _0x1503fa.fullCached = Boolean(_0x1503fa.shellCached && _0x1503fa.contentTotalFiles > 0 && _0x1503fa.contentCachedFiles >= _0x1503fa.contentTotalFiles && _0x1503fa.contentCachedBytes >= _0x1503fa.contentTotalBytes);
  }
  function _0x4dd461() {
    _0x3b02d4();
    const _0x66b256 = Object.assign({}, _0x1503fa);
    _0x3b4f00.forEach(_0x5b33b1 => {
      try {
        _0x5b33b1(_0x66b256);
      } catch {}
    });
  }
  async function _0x372435() {
    try {
      if (navigator.storage && navigator.storage.estimate) {
        const _0x15e86b = await navigator.storage.estimate();
        if (Number.isFinite(_0x15e86b.quota)) {
          _0x1503fa.storageQuotaBytes = _0x15e86b.quota;
        }
        if (Number.isFinite(_0x15e86b.usage)) {
          _0x1503fa.storageUsageBytes = _0x15e86b.usage;
        }
      }
      if (navigator.storage && navigator.storage.persisted) {
        _0x1503fa.persistedStorage = Boolean(await navigator.storage.persisted());
      }
    } catch {}
  }
  function _0x567928(_0x5c9ff1, _0x577978) {
    const _0x333f4a = _0x577978 !== undefined ? Math.min(15, Math.max(0, _0x577978 * 0.15)) : undefined;
    if (typeof window.__ssUpdateBootUI === "function") {
      try {
        window.__ssUpdateBootUI(_0x333f4a, _0x5c9ff1 !== undefined ? "Preparing cache…" : undefined, _0x5c9ff1);
      } catch {}
    } else {
      const _0x2ab392 = document.querySelector("#loading-text");
      if (_0x2ab392 && _0x5c9ff1 !== undefined) {
        _0x2ab392.textContent = _0x5c9ff1;
      }
      const _0x580926 = document.querySelector("#unity-progress-bar-full");
      if (_0x580926 && _0x577978 !== undefined) {
        _0x580926.style.width = Math.min(100, Math.max(0, _0x577978)) + "%";
      }
      const _0x420e74 = document.querySelector("#unity-loading-bar");
      if (_0x420e74) {
        _0x420e74.style.display = "block";
      }
    }
  }
  function _0x1a48ee() {
    const _0x1ddb81 = document.getElementById("unity-canvas");
    if (!_0x1ddb81 || typeof _0x1ddb81.focus !== "function") {
      return;
    }
    try {
      _0x1ddb81.focus({
        preventScroll: true
      });
    } catch {
      try {
        _0x1ddb81.focus();
      } catch {}
    }
  }
  let _0x2b62ec = false;
  let _0x1e5fda = false;
  function _0x392602() {
    const _0x445290 = document.getElementById("ss-save-panel");
    return Boolean(_0x445290 && _0x445290.classList.contains("ss-show"));
  }
  function _0x99b433() {
    if (_0x1e5fda) {
      return;
    }
    _0x1e5fda = true;
    const _0x4cef1b = _0xf0376d => {
      const _0x271adc = window.innerWidth || 0;
      const _0x4cd2cf = window.innerHeight || 0;
      const _0x2d41af = _0x271adc - _0xf0376d.clientX <= 180 && _0x4cd2cf - _0xf0376d.clientY <= 76;
      if (_0x2d41af !== _0x2b62ec) {
        _0x2b62ec = _0x2d41af;
        _0x3b02d4();
      }
    };
    window.addEventListener("pointermove", _0x4cef1b, {
      passive: true
    });
    window.addEventListener("pointerdown", _0x39a044 => {
      if (_0x39a044.pointerType !== "touch") {
        return;
      }
      const _0x1aa607 = window.innerWidth || 0;
      const _0x21dae6 = window.innerHeight || 0;
      if (_0x1aa607 - _0x39a044.clientX <= 84 && _0x21dae6 - _0x39a044.clientY <= 64) {
        _0x2b62ec = true;
        _0x3b02d4();
      }
    }, {
      passive: true
    });
    document.addEventListener("mouseleave", () => {
      if (_0x2b62ec) {
        _0x2b62ec = false;
        _0x3b02d4();
      }
    });
  }
  function _0x3a89f7() {
    if (_0x3bb8a) {
      return _0x3bb8a;
    }
    if (!document.body) {
      document.addEventListener("DOMContentLoaded", () => _0x3b02d4(), {
        once: true
      });
      return null;
    }
    _0x99b433();
    _0x3bb8a = document.querySelector("#ss-offline-badge");
    if (!_0x3bb8a) {
      _0x3bb8a = document.createElement("button");
      _0x3bb8a.type = "button";
      _0x3bb8a.id = "ss-offline-badge";
      _0x3bb8a.tabIndex = -1;
      _0x3bb8a.setAttribute("aria-controls", "ss-save-panel");
      _0x3bb8a.setAttribute("aria-expanded", "false");
      _0x3bb8a.setAttribute("aria-label", "Open settings");
      Object.assign(_0x3bb8a.style, {
        position: "fixed",
        bottom: "10px",
        right: "12px",
        zIndex: "100001",
        display: "inline-flex",
        alignItems: "center",
        gap: "6px",
        background: "rgba(15, 18, 24, 0.92)",
        color: "#e6edf3",
        border: "1px solid #262e3a",
        borderRadius: "6px",
        padding: "4px 10px",
        font: "11px/1.35 ui-monospace, \"Cascadia Code\", \"JetBrains Mono\", Consolas, monospace",
        fontVariantNumeric: "tabular-nums",
        cursor: "pointer",
        opacity: "0.46",
        transition: "opacity 0.16s ease, border-color 0.15s ease, color 0.15s ease",
        userSelect: "none"
      });
      _0x2b765b = document.createElement("span");
      Object.assign(_0x2b765b.style, {
        width: "6px",
        height: "6px",
        borderRadius: "50%",
        background: "#58d5c9",
        flex: "0 0 auto"
      });
      _0x1adc03 = document.createElement("span");
      _0x3bb8a.appendChild(_0x2b765b);
      _0x3bb8a.appendChild(_0x1adc03);
      const _0x3de602 = ["pointerdown", "pointerup", "mousedown", "mouseup", "wheel", "keydown", "keypress"];
      _0x3de602.forEach(_0x10f14e => {
        _0x3bb8a.addEventListener(_0x10f14e, _0x385d9f => {
          _0x385d9f.stopPropagation();
        });
      });
      _0x3bb8a.addEventListener("mouseenter", () => {
        _0x3bb8a.dataset.hovered = "1";
        _0x3b02d4();
      });
      _0x3bb8a.addEventListener("mouseleave", () => {
        delete _0x3bb8a.dataset.hovered;
        _0x3b02d4();
      });
      _0x3bb8a.addEventListener("click", _0x1eaa17 => {
        _0x1eaa17.preventDefault();
        _0x1eaa17.stopPropagation();
        if (typeof window.ssToggleSavePanel === "function") {
          window.ssToggleSavePanel();
        }
        _0x3b02d4();
        if (!_0x392602()) {
          _0x1a48ee();
        }
      });
      document.body.appendChild(_0x3bb8a);
    } else if (!_0x1adc03) {
      _0x3bb8a.textContent = "";
      _0x2b765b = document.createElement("span");
      _0x1adc03 = document.createElement("span");
      _0x3bb8a.appendChild(_0x2b765b);
      _0x3bb8a.appendChild(_0x1adc03);
    }
    window.__ssRefreshHudBadge = _0x3b02d4;
    return _0x3bb8a;
  }
  function _0x3b02d4() {
    const _0x2390ae = _0x3a89f7();
    if (!_0x2390ae || !_0x1adc03 || !_0x2b765b) {
      return;
    }
    const _0x79afab = window.__ssOomMetrics && typeof window.__ssOomMetrics.latest === "function" ? window.__ssOomMetrics.latest() : null;
    const _0x326a99 = Boolean(_0x79afab && _0x79afab.ready && Number.isFinite(_0x79afab.oomLeftPct));
    const _0x32ac9a = _0x326a99 ? _0x79afab.level : "ok";
    const _0x7eb126 = _0x392602();
    _0x2390ae.setAttribute("aria-expanded", String(_0x7eb126));
    _0x2390ae.style.display = "inline-flex";
    let _0xb33db6;
    if (!_0x1503fa.online) {
      _0xb33db6 = _0x1503fa.fullCached || _0x1503fa.shellCached && _0x1503fa.contentTotalBytes === 0 ? "Ready offline" : "Offline (" + Math.round(_0x1503fa.pct) + "%)";
    } else if (_0x1503fa.syncing) {
      _0xb33db6 = "Caching " + _0x1503fa.pct.toFixed(0) + "% (" + _0x45eef9(_0x1503fa.totalCachedBytes) + "/" + _0x45eef9(_0x1503fa.totalGameBytes) + ")";
    } else if (_0x1503fa.fullCached) {
      _0xb33db6 = "Ready offline";
    } else if (_0x1503fa.contentTotalBytes > 0) {
      _0xb33db6 = _0x1503fa.pct >= 1 ? "Cached " + Math.round(_0x1503fa.pct) + "%" : "Shell cached";
    } else {
      _0xb33db6 = _0x1503fa.shellCached ? "Ready offline" : "Online";
    }
    let _0x3dac64 = "";
    if (_0x326a99) {
      if (_0x1503fa.hudMode === "detailed") {
        _0x3dac64 = "OOM Left " + _0x79afab.oomLeftPct.toFixed(1) + "% (" + _0x79afab.reusableFreeMB.toFixed(0) + "M · span " + _0x79afab.largestContiguousMB.toFixed(0) + "M · " + _0x79afab.fps + "fps)";
      } else {
        _0x3dac64 = "OOM Left " + _0x79afab.oomLeftPct.toFixed(1) + "%";
      }
    }
    _0x1adc03.textContent = _0x3dac64 ? _0xb33db6 + " · " + _0x3dac64 : _0xb33db6;
    let _0x30373a = _0x1503fa.fullCached ? "#3fb950" : "#58d5c9";
    let _0x1f746b = "#262e3a";
    let _0x419229 = "0.46";
    if (_0x32ac9a === "critical" || _0x1503fa.error) {
      _0x30373a = "#f85149";
      _0x1f746b = "rgba(248, 81, 73, 0.6)";
      _0x419229 = "0.94";
    } else if (_0x32ac9a === "warn") {
      _0x30373a = "#e3b341";
      _0x1f746b = "rgba(227, 179, 65, 0.55)";
      _0x419229 = "0.84";
    } else if (_0x1503fa.syncing) {
      _0x30373a = "#58d5c9";
      _0x1f746b = "rgba(88, 213, 201, 0.5)";
      _0x419229 = "0.88";
    }
    _0x2b765b.style.background = _0x30373a;
    _0x2b765b.style.boxShadow = "none";
    const _0x35e397 = Boolean(_0x2390ae.dataset.hovered);
    const _0x57a85d = _0x1503fa.hudMode === "hidden" || _0x1503fa.hudMode === "warnings" && _0x32ac9a === "ok" && !_0x1503fa.syncing && !_0x1503fa.error;
    if (_0x57a85d && !_0x2b62ec && !_0x35e397 && !_0x7eb126) {
      _0x2390ae.style.opacity = "0";
      _0x2390ae.style.pointerEvents = "none";
      _0x2390ae.style.borderColor = _0x1f746b;
    } else {
      _0x2390ae.style.pointerEvents = "auto";
      _0x2390ae.style.opacity = _0x35e397 || _0x7eb126 || _0x57a85d && _0x2b62ec ? "0.96" : _0x419229;
      _0x2390ae.style.borderColor = _0x35e397 || _0x7eb126 ? "rgba(88, 213, 201, 0.45)" : _0x1f746b;
    }
    if (_0x2390ae.hasAttribute("title")) {
      _0x2390ae.removeAttribute("title");
    }
  }
  window.addEventListener("online", () => {
    _0x1503fa.online = true;
    _0x4dd461();
    if (_0x1503fa.autoFullSync && !_0x1503fa.fullCached && !_0x1503fa.syncing) {
      _0x4b4b4e({
        background: true
      }).catch(() => {});
    }
  });
  window.addEventListener("offline", () => {
    _0x1503fa.online = false;
    _0x4dd461();
  });
  if (window.__ssOomMetrics && typeof window.__ssOomMetrics.subscribe === "function") {
    window.__ssOomMetrics.subscribe(() => _0x3b02d4());
  } else {
    setInterval(_0x3b02d4, 1000);
  }
  function _0xcea14b(_0x285a11, _0x5e0418) {
    console.warn("[offline] " + _0x285a11 + " Continuing with network loading.", _0x5e0418 || "");
    return null;
  }
  async function _0x3023f3() {
    const _0x626f26 = await navigator.serviceWorker.register("./sw.js", {
      scope: "./",
      updateViaCache: "none"
    });
    if (!navigator.serviceWorker.controller) {
      await new Promise(_0xde2db3 => {
        let _0x4271ba;
        let _0x44d128 = false;
        function _0xa04270() {
          if (_0x44d128) {
            return;
          }
          _0x44d128 = true;
          clearTimeout(_0x4271ba);
          navigator.serviceWorker.removeEventListener("controllerchange", _0x1d19aa);
          _0xde2db3();
        }
        function _0x1d19aa() {
          if (navigator.serviceWorker.controller) {
            _0xa04270();
          }
        }
        navigator.serviceWorker.addEventListener("controllerchange", _0x1d19aa);
        _0x4271ba = setTimeout(_0xa04270, 2000);
        if (navigator.serviceWorker.controller) {
          _0xa04270();
        } else if (_0x626f26.active) {
          try {
            _0x626f26.active.postMessage({
              type: "CLAIM_CLIENT"
            });
          } catch {
            _0xa04270();
          }
        }
      });
    }
    return _0x626f26;
  }
  function _0x2f6ec6(_0x5ec06e, _0x90c934) {
    return new URL("meta/" + _0x90c934, _0x5ec06e).href;
  }
  async function _0x3dda00(_0x1e806a, _0x4cae01) {
    if (!_0x1e806a) {
      return null;
    }
    const _0x5341b8 = SSOfflineCore.validateManifest(await _0x1e806a.json(), window.location.href);
    if (_0x4cae01 !== undefined && _0x5341b8.version !== _0x4cae01) {
      throw new Error("Cached manifest version is inconsistent");
    }
    return _0x5341b8;
  }
  async function _0x374fdc(_0x428d85, _0x202c41, _0xf5e98f = 8000) {
    const _0x430493 = new AbortController();
    const _0x58b9bd = () => {
      try {
        _0x430493.abort(_0x202c41.reason);
      } catch {
        _0x430493.abort();
      }
    };
    if (_0x202c41) {
      if (_0x202c41.aborted) {
        _0x58b9bd();
      } else {
        _0x202c41.addEventListener("abort", _0x58b9bd, {
          once: true
        });
      }
    }
    const _0xeddf5d = setTimeout(() => {
      try {
        _0x430493.abort(new DOMException("Manifest fetch timeout", "TimeoutError"));
      } catch {
        _0x430493.abort();
      }
    }, _0xf5e98f);
    try {
      const _0x2f7001 = await fetch(_0x428d85, {
        cache: "reload",
        redirect: "error",
        credentials: "same-origin",
        headers: {
          "X-SS-Offline-Bypass": "1"
        },
        signal: _0x430493.signal
      });
      if (_0x2f7001.status !== 200) {
        if (_0x2f7001.body) {
          await _0x2f7001.body.cancel().catch(() => {});
        }
        throw new Error("Manifest HTTP status " + _0x2f7001.status);
      }
      return await _0x3dda00(_0x2f7001);
    } finally {
      clearTimeout(_0xeddf5d);
      if (_0x202c41) {
        _0x202c41.removeEventListener("abort", _0x58b9bd);
      }
    }
  }
  async function _0x2cf6e9(_0x1c9649) {
    let _0x75f646;
    try {
      return await _0x374fdc("offline-manifest.json", null, 8000);
    } catch (_0x51dd40) {
      _0x75f646 = _0x51dd40;
    }
    try {
      const _0x1523d0 = await caches.open(_0x1fa4da);
      const _0x509009 = await _0x1523d0.match(_0x2f6ec6(_0x1c9649, "active-version"));
      if (_0x509009) {
        const _0x1d11d9 = await _0x509009.json();
        if (_0x1d11d9 && typeof _0x1d11d9.version === "string" && _0x2166df.test(_0x1d11d9.version)) {
          const _0x5a5b4e = await _0x3dda00(await _0x1523d0.match(_0x2f6ec6(_0x1c9649, "manifests/" + _0x1d11d9.version)), _0x1d11d9.version);
          if (_0x5a5b4e) {
            return _0x5a5b4e;
          }
        }
      }
    } catch {}
    try {
      const _0x4192e9 = new URL("offline-manifest.json", _0x1c9649).href;
      for (const _0x564dea of await caches.keys()) {
        const _0xb4f9b4 = /^ss-offline-([a-f0-9]+)$/i.exec(_0x564dea);
        if (!_0xb4f9b4) {
          continue;
        }
        try {
          const _0x386c9a = await caches.open(_0x564dea);
          const _0x159660 = await _0x3dda00(await _0x386c9a.match(_0x4192e9), _0xb4f9b4[1]);
          if (_0x159660) {
            return _0x159660;
          }
        } catch {}
      }
    } catch {}
    const _0x567103 = new Error("Unable to load a shell manifest from network or cache.");
    _0x567103.cause = _0x75f646;
    throw _0x567103;
  }
  async function _0xed9b10(_0x2ac9df, _0x26a38f) {
    try {
      const _0xe9f0d3 = await _0x374fdc("offline-content-manifest.json", _0x26a38f || null, 8000);
      if (_0xe9f0d3 && _0xe9f0d3.scope === "engine-and-streaming-content") {
        return _0xe9f0d3;
      }
    } catch (_0x202680) {
      if (_0x26a38f && _0x26a38f.aborted) {
        throw _0x202680;
      }
    }
    try {
      const _0x3bd506 = await caches.open(_0x1fa4da);
      const _0x2acb46 = await _0x3bd506.match(_0x2f6ec6(_0x2ac9df, "content-manifest"));
      if (_0x2acb46) {
        const _0x395548 = await _0x3dda00(_0x2acb46);
        if (_0x395548 && _0x395548.scope === "engine-and-streaming-content") {
          return _0x395548;
        }
      }
    } catch {}
    return null;
  }
  function _0x789adb(_0xa1d3b9, _0x5254a7, _0x613add, _0x214a04 = 3000) {
    const _0x528975 = navigator.serviceWorker && navigator.serviceWorker.controller;
    if (!_0x528975) {
      return Promise.resolve({
        persisted: false,
        cohortChanged: false,
        priorServedVersion: null
      });
    }
    return new Promise(_0x59fa38 => {
      let _0x15cd3e;
      let _0x34e35 = false;
      function _0x9abbe1(_0x59cc24) {
        if (_0x34e35) {
          return;
        }
        _0x34e35 = true;
        clearTimeout(_0x15cd3e);
        navigator.serviceWorker.removeEventListener("message", _0x57f82a);
        _0x59fa38(_0x59cc24);
      }
      function _0x57f82a(_0x148933) {
        if (_0x148933.source && _0x148933.source !== _0x528975) {
          return;
        }
        const _0x485e1d = _0x148933.data;
        if (_0x485e1d && _0x485e1d.type === _0x5254a7 && _0x485e1d.version === _0x613add) {
          _0x9abbe1({
            persisted: _0x485e1d.persisted === true,
            contentAddressed: _0x485e1d.contentAddressed === true,
            reclaimsRetiredContent: _0x485e1d.reclaimsRetiredContent === true,
            reason: _0x485e1d.reason || null,
            timedOut: false,
            cohortChanged: _0x485e1d.cohortChanged === true,
            priorServedVersion: _0x485e1d.priorServedVersion || null
          });
        }
      }
      navigator.serviceWorker.addEventListener("message", _0x57f82a);
      _0x15cd3e = setTimeout(() => _0x9abbe1({
        persisted: false,
        reason: "timeout",
        timedOut: true,
        cohortChanged: false,
        priorServedVersion: null
      }), _0x214a04);
      try {
        _0x528975.postMessage(_0xa1d3b9);
      } catch {
        _0x9abbe1({
          persisted: false,
          cohortChanged: false,
          priorServedVersion: null
        });
      }
    });
  }
  function _0x3829d7(_0x137e40) {
    let _0x545a04 = document.querySelector("#ss-retry-container");
    if (!_0x545a04) {
      _0x545a04 = document.createElement("div");
      _0x545a04.id = "ss-retry-container";
      _0x545a04.style.marginTop = "12px";
      _0x545a04.style.textAlign = "center";
      (document.querySelector("#ss-boot-screen") || document.querySelector("#unity-loading-bar") || document.body).appendChild(_0x545a04);
    }
    _0x545a04.textContent = "";
    const _0x3fa449 = document.createElement("button");
    _0x3fa449.id = "ss-retry-btn";
    _0x3fa449.textContent = "Retry Shell Cache";
    Object.assign(_0x3fa449.style, {
      padding: "7px 14px",
      font: "12px ui-monospace, \"Cascadia Code\", Consolas, monospace",
      background: "rgba(88, 213, 201, 0.16)",
      color: "#e6edf3",
      border: "1px solid rgba(88, 213, 201, 0.5)",
      borderRadius: "6px",
      cursor: "pointer"
    });
    _0x3fa449.onclick = () => {
      _0x3fa449.disabled = true;
      _0x545a04.textContent = "";
      _0x137e40();
    };
    _0x545a04.appendChild(_0x3fa449);
  }
  async function _0x36794d() {
    if (!_0x1503fa.supported || !_0x4dd7ea) {
      return _0x1503fa;
    }
    const _0x539ba8 = await caches.open(_0x33c290);
    const _0xe4075b = await SSOfflineCore.verifyCache({
      cache: _0x539ba8,
      entries: _0x4dd7ea.entries,
      baseURL: window.location.href,
      contentAddressed: _0xd35e2f
    });
    const _0x164f24 = new Set(_0xe4075b.missing.map(_0xa63d9d => _0xa63d9d.path));
    _0x1503fa.engineCached = !_0x164f24.has("Build/w-pt.data.unityweb") && !_0x164f24.has("Build/w-pt.wasm.unityweb");
    _0x1503fa.contentCachedBytes = _0xe4075b.completedBytes;
    _0x1503fa.contentTotalBytes = _0x4dd7ea.totalBytes;
    _0x1503fa.contentCachedFiles = _0xe4075b.completedCount;
    _0x1503fa.contentTotalFiles = _0x4dd7ea.entries.length;
    _0x1c16d7();
    await _0x372435();
    _0x4dd461();
    return _0x1503fa;
  }
  async function _0x29292a() {
    if (!_0x1503fa.supported || !_0x4dd7ea || _0x1503fa.online === false || _0x451384 || _0x1503fa.paused) {
      return;
    }
    const _0x3559f6 = _0x4dd7ea.entries.filter(_0x168a78 => _0x168a78.path === "Build/w-pt.data.unityweb" || _0x168a78.path === "Build/w-pt.wasm.unityweb");
    if (!_0x3559f6.length) {
      return;
    }
    const _0x448851 = new AbortController();
    _0x359321 = _0x448851;
    try {
      const _0x45af92 = await caches.open(_0x33c290);
      const _0x5e6c29 = await SSOfflineCore.verifyCache({
        cache: _0x45af92,
        entries: _0x3559f6,
        baseURL: window.location.href,
        contentAddressed: _0xd35e2f
      });
      if (_0x5e6c29.missing.length && !_0x448851.signal.aborted && !_0x451384) {
        await SSOfflineCore.cacheAssets({
          cache: _0x45af92,
          entries: _0x3559f6,
          baseURL: window.location.href,
          contentAddressed: _0xd35e2f,
          concurrency: 2,
          maxRetries: 3,
          signal: _0x448851.signal
        });
      }
      if (!_0x448851.signal.aborted) {
        await _0x36794d();
      }
    } catch (_0x3b8558) {
      if (!_0x448851.signal.aborted) {
        console.warn("[offline] Post-boot engine cache warmup deferred:", _0x3b8558);
      }
    } finally {
      if (_0x359321 === _0x448851) {
        _0x359321 = null;
      }
    }
  }
  function _0x4b4b4e({
    background = false,
    concurrency: _0x166e4b
  } = {}) {
    if (!_0x1503fa.supported) {
      return Promise.reject(new Error("Offline CacheStorage is not available in this browser."));
    }
    if (_0x451384) {
      return _0x451384;
    }
    if (_0x359321) {
      try {
        _0x359321.abort(new DOMException("Superseded by full sync", "AbortError"));
      } catch {}
      _0x359321 = null;
    }
    const _0x48b2cc = new AbortController();
    _0x217d60 = _0x48b2cc;
    _0x1503fa.autoFullSync = true;
    _0x1503fa.paused = false;
    _0x1503fa.error = null;
    _0x1503fa.syncing = true;
    try {
      localStorage.setItem(_0x586d25, "1");
    } catch {}
    _0x4dd461();
    const _0x279c93 = _0x166e4b || (background ? 2 : window.unityInstance ? 3 : 4);
    let _0x5dac67 = null;
    _0x5dac67 = (async () => {
      try {
        if (!(await _0x650579(_0x18e05d))) {
          throw new Error("Content manifest is unavailable.");
        }
        if (_0x48b2cc.signal.aborted) {
          const _0x512cf6 = new Error("Aborted");
          _0x512cf6.name = "AbortError";
          throw _0x512cf6;
        }
        await _0x372435();
        if (Number.isFinite(_0x1503fa.storageQuotaBytes) && Number.isFinite(_0x1503fa.storageUsageBytes)) {
          const _0x5a463b = Math.max(0, _0x4dd7ea.totalBytes - _0x1503fa.contentCachedBytes);
          const _0x2b3971 = Math.max(0, _0x1503fa.storageQuotaBytes - _0x1503fa.storageUsageBytes);
          if (_0x2b3971 < _0x5a463b) {
            await _0x36794d();
            const _0x3338c9 = Math.max(0, _0x4dd7ea.totalBytes - _0x1503fa.contentCachedBytes);
            let _0xd91c47 = Math.max(0, _0x1503fa.storageQuotaBytes - _0x1503fa.storageUsageBytes);
            if (_0xd91c47 < _0x3338c9 && _0x8978ee && !_0x48b2cc.signal.aborted) {
              const _0x1b0f8e = _0x4dd7ea.version;
              const _0x126f1a = await _0x789adb({
                type: "PRUNE_RETIRED_CONTENT",
                version: _0x1b0f8e
              }, "PRUNE_RETIRED_CONTENT_ACK", _0x1b0f8e);
              if (_0x126f1a.persisted) {
                await _0x372435();
                _0xd91c47 = Math.max(0, _0x1503fa.storageQuotaBytes - _0x1503fa.storageUsageBytes);
              }
            }
            if (_0xd91c47 < _0x3338c9) {
              throw new Error("Insufficient browser storage quota (" + _0x45eef9(_0xd91c47) + " free, need " + _0x45eef9(_0x3338c9) + ").");
            }
          }
        }
        const _0x133dad = await caches.open(_0x33c290);
        let _0x346688 = 0;
        await SSOfflineCore.cacheAssets({
          cache: _0x133dad,
          entries: _0x4dd7ea.entries,
          baseURL: window.location.href,
          contentAddressed: _0xd35e2f,
          concurrency: _0x279c93,
          maxRetries: 3,
          signal: _0x48b2cc.signal,
          onProgress({
            completedBytes: _0x2df9c7,
            downloadedBytes: _0x4711c6,
            completedCount: _0x5ef6d7,
            totalCount: _0x22919e,
            path: _0xfe4b41
          }) {
            _0x1503fa.contentCachedBytes = _0x2df9c7;
            _0x1503fa.contentCachedFiles = _0x5ef6d7;
            _0x1503fa.contentTotalFiles = _0x22919e;
            _0x1503fa.activePath = _0xfe4b41;
            _0x1c16d7(_0x4711c6);
            const _0x4d144a = performance.now();
            if (_0x4d144a >= _0x346688) {
              _0x346688 = _0x4d144a + 100;
              _0x4dd461();
            }
          }
        });
        _0x1503fa.activePath = null;
        await _0x36794d();
        return Object.assign({}, _0x1503fa);
      } catch (_0x2e5de1) {
        const _0x3e6481 = _0x48b2cc.signal.aborted || _0x2e5de1 && _0x2e5de1.name === "AbortError";
        if (_0x3e6481) {
          _0x1503fa.paused = true;
          _0x1503fa.error = null;
        } else {
          _0x1503fa.error = String(_0x2e5de1 && _0x2e5de1.message || _0x2e5de1 || "Offline sync failed");
          console.warn("[offline] Full content sync stopped:", _0x2e5de1);
        }
        await _0x36794d().catch(() => {});
        if (!_0x3e6481) {
          throw _0x2e5de1;
        }
        return Object.assign({}, _0x1503fa);
      } finally {
        if (_0x217d60 === _0x48b2cc) {
          _0x217d60 = null;
        }
        if (_0x451384 === _0x5dac67) {
          _0x1503fa.syncing = false;
          _0x1503fa.activePath = null;
          _0x451384 = null;
        }
        _0x4dd461();
      }
    })();
    _0x451384 = _0x5dac67;
    return _0x5dac67;
  }
  function _0x2fd203() {
    _0x1503fa.autoFullSync = false;
    _0x1503fa.paused = true;
    try {
      localStorage.removeItem(_0x586d25);
    } catch {}
    if (_0x359321) {
      try {
        _0x359321.abort(new DOMException("Paused by user", "AbortError"));
      } catch {}
      _0x359321 = null;
    }
    if (_0x217d60) {
      try {
        _0x217d60.abort(new DOMException("Paused by user", "AbortError"));
      } catch {}
    }
    _0x4dd461();
  }
  async function _0x162168() {
    if (!_0x1503fa.supported) {
      return Object.assign({}, _0x1503fa);
    }
    _0x1503fa.error = null;
    if (_0x2def70) {
      const _0x3a14e8 = await caches.open("ss-offline-" + _0x2def70.version);
      const _0x22f0cb = await SSOfflineCore.verifyCache({
        cache: _0x3a14e8,
        entries: _0x2def70.entries,
        baseURL: window.location.href
      });
      _0x1503fa.shellCached = _0x22f0cb.missing.length === 0;
    }
    await _0x36794d();
    return Object.assign({}, _0x1503fa);
  }
  function _0x1b2eeb(_0x18ca7a) {
    if (!["compact", "detailed", "warnings", "hidden"].includes(_0x18ca7a)) {
      return;
    }
    _0x1503fa.hudMode = _0x18ca7a;
    try {
      localStorage.setItem(_0x13641a, _0x18ca7a);
    } catch {}
    _0x4dd461();
  }
  window.ssOffline = {
    getState: () => Object.assign({}, _0x1503fa),
    startFullSync: _0x11d1db => _0x4b4b4e(_0x11d1db || {}),
    pauseFullSync: _0x2fd203,
    verifyAll: _0x162168,
    setHudMode: _0x1b2eeb,
    subscribe(_0x51ed81) {
      if (typeof _0x51ed81 !== "function") {
        return () => {};
      }
      _0x3b4f00.add(_0x51ed81);
      try {
        _0x51ed81(Object.assign({}, _0x1503fa));
      } catch {}
      return () => _0x3b4f00.delete(_0x51ed81);
    }
  };
  function _0x650579(_0x4f3503, _0x5bb48f) {
    if (_0x460c8a) {
      return _0x460c8a;
    }
    if (!_0x4f3503) {
      return Promise.resolve(null);
    }
    _0x460c8a = (async () => {
      const _0x41ec4f = await (_0x5bb48f || _0xed9b10(_0x4f3503));
      if (!_0x41ec4f) {
        return null;
      }
      const _0xb2a13f = await _0x789adb({
        type: "PIN_CONTENT_MANIFEST",
        version: _0x41ec4f.version,
        manifest: _0x41ec4f
      }, "PIN_CONTENT_ACK", _0x41ec4f.version, 5000);
      _0xd35e2f = _0xb2a13f.persisted && _0xb2a13f.contentAddressed;
      _0x8978ee = _0xb2a13f.persisted && _0xb2a13f.reclaimsRetiredContent;
      _0x4dd7ea = _0x41ec4f;
      _0x1503fa.contentVersion = _0x41ec4f.version;
      _0x1503fa.contentTotalBytes = _0x41ec4f.totalBytes;
      _0x1503fa.contentTotalFiles = _0x41ec4f.entries.length;
      _0x1c16d7();
      _0x4dd461();
      return _0x41ec4f;
    })().catch(_0x21a3a1 => {
      console.warn("[offline] Content manifest binding failed:", _0x21a3a1);
      return null;
    }).then(_0x438179 => {
      if (!_0x438179) {
        _0x460c8a = null;
      }
      return _0x438179;
    });
    return _0x460c8a;
  }
  async function _0x38ffa6() {
    try {
      if (!_0x4dd7ea) {
        return;
      }
      await _0x36794d();
      let _0x5531cb = 0;
      while (!window.unityInstance && _0x5531cb < 90000) {
        await new Promise(_0x3bb5e2 => setTimeout(_0x3bb5e2, 1000));
        _0x5531cb += 1000;
      }
      await new Promise(_0x580d17 => setTimeout(_0x580d17, 2500));
      await _0x29292a();
      setInterval(() => {
        if (!_0x1503fa.syncing && !_0x1503fa.fullCached) {
          _0x36794d().catch(() => {});
        }
      }, 12000);
      if (_0x1503fa.autoFullSync && !_0x1503fa.fullCached && _0x1503fa.online) {
        _0x4b4b4e({
          background: true
        }).catch(() => {});
      }
    } catch (_0xbc952) {
      console.warn("[offline] Content-tier initialization warning:", _0xbc952);
    }
  }
  window.ssOfflineReady = async function _0x524acb() {
    if (window.__ssZombieCohortHealing) {
      return window.__ssZombieCohortHealing;
    }
    try {
      const _0x2eed23 = new URLSearchParams(window.location.search);
      if (window.location.pathname.toLowerCase().endsWith("/local.html") || _0x2eed23.get("offline") === "0" || _0x2eed23.get("sw") === "0") {
        return _0xcea14b("Offline caching disabled for this page.");
      }
    } catch {}
    _0x567928("CHECKING SHELL CACHE…", 0);
    try {
      if (!("serviceWorker" in navigator) || !("caches" in window) || !navigator.serviceWorker || !window.caches) {
        return _0xcea14b("Service Worker or CacheStorage support is unavailable.");
      }
    } catch (_0x5c9ee2) {
      return _0xcea14b("Browser storage or Service Worker access is restricted.", _0x5c9ee2);
    }
    let _0x26f454;
    try {
      _0x26f454 = await _0x3023f3();
    } catch (_0x5cfd98) {
      if (navigator.onLine !== false) {
        return _0xcea14b("Service Worker registration failed.", _0x5cfd98);
      }
      _0x567928("SHELL CACHE UNAVAILABLE", undefined);
      throw _0x5cfd98;
    }
    _0x1503fa.supported = true;
    try {
      if (navigator.storage && navigator.storage.persist) {
        _0x1503fa.persistedStorage = Boolean(await navigator.storage.persist());
      }
    } catch {}
    const _0x34c29d = _0x26f454.scope || SSOfflineCore.pageDirectoryURL(window.location.href).href;
    _0x18e05d = _0x34c29d;
    const _0x5a051c = _0xed9b10(_0x34c29d).catch(() => null);
    let _0x11cd81;
    try {
      _0x11cd81 = await _0x2cf6e9(_0x34c29d);
    } catch (_0xa74abf) {
      if (navigator.onLine !== false) {
        return _0xcea14b("No usable network or cached shell manifest is available.", _0xa74abf);
      }
      _0x567928("SHELL MANIFEST UNAVAILABLE", undefined);
      throw _0xa74abf;
    }
    _0x2def70 = _0x11cd81;
    _0x1503fa.shellVersion = _0x11cd81.version;
    _0x1503fa.shellBytes = _0x11cd81.totalBytes;
    _0x1503fa.shellFiles = _0x11cd81.entries.length;
    await _0x372435();
    let _0x19cef1;
    try {
      _0x19cef1 = await caches.open("ss-offline-" + _0x11cd81.version);
    } catch (_0xe4d45f) {
      if (navigator.onLine !== false) {
        return _0xcea14b("The shell cache cannot be opened.", _0xe4d45f);
      }
      _0x567928("SHELL CACHE UNAVAILABLE", undefined);
      throw _0xe4d45f;
    }
    const _0x447447 = new URL("offline-manifest.json", _0x34c29d).href;
    while (true) {
      try {
        const _0x329584 = await SSOfflineCore.verifyCache({
          cache: _0x19cef1,
          entries: _0x11cd81.entries,
          baseURL: window.location.href
        });
        if (_0x329584.missing.length) {
          await SSOfflineCore.cacheAssets({
            cache: _0x19cef1,
            entries: _0x11cd81.entries,
            baseURL: window.location.href,
            concurrency: 4,
            maxRetries: 3,
            onProgress: ({
              downloadedBytes: _0x16e524,
              totalBytes: _0xa66fd
            }) => {
              const _0xf4edef = _0xa66fd ? _0x16e524 / _0xa66fd * 100 : 100;
              const _0x2bc364 = (_0x16e524 / 1048576).toFixed(1);
              const _0x45937f = (_0xa66fd / 1048576).toFixed(1);
              _0x567928("PREPARING SHELL CACHE… " + _0xf4edef.toFixed(0) + "% (" + _0x2bc364 + " / " + _0x45937f + " MB)", _0xf4edef);
            }
          });
          continue;
        }
        await _0x19cef1.put(new Request(_0x447447), new Response(JSON.stringify(_0x11cd81), {
          headers: {
            "Content-Type": "application/json",
            "Cache-Control": "no-store"
          }
        }));
        break;
      } catch (_0x26e6da) {
        const _0x37abd9 = String(_0x26e6da && _0x26e6da.message || _0x26e6da || "");
        const _0x3a7b90 = /SHA-256 mismatch|incorrect byte length|exceeds expected size|HTML received for a non-HTML|Invalid asset response/i.test(_0x37abd9);
        if (!_0x3a7b90 && navigator.onLine !== false) {
          return _0xcea14b("Shell cache storage failed while online.", _0x26e6da);
        }
        console.warn("[offline] Shell caching paused or failed:", _0x26e6da);
        _0x567928(_0x3a7b90 ? "SHELL INTEGRITY CHECK FAILED" : "SHELL CACHE PAUSED / FAILED", undefined);
        await new Promise(_0x43f193 => _0x3829d7(_0x43f193));
      }
    }
    const _0x9960bd = await _0x789adb({
      type: "PIN_RELEASE",
      version: _0x11cd81.version,
      manifest: _0x11cd81
    }, "PIN_ACK", _0x11cd81.version, 3000);
    const _0x413297 = "ss-offline-cohort-reload";
    if (_0x9960bd.cohortChanged) {
      let _0x58cc32 = false;
      try {
        _0x58cc32 = sessionStorage.getItem(_0x413297) === _0x11cd81.version;
        if (!_0x58cc32) {
          sessionStorage.setItem(_0x413297, _0x11cd81.version);
        }
      } catch {}
      if (!_0x58cc32) {
        _0x567928("UPDATING SHELL RELEASE — RELOADING…", 100);
        window.location.reload();
        return await new Promise(() => {});
      }
    }
    try {
      sessionStorage.removeItem(_0x413297);
    } catch {}
    if (!_0x9960bd.persisted) {
      console.warn("[offline] Shell files are cached, but durable worker pinning was not confirmed.");
      if (navigator.onLine !== false && _0x9960bd.reason === "incomplete-or-unverified-shell") {
        try {
          await caches.delete("ss-offline-" + _0x11cd81.version);
        } catch {}
      }
    }
    _0x1503fa.shellCached = true;
    _0x1c16d7();
    _0x4dd461();
    await _0x650579(_0x34c29d, _0x5a051c);
    _0x38ffa6();
    _0x567928("SHELL CACHED — LAUNCHING…", 100);
    return _0x11cd81;
  }();
})();