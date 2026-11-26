
(function () {
  'use strict';

  if (window.__ssAnimTraceInstalled) {
    return;
  }
  window.__ssAnimTraceInstalled = true;
  const _0x1382ae = "ss_animtrace_v1";
  const _0x3c14f1 = 5000;
  const _0xd7f0e4 = 600;
  const _0x2a9bd5 = 1024;
  function _0x21a70c() {
    return Math.round(performance.now());
  }
  const _0x2f0cf8 = {
    log: console.log.bind(console),
    info: (console.info || console.log).bind(console),
    warn: (console.warn || console.log).bind(console),
    error: (console.error || console.log).bind(console),
    debug: (console.debug || console.log).bind(console)
  };
  const _0x213a46 = [];
  const _0x1775ce = [];
  const _0x166182 = [];
  const _0x581bd6 = [/FMOD returns error code \d+/, /Cannot create FMOD::Sound instance/, /Trying to get length of sound which is not loaded yet/, /SendMessage:\s.*not found/i];
  function _0x5a0447(_0x1568e5) {
    const _0x25292f = new WeakSet();
    let _0x243fea = "";
    let _0x8728cf = _0x2a9bd5;
    let _0x4accde = 64;
    let _0x5d8e2b = false;
    function _0x15d3ec(_0x180726) {
      const _0x39fde6 = Math.min(_0x180726.length, _0x8728cf);
      if (_0x39fde6) {
        _0x243fea += _0x180726.slice(0, _0x39fde6);
        _0x8728cf -= _0x39fde6;
      }
      if (_0x39fde6 < _0x180726.length) {
        _0x5d8e2b = true;
      }
    }
    function _0x12cb94(_0x33afc4, _0x5557ba) {
      const _0x4919bf = _0x33afc4.slice(0, _0x8728cf);
      if (_0x4919bf.length < _0x33afc4.length) {
        _0x5d8e2b = true;
      }
      _0x15d3ec(_0x5557ba ? JSON.stringify(_0x4919bf) : _0x4919bf);
    }
    function _0x566f9b(_0x4bf664, _0x1eab2f, _0x56f09f) {
      if (_0x8728cf <= 0) {
        _0x5d8e2b = true;
        return;
      }
      if (--_0x4accde < 0) {
        _0x15d3ec("[preview limit]");
        _0x5d8e2b = true;
        return;
      }
      if (_0x4bf664 === null) {
        return _0x15d3ec("null");
      }
      const _0x4a381a = typeof _0x4bf664;
      if (_0x4a381a === "string") {
        return _0x12cb94(_0x4bf664, _0x56f09f);
      }
      if (_0x4a381a === "undefined") {
        return _0x15d3ec("undefined");
      }
      if (_0x4a381a === "number" || _0x4a381a === "boolean") {
        return _0x15d3ec(String(_0x4bf664));
      }
      if (_0x4a381a === "bigint") {
        return _0x15d3ec("[BigInt]");
      }
      if (_0x4a381a === "symbol") {
        return _0x15d3ec("[Symbol]");
      }
      if (_0x4a381a === "function") {
        return _0x15d3ec("[Function]");
      }
      if (_0x4bf664 instanceof Error) {
        const _0x10f6ef = Object.getOwnPropertyDescriptor(_0x4bf664, "stack");
        const _0xbdbc0d = Object.getOwnPropertyDescriptor(_0x4bf664, "name");
        const _0x45feeb = Object.getOwnPropertyDescriptor(_0x4bf664, "message");
        const _0x3b68dc = _0x10f6ef && "value" in _0x10f6ef && typeof _0x10f6ef.value === "string" ? _0x10f6ef.value : "";
        const _0x1d2b7d = _0xbdbc0d && "value" in _0xbdbc0d && typeof _0xbdbc0d.value === "string" ? _0xbdbc0d.value : "Error";
        const _0x456e84 = _0x45feeb && "value" in _0x45feeb && typeof _0x45feeb.value === "string" ? _0x45feeb.value : "";
        const _0x49dc59 = _0x3b68dc || (_0x456e84 ? _0x1d2b7d + ": " + _0x456e84 : _0x1d2b7d);
        return _0x12cb94(_0x49dc59 || "[Error]", false);
      }
      if (ArrayBuffer.isView(_0x4bf664)) {
        return _0x15d3ec("[ArrayBufferView " + _0x4bf664.byteLength + " bytes]");
      }
      if (_0x4bf664 instanceof ArrayBuffer) {
        return _0x15d3ec("[ArrayBuffer " + _0x4bf664.byteLength + " bytes]");
      }
      if (_0x25292f.has(_0x4bf664)) {
        return _0x15d3ec("[Circular/seen]");
      }
      if (_0x1eab2f >= 3) {
        _0x15d3ec("[Object]");
        _0x5d8e2b = true;
        return;
      }
      _0x25292f.add(_0x4bf664);
      if (Array.isArray(_0x4bf664)) {
        _0x15d3ec("[");
        const _0x236979 = _0x4bf664.length;
        const _0x196c66 = Math.min(_0x236979, 12);
        for (let _0x5c0775 = 0; _0x5c0775 < _0x196c66 && _0x8728cf > 0; _0x5c0775++) {
          if (_0x5c0775) {
            _0x15d3ec(",");
          }
          const _0xc8ce1f = Object.getOwnPropertyDescriptor(_0x4bf664, String(_0x5c0775));
          if (!_0xc8ce1f) {
            _0x15d3ec("<empty>");
          } else if ("value" in _0xc8ce1f) {
            _0x566f9b(_0xc8ce1f.value, _0x1eab2f + 1, true);
          } else {
            _0x15d3ec("[Accessor]");
          }
        }
        if (_0x236979 > _0x196c66) {
          _0x15d3ec(",…");
          _0x5d8e2b = true;
        }
        _0x15d3ec("]");
        return;
      }
      _0x15d3ec("{");
      let _0x5db04d = 0;
      let _0x4c0852 = 0;
      for (const _0x23e862 in _0x4bf664) {
        if (++_0x4c0852 > 24 || _0x5db04d >= 12 || _0x8728cf <= 0) {
          _0x15d3ec(_0x5db04d ? ",…" : "…");
          _0x5d8e2b = true;
          break;
        }
        if (!Object.prototype.hasOwnProperty.call(_0x4bf664, _0x23e862)) {
          continue;
        }
        if (_0x5db04d++) {
          _0x15d3ec(",");
        }
        if (_0x23e862.length > 80) {
          _0x5d8e2b = true;
        }
        _0x15d3ec(JSON.stringify(_0x23e862.slice(0, 80)));
        _0x15d3ec(":");
        const _0xbca78 = Object.getOwnPropertyDescriptor(_0x4bf664, _0x23e862);
        if (!_0xbca78) {
          _0x15d3ec("[Unavailable]");
        } else if ("value" in _0xbca78) {
          _0x566f9b(_0xbca78.value, _0x1eab2f + 1, true);
        } else {
          _0x15d3ec("[Accessor]");
        }
      }
      _0x15d3ec("}");
    }
    try {
      _0x566f9b(_0x1568e5, 0, false);
    } catch (_0x19d956) {
      _0x15d3ec("<unstringifiable>");
    }
    const _0x114f2c = "…[truncated]";
    if (_0x5d8e2b) {
      return _0x243fea.slice(0, _0x2a9bd5 - _0x114f2c.length) + _0x114f2c;
    } else {
      return _0x243fea;
    }
  }
  let _0x29b506 = false;
  function _0x54d978(_0x4c45ed, _0xd1f798) {
    if (_0x29b506) {
      return;
    }
    _0x29b506 = true;
    try {
      _0x23a42c(_0x4c45ed, _0xd1f798);
    } finally {
      _0x29b506 = false;
    }
  }
  function _0x23a42c(_0x2aefef, _0x141081) {
    let _0x19911c = "";
    let _0x2b0b33 = false;
    try {
      const _0x717f9 = Math.max(0, Number(_0x141081 && _0x141081.length) || 0);
      const _0x13d222 = Math.min(_0x717f9, 16);
      for (let _0xd41fc3 = 0; _0xd41fc3 < _0x13d222; _0xd41fc3++) {
        const _0x41d6f7 = (_0xd41fc3 ? " " : "") + _0x5a0447(_0x141081[_0xd41fc3]);
        const _0x25fe9f = _0x2a9bd5 - _0x19911c.length;
        if (_0x41d6f7.length > _0x25fe9f) {
          _0x19911c += _0x41d6f7.slice(0, Math.max(0, _0x25fe9f));
          _0x2b0b33 = true;
          break;
        }
        _0x19911c += _0x41d6f7;
      }
      if (_0x717f9 > _0x13d222) {
        _0x2b0b33 = true;
      }
    } catch (_0x264983) {
      _0x19911c = "<unstringifiable>";
    }
    if (_0x2b0b33) {
      const _0x9272b3 = "…[truncated]";
      _0x19911c = _0x19911c.slice(0, _0x2a9bd5 - _0x9272b3.length) + _0x9272b3;
    }
    for (let _0x3a7d5e = 0; _0x3a7d5e < _0x581bd6.length; _0x3a7d5e++) {
      if (_0x581bd6[_0x3a7d5e].test(_0x19911c)) {
        return;
      }
    }
    const _0x1b7298 = _0x21a70c();
    const _0x5566f8 = _0x213a46[_0x213a46.length - 1];
    if (_0x5566f8 && _0x5566f8.level === _0x2aefef && _0x5566f8.text === _0x19911c) {
      _0x5566f8.count++;
      _0x5566f8.lastT = _0x1b7298;
      return;
    }
    _0x213a46.push({
      t: _0x1b7298,
      lastT: _0x1b7298,
      level: _0x2aefef,
      text: _0x19911c,
      count: 1
    });
    if (_0x213a46.length > _0x3c14f1) {
      _0x213a46.shift();
    }
  }
  ["log", "info", "warn", "error", "debug"].forEach(function (_0x2cc888) {
    console[_0x2cc888] = function () {
      try {
        _0x54d978(_0x2cc888, arguments);
      } catch (_0xe67ee2) {}
      return _0x2f0cf8[_0x2cc888].apply(console, arguments);
    };
  });
  window.addEventListener("error", function (_0x58db19) {
    const _0x51c400 = _0x58db19 && (_0x58db19.message || _0x58db19.error && (_0x58db19.error.stack || _0x58db19.error.message)) || "error";
    const _0x5a257c = _0x58db19 && _0x58db19.filename ? " @" + String(_0x58db19.filename).slice(0, 256) + ":" + _0x58db19.lineno : "";
    _0x54d978("uncaught", [_0x5a0447(_0x51c400) + _0x5a257c]);
  });
  window.addEventListener("unhandledrejection", function (_0x3a4c23) {
    const _0x357823 = _0x3a4c23 && _0x3a4c23.reason;
    _0x54d978("rejection", [_0x357823]);
  });
  (function _0x44ef8f(_0x301d6f) {
    const _0x20d1de = performance.now();
    if (_0x301d6f != null) {
      _0x166182.push({
        t: Math.round(_0x20d1de),
        dt: Math.round((_0x20d1de - _0x301d6f) * 100) / 100
      });
      if (_0x166182.length > _0xd7f0e4) {
        _0x166182.shift();
      }
    }
    requestAnimationFrame(function () {
      _0x44ef8f(_0x20d1de);
    });
  })(null);
  function _0x47e333(_0x263a0f) {
    _0x263a0f = String(_0x263a0f == null ? "" : _0x263a0f).slice(0, 160);
    const _0x44c407 = {
      t: _0x21a70c(),
      label: _0x263a0f
    };
    _0x1775ce.push(_0x44c407);
    while (_0x1775ce.length > 200) {
      _0x1775ce.shift();
    }
    _0x54d978("MARK", ["===== " + _0x263a0f + " ====="]);
    _0x31d6a8();
    _0x2f0cf8.log("[anim-trace] MARK " + _0x263a0f + " @" + _0x44c407.t + "ms");
  }
  function _0x31d6a8() {
    try {
      localStorage.setItem(_0x1382ae, JSON.stringify({
        startedAtIso: new Date().toISOString(),
        markers: _0x1775ce,
        ring: _0x213a46.slice(-1500),
        frames: _0x166182.slice(-_0xd7f0e4)
      }));
    } catch (_0x5e742a) {}
  }
  function _0x1f0970(_0x1def87) {
    const _0x5b0fcd = _0x1def87.count > 1 ? "  x" + _0x1def87.count + " (" + _0x1def87.t + "→" + _0x1def87.lastT + "ms)" : "  (" + _0x1def87.t + "ms)";
    return "  [" + _0x1def87.level + "]" + _0x5b0fcd + "  " + _0x1def87.text;
  }
  function _0x44921b(_0x200ed8, _0x1ef344) {
    const _0x38974c = _0x166182.filter(function (_0x3a6ee4) {
      return _0x3a6ee4.t >= _0x200ed8 && _0x3a6ee4.t <= _0x1ef344;
    });
    if (!_0x38974c.length) {
      return "  (no frame samples in window)";
    }
    let _0x3ee9c3 = 0;
    let _0x433af1 = 0;
    _0x38974c.forEach(function (_0x446d1f) {
      _0x3ee9c3 = Math.max(_0x3ee9c3, _0x446d1f.dt);
      _0x433af1 += _0x446d1f.dt;
    });
    return "  frames=" + _0x38974c.length + " avgDt=" + Math.round(_0x433af1 / _0x38974c.length * 100) / 100 + "ms maxDt=" + _0x3ee9c3 + "ms" + (_0x3ee9c3 > 50 ? "  <-- STALL SPIKE" : "  (steady)");
  }
  function _0x5e053() {
    const _0x47e1c0 = [];
    _0x47e1c0.push("=== SILKSONG BIND-ANIM TRACE ===");
    _0x47e1c0.push("built   : " + new Date().toISOString());
    _0x47e1c0.push("markers : " + _0x1775ce.length + "   consoleRows: " + _0x213a46.length + "   frameSamples: " + _0x166182.length);
    _0x47e1c0.push("");
    _0x47e1c0.push("MARKERS:");
    if (!_0x1775ce.length) {
      _0x47e1c0.push("  (none — use __ssAnimTrace.mark(label) to bracket a window)");
    }
    _0x1775ce.forEach(function (_0x3f75fc) {
      _0x47e1c0.push("  +" + _0x3f75fc.t + "ms  " + _0x3f75fc.label);
    });
    _0x47e1c0.push("");
    if (_0x1775ce.length >= 2) {
      _0x47e1c0.push("WINDOW ANALYSIS (between consecutive markers):");
      for (let _0x4317af = 0; _0x4317af < _0x1775ce.length - 1; _0x4317af++) {
        const _0x41cffa = _0x1775ce[_0x4317af];
        const _0x59fa58 = _0x1775ce[_0x4317af + 1];
        _0x47e1c0.push("  ── " + _0x41cffa.label + " → " + _0x59fa58.label + "  [" + _0x41cffa.t + "→" + _0x59fa58.t + "ms, " + (_0x59fa58.t - _0x41cffa.t) + "ms] ──");
        _0x47e1c0.push("  " + _0x44921b(_0x41cffa.t, _0x59fa58.t).trim());
        const _0x594a7b = _0x213a46.filter(function (_0x1b47f6) {
          return _0x1b47f6.lastT >= _0x41cffa.t && _0x1b47f6.t <= _0x59fa58.t;
        });
        if (!_0x594a7b.length) {
          _0x47e1c0.push("    (no console output recorded in this window)");
        } else {
          _0x594a7b.slice().sort(function (_0x17609a, _0x533d01) {
            return _0x533d01.count - _0x17609a.count;
          }).slice(0, 15).forEach(function (_0x45fd9c) {
            _0x47e1c0.push("  " + _0x1f0970(_0x45fd9c).trim());
          });
        }
        _0x47e1c0.push("");
      }
    }
    _0x47e1c0.push("FULL CONSOLE LOG (consecutive dups collapsed to xN):");
    _0x213a46.forEach(function (_0x27d51e) {
      _0x47e1c0.push(_0x1f0970(_0x27d51e));
    });
    return _0x47e1c0.join("\n");
  }
  function _0x225a7b(_0x3fc5c1, _0xfd38f5, _0x353d79) {
    const _0x3d2490 = new Blob([_0xfd38f5], {
      type: _0x353d79
    });
    const _0xdfb8f = document.createElement("a");
    const _0x1d2b24 = URL.createObjectURL(_0x3d2490);
    try {
      _0xdfb8f.href = _0x1d2b24;
      _0xdfb8f.download = _0x3fc5c1;
      (document.body || document.documentElement).appendChild(_0xdfb8f);
      _0xdfb8f.click();
    } finally {
      _0xdfb8f.remove();
      setTimeout(function () {
        try {
          URL.revokeObjectURL(_0x1d2b24);
        } catch (_0x4b0a43) {}
      }, 60000);
    }
  }
  window.ssAnimReport = function () {
    const _0x1cc9f0 = _0x5e053();
    _0x2f0cf8.log(_0x1cc9f0);
    const _0x1bfa26 = "anim-" + _0x21a70c();
    _0x225a7b("silksong-" + _0x1bfa26 + ".txt", _0x1cc9f0, "text/plain");
    _0x225a7b("silksong-" + _0x1bfa26 + ".json", JSON.stringify({
      markers: _0x1775ce,
      ring: _0x213a46,
      frames: _0x166182
    }, null, 1), "application/json");
    return "downloaded " + _0x1bfa26 + " (.txt + .json)";
  };
  window.ssAnimClear = function () {
    _0x213a46.length = 0;
    _0x1775ce.length = 0;
    _0x166182.length = 0;
    try {
      localStorage.removeItem(_0x1382ae);
    } catch (_0x397e1b) {}
    _0x2f0cf8.log("[anim-trace] cleared");
  };
  function _0x1cebbe() {
    return Boolean(window.SS_DEVTOOLS_ENABLED === true || typeof location !== "undefined" && /[?&]devtools=1(?:&|$)/.test(location.search || ""));
  }
  function _0x2f4865(_0x554052) {
    const _0x472ab4 = "devtools disabled (add ?devtools=1)";
    _0x54d978(_0x554052, ["REFUSED: " + _0x472ab4]);
    _0x31d6a8();
    _0x2f0cf8.warn("[anim-trace] " + _0x554052 + " refused: " + _0x472ab4);
    return _0x472ab4;
  }
  function _0x519d5a() {
    try {
      const _0x44b548 = window.unityInstance && window.unityInstance.Module || window.Module;
      const _0x53f7f8 = _0x44b548 && _0x44b548.__unityIdbfsMount && _0x44b548.__unityIdbfsMount.mount;
      return Boolean(window.__ssSaveImporting > 0 || _0x53f7f8 && (_0x53f7f8.idbPersistState || _0x53f7f8.syncing));
    } catch (_0x450f75) {
      return false;
    }
  }
  const _0x2372b6 = ["Crest Get Shrine"];
  function _0x350a4a(_0xed90e0) {
    if (!_0x1cebbe()) {
      return _0x2f4865("NUDGE");
    }
    _0xed90e0 = _0xed90e0 || "FINISHED";
    const _0x9e13ec = window.unityInstance;
    if (!_0x9e13ec || !_0x9e13ec.SendMessage) {
      _0x2f0cf8.warn("[anim-trace] no unityInstance.SendMessage — cannot nudge");
      _0x54d978("NUDGE", ["nudge FAILED: no SendMessage bridge"]);
      _0x31d6a8();
      return "no SendMessage";
    }
    if (_0x519d5a()) {
      _0x54d978("NUDGE", ["nudge SKIPPED: save flushing, try again"]);
      _0x31d6a8();
      return "save flushing — try again";
    }
    let _0x5da994 = 0;
    _0x2372b6.forEach(function (_0x3f0ba9) {
      try {
        _0x9e13ec.SendMessage(_0x3f0ba9, "SendEvent", _0xed90e0);
        _0x5da994++;
      } catch (_0x3a3e6a) {}
    });
    _0x54d978("NUDGE", ["SendEvent('" + _0xed90e0 + "') broadcast to " + _0x5da994 + "/" + _0x2372b6.length + " hosts"]);
    _0x31d6a8();
    _0x2f0cf8.log("[anim-trace] nudge SendEvent('" + _0xed90e0 + "') -> " + _0x5da994 + " hosts");
    return "nudged " + _0x5da994 + " hosts with " + _0xed90e0;
  }
  window.ssNudge = _0x350a4a;
  const _0x292411 = ["Spinner Boss"];
  const _0x56e949 = ["FINISHED", "BIND"];
  function _0x5b9973() {
    if (!_0x1cebbe()) {
      return _0x2f4865("WIDOW-NUDGE");
    }
    const _0x3701e9 = window.unityInstance;
    if (!_0x3701e9 || !_0x3701e9.SendMessage) {
      _0x2f0cf8.warn("[anim-trace] no unityInstance.SendMessage — cannot widow-nudge");
      _0x54d978("WIDOW-NUDGE", ["widow nudge FAILED: no SendMessage bridge"]);
      _0x31d6a8();
      return "no SendMessage";
    }
    if (_0x519d5a()) {
      _0x54d978("WIDOW-NUDGE", ["widow nudge SKIPPED: save flushing, try again"]);
      _0x31d6a8();
      return "save flushing — try again";
    }
    let _0x13501e = 0;
    _0x56e949.forEach(function (_0x2bffba) {
      _0x292411.forEach(function (_0x5b19a8) {
        try {
          _0x3701e9.SendMessage(_0x5b19a8, "SendEvent", _0x2bffba);
          _0x13501e++;
        } catch (_0x55f542) {}
      });
    });
    _0x54d978("WIDOW-NUDGE", ["SendEvent FINISHED-then-BIND to " + _0x13501e + "/" + _0x292411.length * _0x56e949.length + " widow targets"]);
    _0x47e333("Widow recovery click (" + _0x13501e + " calls)");
    _0x31d6a8();
    _0x2f0cf8.log("[anim-trace] widow nudge FINISHED-then-BIND -> " + _0x13501e + " calls");
    return "widow nudged (" + _0x13501e + " calls)";
  }
  window.ssWidowNudge = _0x5b9973;
  const _0x465b88 = ["Death Sequence"];
  const _0x120b25 = ["FINISHED", "BIND"];
  function _0x4103e5() {
    if (!_0x1cebbe()) {
      return _0x2f4865("GMS-NUDGE");
    }
    const _0x370905 = window.unityInstance;
    if (!_0x370905 || !_0x370905.SendMessage) {
      _0x2f0cf8.warn("[anim-trace] no unityInstance.SendMessage — cannot gms-nudge");
      _0x54d978("GMS-NUDGE", ["gms nudge FAILED: no SendMessage bridge"]);
      _0x31d6a8();
      return "no SendMessage";
    }
    if (_0x519d5a()) {
      _0x54d978("GMS-NUDGE", ["gms nudge SKIPPED: save flushing, try again"]);
      _0x31d6a8();
      return "save flushing — try again";
    }
    let _0x8ac8ce = 0;
    _0x120b25.forEach(function (_0x30bb3f) {
      _0x465b88.forEach(function (_0x3d8060) {
        try {
          _0x370905.SendMessage(_0x3d8060, "SendEvent", _0x30bb3f);
          _0x8ac8ce++;
        } catch (_0x4f9dec) {}
      });
    });
    _0x54d978("GMS-NUDGE", ["SendEvent FINISHED-then-BIND to " + _0x8ac8ce + "/" + _0x465b88.length * _0x120b25.length + " gms targets"]);
    _0x47e333("GMS recovery click (" + _0x8ac8ce + " calls)");
    _0x31d6a8();
    _0x2f0cf8.log("[anim-trace] gms nudge FINISHED-then-BIND -> " + _0x8ac8ce + " calls");
    return "gms nudged (" + _0x8ac8ce + " calls)";
  }
  window.ssGmsNudge = _0x4103e5;
  window.ssSpoolWatchdog = function () {
    return "off";
  };
  const _0x4354cf = {
    mark: _0x47e333,
    mirror: _0x31d6a8,
    push: _0x54d978,
    buildReport: _0x5e053,
    report: _0x5e053,
    downloadReport: window.ssAnimReport,
    clear: window.ssAnimClear,
    ring: _0x213a46,
    markers: _0x1775ce,
    frames: _0x166182,
    saveFlushing: _0x519d5a,
    nudge: _0x350a4a,
    widowNudge: _0x5b9973,
    gmsNudge: _0x4103e5
  };
  if (window.__ssAnimTrace == null) {
    window.__ssAnimTrace = _0x4354cf;
  } else if (typeof window.__ssAnimTrace === "object" || typeof window.__ssAnimTrace === "function") {
    Object.keys(_0x4354cf).forEach(function (_0x3a85dc) {
      if (!(_0x3a85dc in window.__ssAnimTrace) || _0x3a85dc === "nudge" || _0x3a85dc === "widowNudge" || _0x3a85dc === "gmsNudge") {
        window.__ssAnimTrace[_0x3a85dc] = _0x4354cf[_0x3a85dc];
      }
    });
  }
  _0x2f0cf8.log("[anim-trace] armed. Spool uses natural completion; automatic Spool nudges retired. Console API: ssAnimReport() / ssAnimClear() / ssNudge('FINISHED') / ssWidowNudge() / ssGmsNudge() / ssSpoolWatchdog(false). Manual ceremony controls require ?devtools=1.");
})();