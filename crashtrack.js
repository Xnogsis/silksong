
(function () {
  'use strict';

  if (window.__ssCrashtrackInstalled) {
    return;
  }
  window.__ssCrashtrackInstalled = true;
  const _0x2aefdc = 4278190080;
  const _0xf681f2 = 2147483648;
  const _0x2652a7 = "ss_crashtrack_v2";
  const _0x580390 = _0x2652a7 + ":active:";
  const _0x4d2d32 = 600;
  const _0x4e5e9a = 240;
  const _0x25b4e9 = 200;
  const _0x357e83 = 64;
  const _0x4bca6 = 1000;
  const _0x1285dd = 1500;
  const _0x348ea4 = 8472564;
  const _0x36b344 = 10109112;
  const _0x1c0949 = 10109116;
  const _0x5b21e5 = 10109128;
  const _0x418894 = 10109408;
  const _0x5b3aac = 10109536;
  const _0x4a7725 = 10430724;
  const _0x59aec6 = 10463492;
  const _0x4f848b = 10463508;
  const _0x5e3b14 = 22158;
  const _0x1b00de = 22159;
  const _0x48e02f = 11572960;
  function _0x1b1848(_0x49ceae) {
    return Math.round(_0x49ceae / 1048576 * 10) / 10;
  }
  function _0x8e2f27(_0x23b1d7, _0x4eb25b) {
    if (_0x4eb25b > 0) {
      return Math.round(_0x23b1d7 / _0x4eb25b * 1000) / 10;
    } else {
      return 0;
    }
  }
  function _0x595b85() {
    return Math.round(performance.now());
  }
  let _0xfdeb70;
  try {
    _0xfdeb70 = JSON.parse(localStorage.getItem(_0x2652a7) || "null");
  } catch (_0x25dbac) {
    _0xfdeb70 = null;
  }
  const _0x18660b = {
    startedAtIso: new Date().toISOString(),
    ua: navigator.userAgent,
    deviceMemoryGB: navigator.deviceMemory || null,
    cores: navigator.hardwareConcurrency || null,
    heapMaxMB: _0x1b1848(_0x2aefdc),
    samples: [],
    hires: [],
    saveEvents: [],
    events: [],
    peakMB: 0,
    minOomLeftPct: null,
    endedReason: null,
    sessionId: Math.random().toString(36).slice(2) + "-" + Date.now()
  };
  let _0x5e584e = null;
  if (_0xfdeb70 && _0xfdeb70.endedReason == null && (_0xfdeb70.samples || []).length > 0) {
    _0x5e584e = _0xfdeb70;
  }
  const _0x597bb3 = _0x18660b;
  const _0x3d9869 = navigator.locks;
  let _0x3e04e6 = null;
  let _0x505fbf = 0;
  let _0x357957 = 0;
  let _0x5ce316 = null;
  let _0x2fc970 = 0;
  let _0x333f24 = 0;
  let _0x7efe6c = null;
  function _0x364f9f() {
    if (!_0x3d9869 || _0x3e04e6) {
      return;
    }
    const _0x26b952 = ++_0x505fbf;
    _0x3d9869.request(_0x580390 + _0x597bb3.sessionId, function () {
      if (_0x26b952 !== _0x505fbf || _0x597bb3.endedReason) {
        return;
      }
      return new Promise(function (_0xe4256f) {
        _0x3e04e6 = _0xe4256f;
      });
    }).catch(function () {});
  }
  function _0x738c06() {
    _0x505fbf++;
    if (!_0x3e04e6) {
      return;
    }
    const _0x4d6128 = _0x3e04e6;
    _0x3e04e6 = null;
    _0x4d6128();
  }
  function _0x390181() {
    try {
      return window.unityInstance && window.unityInstance.Module || window.Module || null;
    } catch (_0x35eb7d) {
      return null;
    }
  }
  function _0x2c1f40(_0x45f724) {
    try {
      if (!_0x45f724) {
        return null;
      }
      if (_0x45f724.wasmMemory && _0x45f724.wasmMemory.buffer && _0x45f724.wasmMemory.buffer.byteLength > 0) {
        return _0x45f724.wasmMemory.buffer;
      }
      if (_0x45f724.HEAPU8 && _0x45f724.HEAPU8.buffer && _0x45f724.HEAPU8.buffer.byteLength > 0) {
        return _0x45f724.HEAPU8.buffer;
      }
    } catch (_0x3ce175) {}
    return null;
  }
  function _0x2f5bd7() {
    const _0x232d75 = _0x2c1f40(_0x390181());
    if (_0x232d75) {
      return _0x232d75.byteLength;
    } else {
      return 0;
    }
  }
  function _0x2f1940(_0x5df95e, _0x1bfaff) {
    let _0x116bcf = 0;
    let _0x1a0317 = 0;
    const _0x4b5fd9 = new Set();
    const _0x486fa0 = [];
    for (let _0x32e878 = 0; _0x32e878 < 32; _0x32e878++) {
      const _0x1e6362 = _0x5df95e.getUint32(_0x418894 + _0x32e878 * 4, true);
      if (_0x1e6362 !== 0) {
        _0x486fa0.push(_0x1e6362);
      }
    }
    let _0x56d3bb = 0;
    while (_0x486fa0.length > 0 && _0x56d3bb < 256) {
      const _0x262882 = _0x486fa0.pop() >>> 0;
      _0x56d3bb++;
      if (_0x262882 < _0x48e02f || (_0x262882 & 3) !== 0 || _0x262882 + 24 > _0x1bfaff) {
        continue;
      }
      if (_0x4b5fd9.has(_0x262882)) {
        continue;
      }
      _0x4b5fd9.add(_0x262882);
      const _0x12141a = _0x5df95e.getUint32(_0x262882 + 4, true);
      if ((_0x12141a & 2) !== 0) {
        continue;
      }
      const _0x4693af = (_0x12141a & -8) >>> 0;
      if (_0x4693af < 256 || _0x262882 + _0x4693af > _0x1bfaff) {
        continue;
      }
      _0x1a0317 += _0x4693af;
      if (_0x4693af > _0x116bcf) {
        _0x116bcf = _0x4693af;
      }
      const _0x2c652f = _0x5df95e.getUint32(_0x262882 + 16, true);
      const _0x1e1fcf = _0x5df95e.getUint32(_0x262882 + 20, true);
      if (_0x2c652f !== 0 && !_0x4b5fd9.has(_0x2c652f)) {
        _0x486fa0.push(_0x2c652f);
      }
      if (_0x1e1fcf !== 0 && !_0x4b5fd9.has(_0x1e1fcf)) {
        _0x486fa0.push(_0x1e1fcf);
      }
    }
    return {
      largest: _0x116bcf,
      totalFree: Math.min(_0x1bfaff, _0x1a0317)
    };
  }
  function _0xf72e81(_0x275d35 = true) {
    const _0x9a90dd = window.unityInstance || null;
    const _0x5d613c = _0x390181();
    let _0x2dcb21 = _0x2c1f40(_0x5d613c);
    const _0x20b5f5 = _0x2dcb21 ? _0x2dcb21.byteLength : 0;
    if (!_0x20b5f5) {
      const _0x142410 = {
        ready: false,
        status: "booting",
        level: "ok",
        sampledAtMs: _0x595b85(),
        oomLeftPct: null,
        committedLeftPct: 100,
        heapMaxBytes: _0x2aefdc,
        heapMaxMB: _0x1b1848(_0x2aefdc),
        committedBytes: 0,
        committedMB: 0,
        reusableFreeBytes: _0x2aefdc,
        reusableFreeMB: _0x1b1848(_0x2aefdc),
        chargedBytes: 0,
        chargedMB: 0,
        linearAboveBreakBytes: _0x2aefdc,
        linearAboveBreakMB: _0x1b1848(_0x2aefdc),
        dlmallocFreeBytes: 0,
        dlmallocFreeMB: 0,
        unityUnusedReservedBytes: 0,
        unityUnusedReservedMB: 0,
        unityTotalReservedMB: 0,
        boehmHeapMB: null,
        boehmFreeMB: null,
        largestContiguousBytes: _0x2aefdc,
        largestContiguousMB: _0x1b1848(_0x2aefdc),
        jsUsedMB: null,
        jsLimitMB: null,
        jsHeadroomPct: null,
        fps: _0x333f24,
        layoutVerified: false,
        accountingSource: "pre-boot"
      };
      _0x7efe6c = _0x142410;
      return _0x142410;
    }
    let _0x361ad8 = null;
    if (_0x275d35 && _0x9a90dd && typeof _0x9a90dd.GetMetricsInfo === "function") {
      try {
        _0x361ad8 = _0x9a90dd.GetMetricsInfo();
      } catch (_0xc493fa) {
        _0x361ad8 = null;
      }
    }
    const _0x128c11 = Boolean(_0x361ad8 && Number.isFinite(_0x361ad8.totalWASMHeapSize) && Number.isFinite(_0x361ad8.usedWASMHeapSize) && _0x361ad8.totalWASMHeapSize > 0 && _0x361ad8.usedWASMHeapSize >= 0 && _0x361ad8.usedWASMHeapSize <= _0x361ad8.totalWASMHeapSize && _0x361ad8.totalWASMHeapSize <= _0x2aefdc);
    _0x2dcb21 = _0x2c1f40(_0x5d613c);
    const _0x222f54 = _0x2dcb21 ? _0x2dcb21.byteLength : _0x20b5f5;
    let _0x1f991a = false;
    let _0x41a22e = false;
    let _0x446eed = 0;
    let _0xe7bf37 = 0;
    let _0x33d1d5 = 0;
    let _0x91e81c = 0;
    let _0x52b806 = 0;
    let _0xee460 = 0;
    let _0x15c41a = 0;
    let _0x1c8626 = 0;
    let _0x50d4f7 = null;
    if (_0x2dcb21 && _0x222f54 >= 10500000 && _0x222f54 <= _0x2aefdc) {
      try {
        _0x50d4f7 = new DataView(_0x2dcb21);
        _0x446eed = _0x50d4f7.getUint32(_0x348ea4, true);
        _0xe7bf37 = _0x50d4f7.getUint32(_0x36b344, true);
        _0x33d1d5 = _0x50d4f7.getUint32(_0x1c0949, true);
        _0x91e81c = _0x50d4f7.getUint32(_0x5b21e5, true);
        _0x52b806 = _0x50d4f7.getUint32(_0x5b3aac, true);
        _0xee460 = _0x50d4f7.getUint32(_0x4a7725, true);
        _0x15c41a = _0x50d4f7.getUint32(_0x59aec6, true);
        _0x1c8626 = _0x50d4f7.getUint32(_0x4f848b, true);
        const _0x21b1d7 = !_0x128c11 || Math.abs(_0x361ad8.totalWASMHeapSize - _0x222f54) <= 67108864 && _0x361ad8.usedWASMHeapSize <= _0x446eed + 65536 && _0x446eed - _0x361ad8.usedWASMHeapSize + 65536 >= _0x33d1d5;
        const _0x4415b0 = _0x33d1d5 === 0 || _0x91e81c >= _0x48e02f && (_0x91e81c & 3) === 0 && _0x91e81c + _0x33d1d5 <= _0x446eed;
        _0x1f991a = _0x446eed >= _0x48e02f && _0x446eed <= _0x222f54 && _0x4415b0 && _0xe7bf37 <= _0x446eed && _0x52b806 <= _0x222f54 && _0x21b1d7;
        _0x41a22e = _0x1f991a && _0x15c41a <= _0x446eed && _0x1c8626 <= _0x15c41a;
      } catch (_0x48eb8e) {
        _0x1f991a = false;
        _0x41a22e = false;
      }
    }
    let _0x1d48d3;
    let _0x48ee7c;
    let _0x3969aa;
    if (_0x128c11 && _0x1f991a) {
      _0x1d48d3 = _0x446eed;
      _0x48ee7c = Math.min(_0x1d48d3, Math.max(0, _0x446eed - _0x361ad8.usedWASMHeapSize));
      _0x3969aa = "dlmalloc+unity-profiler";
    } else if (_0x128c11 && _0x361ad8.totalWASMHeapSize <= _0x222f54) {
      _0x1d48d3 = _0x361ad8.totalWASMHeapSize;
      _0x48ee7c = Math.min(_0x1d48d3, Math.max(0, _0x361ad8.totalWASMHeapSize - _0x361ad8.usedWASMHeapSize));
      _0x3969aa = "unity-metrics";
    } else if (_0x1f991a) {
      _0x1d48d3 = _0x446eed;
      const _0x414a5d = _0x50d4f7 ? _0x2f1940(_0x50d4f7, _0x1d48d3) : {
        largest: 0,
        totalFree: 0
      };
      _0x48ee7c = Math.min(_0x1d48d3, _0x33d1d5 + _0xe7bf37 + _0x414a5d.totalFree);
      _0x3969aa = "dlmalloc-globals";
    } else {
      _0x1d48d3 = Math.min(_0x2aefdc, _0x222f54);
      _0x48ee7c = 0;
      _0x3969aa = "linear-ceiling-only";
    }
    const _0x1ae7eb = Math.max(0, _0x2aefdc - _0x1d48d3);
    let _0x3748b9 = 0;
    let _0x230359 = 0;
    if (_0x1f991a && _0x41a22e && _0xee460 >= 1024 && _0xee460 + 64 <= _0x446eed && _0x5d613c && _0x5d613c.asm && _0x5d613c.asm.kl && typeof _0x5d613c.asm.kl.get === "function") {
      try {
        const _0x35c033 = _0x5d613c.asm.kl.get(_0x1b00de);
        const _0x3027e5 = _0x5d613c.asm.kl.get(_0x5e3b14);
        if (typeof _0x35c033 === "function" && typeof _0x3027e5 === "function") {
          const _0x48b38b = _0x35c033();
          const _0x49f335 = _0x3027e5();
          if (typeof _0x48b38b === "bigint" && typeof _0x49f335 === "bigint" && _0x49f335 >= 0x0n && _0x48b38b >= _0x49f335 && _0x48b38b <= BigInt(_0x1d48d3)) {
            _0x230359 = Number(_0x48b38b);
            const _0x36560d = Math.max(0, _0x1d48d3 - _0x48ee7c);
            const _0x498958 = Math.min(_0x36560d, _0x15c41a);
            const _0xb1df15 = Math.max(0, _0x36560d - _0x498958);
            _0x3748b9 = Math.min(Number(_0x49f335), _0xb1df15);
          }
        }
      } catch (_0x499bf6) {
        _0x3748b9 = 0;
      }
    }
    let _0x5c6916 = _0x1ae7eb;
    if (_0x1f991a) {
      const _0x3ef1dd = _0x2c1f40(_0x5d613c);
      if (_0x3ef1dd && _0x3ef1dd.byteLength >= _0x1d48d3) {
        try {
          const _0x43cabc = _0x3ef1dd === _0x2dcb21 && _0x50d4f7 ? _0x50d4f7 : new DataView(_0x3ef1dd);
          const _0x4ff720 = _0x43cabc.getUint32(_0x348ea4, true);
          if (_0x4ff720 === _0x1d48d3) {
            const _0x594866 = _0x2f1940(_0x43cabc, _0x1d48d3).largest;
            const _0x637637 = _0x91e81c >= _0x48e02f && _0x91e81c + _0x33d1d5 <= _0x1d48d3 && _0x1d48d3 - (_0x91e81c + _0x33d1d5) <= 128;
            const _0x2712ee = _0x637637 ? _0x1ae7eb + _0x33d1d5 : Math.max(_0x1ae7eb, _0x33d1d5);
            _0x5c6916 = Math.min(_0x2aefdc, Math.max(_0x2712ee, _0x594866, _0xe7bf37));
          }
        } catch (_0x2d5acb) {}
      }
    }
    const _0x53cccf = Math.min(_0x2aefdc, Math.max(0, _0x1ae7eb + _0x48ee7c + _0x3748b9));
    const _0x56beb7 = Math.max(0, _0x2aefdc - _0x53cccf);
    const _0x4abfa4 = _0x8e2f27(_0x53cccf, _0x2aefdc);
    const _0x462876 = _0x8e2f27(Math.max(0, _0x2aefdc - _0x222f54), _0x2aefdc);
    const _0x33d07e = typeof performance !== "undefined" && performance.memory || null;
    const _0x58cd10 = _0x33d07e && Number.isFinite(_0x33d07e.usedJSHeapSize) ? _0x33d07e.usedJSHeapSize : null;
    const _0x3c48f4 = _0x33d07e && Number.isFinite(_0x33d07e.jsHeapSizeLimit) && _0x33d07e.jsHeapSizeLimit > 0 ? _0x33d07e.jsHeapSizeLimit : null;
    const _0x5c2b8b = _0x58cd10 !== null && _0x3c48f4 !== null ? _0x8e2f27(Math.max(0, _0x3c48f4 - _0x58cd10), _0x3c48f4) : null;
    let _0x26dd56 = null;
    try {
      if (window.__ssOom851 && typeof window.__ssOom851.getState === "function") {
        _0x26dd56 = window.__ssOom851.getState();
      } else if (window.__ssOom851 && typeof window.__ssOom851 === "object") {
        _0x26dd56 = {
          releasedCount: window.__ssOom851.releasedCount ?? null,
          trackedCount: window.__ssOom851.trackedCount ?? null
        };
      }
    } catch (_0x584c73) {}
    let _0x30b295 = "ok";
    let _0x585388 = null;
    if (_0x4abfa4 < 12 || _0x5c6916 < 115343360) {
      _0x30b295 = "critical";
      _0x585388 = _0x5c6916 < 115343360 && _0x4abfa4 >= 12 ? "Contiguous WASM span low (" + _0x1b1848(_0x5c6916) + " MiB)" : "Native WASM headroom critical (" + _0x4abfa4.toFixed(1) + "% left)";
    } else if (_0x4abfa4 < 22 || _0x5c6916 < 230686720) {
      _0x30b295 = "warn";
      _0x585388 = _0x5c6916 < 230686720 && _0x4abfa4 >= 22 ? "Fragmented heap (max span " + _0x1b1848(_0x5c6916) + " MiB)" : "Elevated WASM memory pressure (" + _0x4abfa4.toFixed(1) + "% left)";
    }
    if (_0x5ce316 === null || _0x4abfa4 < _0x5ce316) {
      _0x5ce316 = _0x4abfa4;
      _0x597bb3.minOomLeftPct = _0x5ce316;
    }
    const _0xdbcf61 = {
      ready: true,
      status: _0x30b295,
      level: _0x30b295,
      warning: _0x585388,
      sampledAtMs: _0x595b85(),
      oomLeftPct: _0x4abfa4,
      minOomLeftPct: _0x5ce316,
      committedLeftPct: _0x462876,
      heapMaxBytes: _0x2aefdc,
      heapMaxMB: _0x1b1848(_0x2aefdc),
      committedBytes: _0x222f54,
      committedMB: _0x1b1848(_0x222f54),
      sbrkBytes: _0x1d48d3,
      sbrkMB: _0x1b1848(_0x1d48d3),
      reusableFreeBytes: _0x53cccf,
      reusableFreeMB: _0x1b1848(_0x53cccf),
      chargedBytes: _0x56beb7,
      chargedMB: _0x1b1848(_0x56beb7),
      linearAboveBreakBytes: _0x1ae7eb,
      linearAboveBreakMB: _0x1b1848(_0x1ae7eb),
      dlmallocFreeBytes: _0x48ee7c,
      dlmallocFreeMB: _0x1b1848(_0x48ee7c),
      unityUnusedReservedBytes: _0x3748b9,
      unityUnusedReservedMB: _0x1b1848(_0x3748b9),
      unityTotalReservedMB: _0x1b1848(_0x230359),
      boehmHeapMB: _0x41a22e ? _0x1b1848(_0x15c41a) : null,
      boehmFreeMB: _0x41a22e ? _0x1b1848(_0x1c8626) : null,
      largestContiguousBytes: _0x5c6916,
      largestContiguousMB: _0x1b1848(_0x5c6916),
      jsUsedMB: _0x58cd10 !== null ? _0x1b1848(_0x58cd10) : null,
      jsLimitMB: _0x3c48f4 !== null ? _0x1b1848(_0x3c48f4) : null,
      jsHeadroomPct: _0x5c2b8b,
      fps: _0x333f24,
      layoutVerified: _0x1f991a,
      accountingSource: _0x3969aa,
      conservative: !_0x128c11,
      oomHarness: _0x26dd56
    };
    _0x7efe6c = _0xdbcf61;
    return _0xdbcf61;
  }
  function _0x347b87() {
    try {
      const _0x3e6b02 = _0x390181();
      const _0x3195ba = _0x3e6b02 && _0x3e6b02.__unityIdbfsMount && _0x3e6b02.__unityIdbfsMount.mount && _0x3e6b02.__unityIdbfsMount.mount.idbPersistState;
      return Boolean(_0x3195ba);
    } catch (_0x3a243c) {
      return false;
    }
  }
  function _0xb0bb6a() {
    try {
      _0x597bb3.ownerTracked = _0x3e04e6 !== null;
      _0x597bb3.peakMB = _0x1b1848(_0x357957);
      _0x597bb3.minOomLeftPct = _0x5ce316;
      if (_0x597bb3.samples.length > _0x4d2d32) {
        _0x597bb3.samples.splice(0, _0x597bb3.samples.length - _0x4d2d32);
      }
      if (_0x597bb3.hires.length > _0x4e5e9a) {
        _0x597bb3.hires.splice(0, _0x597bb3.hires.length - _0x4e5e9a);
      }
      if (_0x597bb3.events.length > _0x25b4e9) {
        _0x597bb3.events.splice(0, _0x597bb3.events.length - _0x25b4e9);
      }
      if (_0x597bb3.saveEvents.length > _0x357e83) {
        _0x597bb3.saveEvents.splice(0, _0x597bb3.saveEvents.length - _0x357e83);
      }
      localStorage.setItem(_0x2652a7, JSON.stringify(_0x597bb3));
    } catch (_0x4bab7a) {}
  }
  function _0x4b654b(_0x5c36a9, _0x203578) {
    _0x597bb3.events.push({
      t: _0x595b85(),
      kind: _0x5c36a9,
      msg: String(_0x203578).slice(0, 500)
    });
    if (_0x597bb3.events.length > _0x25b4e9) {
      _0x597bb3.events.splice(0, _0x597bb3.events.length - _0x25b4e9);
    }
    _0xb0bb6a();
  }
  let _0x501df2 = null;
  let _0x1c4b80 = performance.now();
  let _0x563e8c = false;
  let _0x890768 = null;
  let _0x4420d8 = 0;
  (function _0x3da4f4() {
    const _0x5ea10e = performance.now();
    if (_0x5ea10e - _0x1c4b80 >= 500) {
      const _0x273658 = _0x390181()?.__ssGameFrames;
      _0x333f24 = Number.isSafeInteger(_0x273658) && _0x501df2 !== null && _0x273658 >= _0x501df2 ? Math.round((_0x273658 - _0x501df2) * 1000 / (_0x5ea10e - _0x1c4b80)) : 0;
      _0x501df2 = Number.isSafeInteger(_0x273658) ? _0x273658 : null;
      _0x1c4b80 = _0x5ea10e;
    }
    const _0x183fc1 = _0x2f5bd7();
    if (_0x183fc1) {
      if (_0x183fc1 > _0x357957) {
        _0x357957 = _0x183fc1;
        if (_0x1b1848(_0x357957) >= _0x4420d8 + 1) {
          _0x4420d8 = _0x1b1848(_0x357957);
          _0xb0bb6a();
        }
      }
      _0x597bb3.hires.push({
        t: _0x595b85(),
        heap: _0x1b1848(_0x183fc1)
      });
      if (_0x597bb3.hires.length > _0x4e5e9a) {
        _0x597bb3.hires.shift();
      }
      const _0x96b4c2 = _0x347b87();
      if (_0x96b4c2 && !_0x563e8c) {
        _0x890768 = {
          heapBefore: _0x183fc1,
          heapPeak: _0x183fc1,
          startT: _0x595b85()
        };
        _0x4b654b("save", "flush begin heapBefore=" + _0x1b1848(_0x183fc1) + "MB");
      }
      if (_0x890768) {
        if (_0x183fc1 > _0x890768.heapPeak) {
          _0x890768.heapPeak = _0x183fc1;
        }
        if (_0x595b85() - _0x890768.startT >= _0x1285dd || !_0x96b4c2 && _0x563e8c) {
          const _0x3a6a2a = {
            t: _0x890768.startT,
            heapBefore: _0x1b1848(_0x890768.heapBefore),
            heapPeak: _0x1b1848(_0x890768.heapPeak),
            delta: _0x1b1848(_0x890768.heapPeak - _0x890768.heapBefore),
            over4080: _0x890768.heapPeak >= _0x2aefdc ? 1 : 0
          };
          _0x597bb3.saveEvents.push(_0x3a6a2a);
          _0x4b654b("save", "flush end before=" + _0x3a6a2a.heapBefore + " peak=" + _0x3a6a2a.heapPeak + " delta=" + _0x3a6a2a.delta + "MB over4080=" + _0x3a6a2a.over4080);
          _0x890768 = null;
        }
      }
      _0x563e8c = _0x96b4c2;
    }
    requestAnimationFrame(_0x3da4f4);
  })();
  const _0x414e45 = new Set();
  function _0x5f171c(_0x1f6309) {
    _0x414e45.forEach(function (_0x117f74) {
      try {
        _0x117f74(_0x1f6309);
      } catch (_0x3c13cd) {}
    });
  }
  setInterval(function () {
    let _0x107f68;
    try {
      _0x107f68 = _0xf72e81(false);
    } catch (_0x154739) {
      return;
    }
    const _0x14dfe1 = _0x107f68.committedBytes;
    if (_0x14dfe1 > _0x357957) {
      _0x357957 = _0x14dfe1;
    }
    _0x597bb3.samples.push({
      t: _0x595b85(),
      heap: _0x107f68.committedMB,
      peak: _0x1b1848(_0x357957),
      oomLeftPct: _0x107f68.oomLeftPct,
      freeMB: _0x107f68.reusableFreeMB,
      maxSpanMB: _0x107f68.largestContiguousMB,
      jsUsed: _0x107f68.jsUsedMB,
      jsLimit: _0x107f68.jsLimitMB,
      fps: _0x333f24,
      pctMax: _0x14dfe1 ? Math.round(_0x14dfe1 / _0x2aefdc * 1000) / 10 : 0,
      over2gb: _0x14dfe1 > _0xf681f2 ? 1 : 0
    });
    _0x5f171c(_0x107f68);
    const _0x5afeac = performance.now();
    if (_0x5afeac - _0x2fc970 >= _0x4bca6) {
      _0x2fc970 = _0x5afeac;
      _0xb0bb6a();
    }
  }, 1000);
  window.addEventListener("error", function (_0x238092) {
    const _0xe48fee = _0x238092 && (_0x238092.message || _0x238092.error && _0x238092.error.message) || "error";
    _0x4b654b("error", _0xe48fee + (_0x238092.filename ? " @" + _0x238092.filename + ":" + _0x238092.lineno : ""));
    if (/out of memory|allocation failed|memory access out of bounds|Cannot enlarge|abort/i.test(_0xe48fee)) {
      _0x4b654b("OOM_SUSPECT", _0xe48fee);
    }
  });
  window.addEventListener("unhandledrejection", function (_0x2ebbeb) {
    _0x4b654b("promise", _0x2ebbeb && _0x2ebbeb.reason && (_0x2ebbeb.reason.message || _0x2ebbeb.reason) || "rejection");
  });
  window.ssTrackBanner = function (_0x1cc1e2, _0x54a77c) {
    _0x4b654b("banner:" + _0x54a77c, _0x1cc1e2);
  };
  window.addEventListener("pagehide", function () {
    _0x597bb3.endedReason = "pagehide";
    _0xb0bb6a();
    _0x738c06();
  });
  window.addEventListener("beforeunload", function () {
    _0x597bb3.endedReason = "beforeunload";
    _0xb0bb6a();
  });
  window.addEventListener("pageshow", function () {
    if (_0x597bb3.endedReason) {
      _0x597bb3.endedReason = null;
      _0x364f9f();
      _0xb0bb6a();
    }
  });
  _0x364f9f();
  _0xb0bb6a();
  function _0x1e68db(_0x289fb0) {
    const _0x4e4747 = (_0x289fb0.samples || []).slice(-1)[0] || {};
    const _0x3cb00a = _0x289fb0.saveEvents || [];
    const _0x125089 = [];
    _0x125089.push("=== SILKSONG DIAGNOSTIC & CRASH REPORT ===");
    _0x125089.push("report  : https://github.com/30nnguyen/silksong-webport/issues/new/choose");
    _0x125089.push("session : " + _0x289fb0.sessionId);
    _0x125089.push("started : " + _0x289fb0.startedAtIso);
    _0x125089.push("ended   : " + (_0x289fb0.endedReason || "ACTIVE / HARD CRASH (no clean unload)"));
    _0x125089.push("device  : " + _0x289fb0.ua);
    _0x125089.push("devMemGB: " + _0x289fb0.deviceMemoryGB + "   cores: " + _0x289fb0.cores);
    _0x125089.push("heapMax : " + _0x289fb0.heapMaxMB + "MB (hard wasm ceiling)");
    _0x125089.push("PEAK    : " + _0x289fb0.peakMB + "MB committed  |  lowest OOM Left: " + (_0x289fb0.minOomLeftPct != null ? _0x289fb0.minOomLeftPct + "%" : "?"));
    _0x125089.push("last    : oomLeft=" + (_0x4e4747.oomLeftPct ?? "?") + "% (" + (_0x4e4747.freeMB ?? "?") + "MB free, maxSpan=" + (_0x4e4747.maxSpanMB ?? "?") + "MB) committed=" + _0x4e4747.heap + "MB jsUsed=" + _0x4e4747.jsUsed + "MB fps=" + _0x4e4747.fps);
    _0x125089.push("");
    _0x125089.push("SAVE EVENTS (" + _0x3cb00a.length + ")  [before -> peak  (delta)  crossed4080?]:");
    if (!_0x3cb00a.length) {
      _0x125089.push("  (none detected — no save flush observed this session)");
    } else {
      _0x3cb00a.forEach(function (_0x3f8846) {
        _0x125089.push("  +" + _0x3f8846.t + "ms  " + _0x3f8846.heapBefore + " -> " + _0x3f8846.heapPeak + "MB  (+" + _0x3f8846.delta + "MB)  " + (_0x3f8846.over4080 ? "*** HIT 4080 ***" : "ok"));
      });
      const _0x5a6124 = _0x3cb00a.reduce(function (_0x5f5068, _0x1e5250) {
        if (_0x1e5250.delta > _0x5f5068.delta) {
          return _0x1e5250;
        } else {
          return _0x5f5068;
        }
      }, _0x3cb00a[0]);
      _0x125089.push("  worst spike: +" + _0x5a6124.delta + "MB (before " + _0x5a6124.heapBefore + " -> peak " + _0x5a6124.heapPeak + "MB)");
    }
    _0x125089.push("");
    _0x125089.push("EVENTS (" + (_0x289fb0.events || []).length + "):");
    (_0x289fb0.events || []).forEach(function (_0x519ca0) {
      _0x125089.push("  +" + _0x519ca0.t + "ms [" + _0x519ca0.kind + "] " + _0x519ca0.msg);
    });
    _0x125089.push("");
    _0x125089.push("TAIL (last 20 of 1Hz samples, ms / oomLeft% / freeMB / maxSpanMB / committedMB / jsMB / fps):");
    (_0x289fb0.samples || []).slice(-20).forEach(function (_0x18bb59) {
      _0x125089.push("  " + _0x18bb59.t + "  " + (_0x18bb59.oomLeftPct ?? "?") + "%  " + (_0x18bb59.freeMB ?? "?") + "  " + (_0x18bb59.maxSpanMB ?? "?") + "  " + _0x18bb59.heap + "  " + _0x18bb59.jsUsed + "  " + _0x18bb59.fps);
    });
    _0x125089.push("");
    _0x125089.push("HI-RES TAIL (last 60 frames, ms / heapMB — spike shape):");
    (_0x289fb0.hires || []).slice(-60).forEach(function (_0xee84c1) {
      _0x125089.push("  " + _0xee84c1.t + "  " + _0xee84c1.heap);
    });
    return _0x125089.join("\n");
  }
  function _0x2e1a43(_0x1cde1c, _0x29fe38, _0x3b5168) {
    const _0x5b9a40 = new Blob([_0x1cde1c], {
      type: _0x3b5168
    });
    const _0x13972a = document.createElement("a");
    const _0x1483b3 = URL.createObjectURL(_0x5b9a40);
    try {
      _0x13972a.href = _0x1483b3;
      _0x13972a.download = _0x29fe38;
      (document.body || document.documentElement).appendChild(_0x13972a);
      _0x13972a.click();
    } finally {
      _0x13972a.remove();
      setTimeout(function () {
        try {
          URL.revokeObjectURL(_0x1483b3);
        } catch (_0x8c976c) {}
      }, 60000);
    }
  }
  function _0x289049(_0x37be9d, _0x42287d) {
    const _0x4d8235 = _0x1e68db(_0x37be9d);
    const _0x50e982 = document.createElement("div");
    _0x50e982.style.cssText = "position:fixed;inset:0;z-index:100002;background:rgba(11,13,17,0.96);color:#e6edf3;font:12px/1.48 ui-monospace,'Cascadia Code',Consolas,monospace;padding:16px;overflow:auto;";
    const _0x4aa827 = document.createElement("pre");
    _0x4aa827.textContent = _0x4d8235;
    _0x4aa827.style.cssText = "white-space:pre-wrap;color:#8b949e;background:#0f131a;border:1px solid #262e3a;border-radius:6px;padding:12px;";
    const _0x721ef2 = document.createElement("div");
    _0x721ef2.style.cssText = "position:sticky;top:0;display:flex;flex-wrap:wrap;align-items:center;gap:8px;background:#13171e;padding:10px 14px;margin:-16px -16px 14px;border-bottom:1px solid #262e3a;";
    const _0x3ac612 = document.createElement("b");
    _0x3ac612.style.cssText = "color:" + (_0x42287d ? "#58d5c9" : "#f85149") + ";font:600 12px/1.2 ui-monospace,'Cascadia Code',Consolas,monospace;letter-spacing:0.08em;text-transform:uppercase;";
    _0x3ac612.textContent = _0x42287d ? "DIAGNOSTICS" : "SESSION CRASH REPORT";
    const _0x2e657d = document.createElement("span");
    _0x2e657d.style.cssText = "color:#8b949e;font-size:11.5px;margin-right:auto;";
    _0x2e657d.textContent = "peak " + _0x37be9d.peakMB + " / " + _0x37be9d.heapMaxMB + " MB" + (_0x37be9d.minOomLeftPct != null ? " (min OOM left " + _0x37be9d.minOomLeftPct + "%)" : "");
    _0x721ef2.appendChild(_0x3ac612);
    _0x721ef2.appendChild(_0x2e657d);
    const _0x22618e = "padding:5px 10px;cursor:pointer;border-radius:6px;font:11.5px/1.2 ui-monospace,Consolas,monospace;background:#151a22;color:#e6edf3;border:1px solid #262e3a;";
    const _0x4ad971 = document.createElement("button");
    _0x4ad971.type = "button";
    _0x4ad971.textContent = "Download .txt";
    _0x4ad971.style.cssText = _0x22618e;
    _0x4ad971.onclick = function () {
      _0x2e1a43(_0x4d8235, "silksong-diag-" + _0x37be9d.sessionId + ".txt", "text/plain");
    };
    const _0x29e418 = document.createElement("button");
    _0x29e418.type = "button";
    _0x29e418.textContent = "Download .json";
    _0x29e418.style.cssText = _0x22618e;
    _0x29e418.onclick = function () {
      _0x2e1a43(JSON.stringify(_0x37be9d, null, 1), "silksong-diag-" + _0x37be9d.sessionId + ".json", "application/json");
    };
    const _0x3da0b8 = "https://github.com/30nnguyen/silksong-webport/issues/new/choose";
    const _0x150af6 = document.createElement("a");
    _0x150af6.href = _0x3da0b8;
    _0x150af6.target = "_blank";
    _0x150af6.rel = "noopener noreferrer";
    _0x150af6.textContent = "Report Bug";
    _0x150af6.style.cssText = _0x22618e + "text-decoration:none;display:inline-flex;align-items:center;" + (_0x42287d ? "border-color:rgba(88,213,201,0.45);color:#58d5c9;" : "border-color:rgba(248,81,73,0.55);background:rgba(248,81,73,0.14);color:#ffa198;");
    const _0xe24fba = document.createElement("button");
    _0xe24fba.type = "button";
    _0xe24fba.textContent = "Close";
    _0xe24fba.style.cssText = _0x22618e + "border-color:rgba(88,213,201,0.45);background:rgba(88,213,201,0.14);";
    _0xe24fba.onclick = function () {
      _0x50e982.remove();
    };
    _0x721ef2.appendChild(_0x150af6);
    _0x721ef2.appendChild(_0x4ad971);
    _0x721ef2.appendChild(_0x29e418);
    _0x721ef2.appendChild(_0xe24fba);
    _0x50e982.appendChild(_0x721ef2);
    if (!_0x42287d) {
      const _0x49908c = document.createElement("div");
      _0x49908c.style.cssText = "margin:0 0 12px;padding:10px 12px;border-radius:6px;background:rgba(248,81,73,0.1);border:1px solid rgba(248,81,73,0.4);color:#e6edf3;font-size:12px;";
      _0x49908c.appendChild(document.createTextNode("SESSION CRASHED — please download the report above and let us know here: "));
      const _0x2acc88 = document.createElement("a");
      _0x2acc88.href = _0x3da0b8;
      _0x2acc88.target = "_blank";
      _0x2acc88.rel = "noopener noreferrer";
      _0x2acc88.textContent = _0x3da0b8;
      _0x2acc88.style.cssText = "color:#58d5c9;text-decoration:underline;word-break:break-all;";
      _0x49908c.appendChild(_0x2acc88);
      _0x50e982.appendChild(_0x49908c);
    }
    _0x50e982.appendChild(_0x4aa827);
    (document.body || document.documentElement).appendChild(_0x50e982);
  }
  async function _0x49e7cb(_0x58c0b4) {
    if (_0x58c0b4.ownerTracked && _0x3d9869) {
      try {
        const {
          held: _0x69737c
        } = await _0x3d9869.query();
        if (_0x69737c.some(_0x361d39 => _0x361d39.name === _0x580390 + _0x58c0b4.sessionId)) {
          return;
        }
      } catch (_0x2fc442) {}
    }
    if (document.body) {
      _0x289049(_0x58c0b4, false);
    } else {
      document.addEventListener("DOMContentLoaded", function () {
        _0x289049(_0x58c0b4, false);
      }, {
        once: true
      });
    }
    console.warn("[crashtrack] previous session crashed; peak " + _0x58c0b4.peakMB + "MB");
  }
  if (_0x5e584e) {
    _0x49e7cb(_0x5e584e);
  }
  window.__ssOomMetrics = {
    sample: _0xf72e81,
    latest: function () {
      return _0x7efe6c || _0xf72e81(false);
    },
    subscribe: function (_0x376543) {
      if (typeof _0x376543 !== "function") {
        return function () {};
      }
      _0x414e45.add(_0x376543);
      return function () {
        _0x414e45.delete(_0x376543);
      };
    }
  };
  window.ssGetOomMetrics = _0xf72e81;
  window.ssDownloadReport = function () {
    _0x289049(_0x597bb3, true);
  };
  window.ssClearCrashLog = function () {
    try {
      localStorage.removeItem(_0x2652a7);
    } catch (_0x2fa5f2) {}
    console.log("[crashtrack] cleared");
  };
  console.log("[crashtrack] v3 armed. heapMax=" + _0x1b1848(_0x2aefdc) + "MB. ssGetOomMetrics() / ssDownloadReport() / ssClearCrashLog().");
})();