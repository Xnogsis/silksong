
(function () {
  'use strict';

  if (window.__ssSaveUiInstalled) {
    return;
  }
  window.__ssSaveUiInstalled = true;
  const _0x5c77df = Boolean(window.SS_DEVTOOLS_ENABLED === true || typeof location !== "undefined" && /[?&]devtools=1(?:&|$)/.test(location.search || ""));
  const _0x3c12f4 = Boolean(typeof location !== "undefined" && /[?&]saveui=1(?:&|$)/.test(location.search || ""));
  const _0x2f1366 = "\n  #ss-save-panel{\n    position:fixed;right:12px;bottom:44px;z-index:100000;width:320px;max-width:calc(100vw - 24px);\n    box-sizing:border-box;max-height:calc(100vh - 60px);overflow:auto;\n    font:12px/1.45 var(--ss-mono,ui-monospace,\"Cascadia Code\",\"JetBrains Mono\",Consolas,monospace);\n    font-variant-numeric:tabular-nums;color:var(--ss-text,#e6edf3);\n    background:var(--ss-panel,rgba(15,18,24,.94));\n    border:1px solid var(--ss-border,#262e3a);\n    border-radius:8px;padding:14px;\n    box-shadow:0 12px 32px rgba(0,0,0,.6);\n    visibility:hidden;opacity:0;transform:translateY(6px);pointer-events:none;\n    transition:opacity .16s ease,transform .16s ease;\n  }\n  #ss-save-panel.ss-show{visibility:visible;opacity:1;transform:none;pointer-events:auto}\n  #ss-save-pill{\n    position:fixed;right:12px;bottom:10px;z-index:100001;pointer-events:auto;\n    display:inline-flex;align-items:center;gap:6px;\n    background:var(--ss-panel,rgba(15,18,24,.92));color:var(--ss-text,#e6edf3);\n    border:1px solid var(--ss-border,#262e3a);border-radius:6px;padding:4px 10px;\n    font:11px/1.35 var(--ss-mono,ui-monospace,\"Cascadia Code\",Consolas,monospace);\n    cursor:pointer;opacity:.46;transition:opacity .15s,border-color .15s,background .15s;\n  }\n  #ss-save-pill:hover,#ss-save-pill:focus-visible{\n    opacity:.96;border-color:var(--ss-border-strong,rgba(88,213,201,.45));\n    background:#151a22;outline:none;\n  }\n  #ss-save-panel .ss-head{\n    display:flex;align-items:center;justify-content:space-between;gap:8px;\n    padding-bottom:10px;margin-bottom:10px;border-bottom:1px solid var(--ss-border,#262e3a);\n  }\n  #ss-save-panel h3{\n    margin:0;font:600 12px/1.2 var(--ss-mono,ui-monospace,Consolas,monospace);\n    letter-spacing:.1em;text-transform:uppercase;color:var(--ss-accent,#58d5c9);\n  }\n  #ss-save-panel .ss-close{\n    width:24px;height:24px;padding:0;display:grid;place-items:center;flex:0 0 auto;\n    border-radius:5px;border:1px solid var(--ss-border,#262e3a);\n    background:transparent;color:var(--ss-muted,#8b949e);font-size:14px;line-height:1;\n  }\n  #ss-save-panel .ss-close:hover{\n    color:var(--ss-text,#e6edf3);border-color:var(--ss-border-strong,rgba(88,213,201,.45));\n    background:var(--ss-surface-hover,#1d2430);\n  }\n  #ss-save-panel .ss-thread{display:none}\n  #ss-save-panel .ss-label{\n    font:600 10px/1.2 var(--ss-mono,ui-monospace,Consolas,monospace);\n    letter-spacing:.12em;text-transform:uppercase;color:var(--ss-muted,#8b949e);\n    margin:12px 0 6px;\n  }\n  #ss-save-panel .ss-label:first-of-type{margin-top:0}\n  #ss-save-panel .ss-row{display:flex;gap:6px;margin:6px 0;align-items:center}\n  #ss-save-panel select,#ss-save-panel button{\n    font:11.5px/1.35 var(--ss-mono,ui-monospace,Consolas,monospace);\n    border-radius:6px;border:1px solid var(--ss-border,#262e3a);\n    background:var(--ss-surface,#151a22);color:var(--ss-text,#e6edf3);padding:6px 9px;cursor:pointer;\n    transition:background .12s,border-color .12s;\n  }\n  #ss-save-panel select{flex:1;min-width:0}\n  #ss-save-panel select:focus,#ss-save-panel button:focus-visible{\n    outline:none;border-color:var(--ss-accent,#58d5c9);\n  }\n  #ss-save-panel button:hover{\n    background:var(--ss-surface-hover,#1d2430);border-color:#3a4556;\n  }\n  #ss-save-panel button:disabled{opacity:.42;cursor:not-allowed}\n  #ss-save-panel .ss-icon{\n    flex:0 0 auto;width:32px;padding:6px 0;text-align:center;color:var(--ss-muted,#8b949e);\n  }\n  #ss-save-panel .ss-icon:hover{color:var(--ss-accent,#58d5c9)}\n  #ss-save-panel button.ss-primary{\n    flex:1;color:var(--ss-text,#e6edf3);border-color:rgba(88,213,201,.45);\n    background:rgba(88,213,201,.14);\n  }\n  #ss-save-panel button.ss-primary:hover{\n    background:rgba(88,213,201,.24);border-color:var(--ss-accent,#58d5c9);\n  }\n  #ss-save-panel button.ss-ghost{flex:1}\n  #ss-save-panel button.ss-fix{\n    width:100%;margin-top:2px;color:var(--ss-text,#e6edf3);\n    border-color:rgba(227,179,65,.45);background:rgba(227,179,65,.12);\n  }\n  #ss-save-panel button.ss-fix:hover{\n    background:rgba(227,179,65,.22);border-color:var(--ss-warn,#e3b341);\n  }\n  #ss-save-panel .ss-hint{\n    margin:5px 0 0;font-size:10.5px;line-height:1.4;color:var(--ss-muted,#8b949e);\n  }\n  #ss-save-panel .ss-card{\n    background:#0f131a;border:1px solid var(--ss-border,#262e3a);\n    border-radius:6px;padding:8px 10px;margin:6px 0;\n  }\n  #ss-save-panel .ss-stat{font-size:11px;color:var(--ss-text,#e6edf3);line-height:1.4}\n  #ss-save-panel .ss-stat-sub{font-size:10px;color:var(--ss-muted,#8b949e);line-height:1.35;margin-top:2px}\n  #ss-drop{\n    margin-top:6px;border:1px dashed #323c4c;border-radius:6px;padding:9px 8px;\n    text-align:center;color:var(--ss-muted,#8b949e);font-size:11px;\n    background:#0f131a;transition:background .14s,border-color .14s,color .14s;\n  }\n  #ss-drop.ss-hot{border-color:var(--ss-accent,#58d5c9);background:rgba(88,213,201,.12);color:var(--ss-text,#e6edf3)}\n  #ss-drop.ss-disabled{opacity:.42;pointer-events:none}\n  #ss-save-msg{\n    margin-top:10px;font-size:10.5px;line-height:1.45;white-space:pre-wrap;\n    max-height:100px;overflow:auto;color:var(--ss-muted,#8b949e);\n    border-top:1px solid var(--ss-border,#262e3a);padding-top:8px;\n  }\n  #ss-save-msg:empty{display:none}\n  #ss-save-msg .ok{color:var(--ss-ok,#3fb950)}\n  #ss-save-msg .err{color:var(--ss-bad,#f85149)}\n  #ss-save-msg .warn{color:var(--ss-warn,#e3b341)}\n  #ss-save-msg::-webkit-scrollbar,#ss-save-panel::-webkit-scrollbar{width:5px}\n  #ss-save-msg::-webkit-scrollbar-thumb,#ss-save-panel::-webkit-scrollbar-thumb{\n    background:#2c3544;border-radius:3px;\n  }\n  ";
  function _0x7191d4(_0x5e48c4, _0x3ceba4, _0x30ebfc) {
    const _0x3f4217 = document.createElement(_0x5e48c4);
    if (_0x5e48c4 === "button") {
      _0x3f4217.type = "button";
    }
    if (_0x3ceba4) {
      for (const _0x5716ac in _0x3ceba4) {
        if (_0x5716ac === "class") {
          _0x3f4217.className = _0x3ceba4[_0x5716ac];
        } else if (_0x5716ac === "text") {
          _0x3f4217.textContent = _0x3ceba4[_0x5716ac];
        } else {
          _0x3f4217.setAttribute(_0x5716ac, _0x3ceba4[_0x5716ac]);
        }
      }
    }
    (_0x30ebfc || []).forEach(function (_0x55fb2b) {
      _0x3f4217.appendChild(_0x55fb2b);
    });
    return _0x3f4217;
  }
  function _0x310c26(_0x48eb30) {
    if (!Number.isFinite(_0x48eb30) || _0x48eb30 <= 0) {
      return "0 MB";
    }
    if (_0x48eb30 >= 1073741824) {
      return (_0x48eb30 / 1073741824).toFixed(2) + " GB";
    }
    return (_0x48eb30 / 1048576).toFixed(1) + " MB";
  }
  let _0x51e528;
  let _0x575068 = false;
  let _0x52d09f = function () {};
  function _0xdf67d4(_0x353d25) {
    _0x575068 = _0x353d25;
    _0x52d09f();
  }
  function _0x73fc08(_0x5481f0, _0x33be9a) {
    if (!_0x51e528) {
      return;
    }
    _0x51e528.appendChild(_0x7191d4("div", {
      class: _0x33be9a || "",
      text: _0x5481f0
    }));
    while (_0x51e528.childElementCount > 120) {
      _0x51e528.firstElementChild.remove();
    }
    _0x51e528.scrollTop = _0x51e528.scrollHeight;
    console.log("[save-ui] " + _0x5481f0);
  }
  function _0xcd2e43() {
    return Boolean(window.ssSave && typeof window.ssSave.import === "function");
  }
  function _0xb075b1(_0x225d6a) {
    const _0x52be4a = _0x225d6a.value;
    _0x225d6a.innerHTML = "";
    if (!_0xcd2e43()) {
      _0x225d6a.appendChild(_0x7191d4("option", {
        value: "user1.dat",
        text: "Slot 1 — user1.dat"
      }));
      return;
    }
    let _0x1db3f9 = [];
    try {
      _0x1db3f9 = window.ssSave.list() || [];
    } catch (_0x54e9d5) {}
    const _0x9db02b = ["user1.dat", "user2.dat", "user3.dat", "user4.dat"];
    const _0x40ed8c = new Set();
    _0x1db3f9.forEach(function (_0x13ac76) {
      const _0x1c4f1e = String(_0x13ac76).replace(/\\/g, "/").split("/").pop();
      const _0x12b604 = _0x1c4f1e.replace(/(_[\d.]+)?\.dat$/i, ".dat").toLowerCase();
      if (/^user\d+\.dat$/i.test(_0x12b604)) {
        _0x40ed8c.add(_0x12b604);
        if (!_0x9db02b.includes(_0x12b604)) {
          _0x9db02b.push(_0x12b604);
        }
      }
    });
    _0x9db02b.sort(function (_0x5f3a13, _0x281d5c) {
      return _0x5f3a13.localeCompare(_0x281d5c, undefined, {
        numeric: true
      });
    });
    _0x9db02b.forEach(function (_0x1b90a5, _0x307a93) {
      const _0xc3ed80 = /^user(\d+)\.dat$/i.test(_0x1b90a5) ? "Slot " + _0x1b90a5.match(/\d+/)[0] + " — " + _0x1b90a5 : _0x1b90a5;
      _0x225d6a.appendChild(_0x7191d4("option", {
        value: _0x1b90a5,
        text: _0x40ed8c.has(_0x1b90a5) ? _0xc3ed80 : _0xc3ed80 + " (empty)"
      }));
    });
    if (_0x9db02b.includes(_0x52be4a)) {
      _0x225d6a.value = _0x52be4a;
    } else if (_0x40ed8c.size) {
      _0x225d6a.value = _0x9db02b.find(function (_0x3323a2) {
        return _0x40ed8c.has(_0x3323a2);
      });
    }
  }
  function _0x4ba1fe(_0x273884, _0x4f243d) {
    const _0x4ab7db = new Blob([_0x4f243d], {
      type: "application/octet-stream"
    });
    const _0x1954d2 = document.createElement("a");
    const _0x56166b = URL.createObjectURL(_0x4ab7db);
    try {
      _0x1954d2.href = _0x56166b;
      _0x1954d2.download = _0x273884;
      (document.body || document.documentElement).appendChild(_0x1954d2);
      _0x1954d2.click();
    } finally {
      _0x1954d2.remove();
      setTimeout(function () {
        try {
          URL.revokeObjectURL(_0x56166b);
        } catch (_0x49cd4b) {}
      }, 60000);
    }
  }
  function _0x4ad5aa(_0x5ee2e2) {
    if (!_0xcd2e43()) {
      return _0x73fc08("Save bridge not loaded yet.", "err");
    }
    if (!/^user\d+\.dat$/i.test(_0x5ee2e2)) {
      return _0x73fc08("Select a player save slot.", "err");
    }
    try {
      if (typeof window.ssSave.readRaw === "function") {
        const _0x177cff = window.ssSave.readRaw(_0x5ee2e2);
        if (!_0x177cff || !_0x177cff.bytes || !_0x177cff.bytes.byteLength) {
          throw new Error("Encrypted save is empty.");
        }
        _0x4ba1fe(_0x5ee2e2, _0x177cff.bytes);
        _0x73fc08("Backed up " + _0x5ee2e2 + " (" + _0x177cff.bytes.byteLength + " bytes).", "ok");
        return;
      }
      if (typeof window.ssSave.downloadRaw === "function") {
        window.ssSave.downloadRaw(_0x5ee2e2);
        _0x73fc08("Downloaded encrypted backup for " + _0x5ee2e2 + ".", "ok");
        return;
      }
      throw new Error("Save reader unavailable.");
    } catch (_0x4e5f23) {
      _0x73fc08("Backup failed: " + _0x4e5f23.message, "err");
    }
  }
  function _0x11c49(_0x1e78a4, _0x101609, _0x578ee2, _0x545706) {
    let _0x53f3ef = false;
    function _0x2415fe(_0x5ab75b, _0x4eceb3) {
      if (_0x53f3ef) {
        return;
      }
      _0x53f3ef = true;
      try {
        if (_0x5ab75b) {
          _0x73fc08("Import failed: " + _0x5ab75b.message, "err");
          return;
        }
        if (typeof _0x545706 === "function") {
          _0x545706();
        }
        if (window.unityInstance) {
          _0x73fc08("Saved " + (_0x4eceb3 || []).join(", ") + ". Reload before sitting at a bench if this slot is active.", "ok");
          if (_0x51e528) {
            const _0x4bcafd = _0x7191d4("div", {
              class: "ss-row"
            }, [_0x7191d4("button", {
              id: "ss-reload-after-import-btn",
              class: "ss-fix",
              text: "↻ Reload to Activate Save"
            })]);
            _0x4bcafd.firstChild.addEventListener("click", function () {
              window.location.reload();
            });
            _0x51e528.appendChild(_0x4bcafd);
            _0x51e528.scrollTop = _0x51e528.scrollHeight;
          }
        } else {
          _0x73fc08("Saved " + (_0x4eceb3 || []).join(", ") + ".", "ok");
        }
      } finally {
        _0xdf67d4(false);
      }
    }
    try {
      if (!_0xcd2e43()) {
        throw new Error("Save bridge not loaded yet.");
      }
      const _0x5abc69 = typeof _0x1e78a4 === "string" ? _0x1e78a4.length + " chars" : _0x1e78a4.byteLength + " bytes";
      _0x73fc08("Importing " + _0x101609 + " (" + _0x5abc69 + ") into " + _0x578ee2 + "…");
      window.ssSave.import(_0x1e78a4, _0x578ee2, _0x2415fe);
    } catch (_0x5c9c4a) {
      if (!_0x53f3ef) {
        _0x53f3ef = true;
        try {
          _0x73fc08("Import failed: " + _0x5c9c4a.message, "err");
        } finally {
          _0xdf67d4(false);
        }
      }
    }
  }
  function _0xdf4605(_0x27f194, _0x2ddc5e, _0x2c2b9f) {
    if (_0x575068) {
      return _0x73fc08("An import is already in progress.", "warn");
    }
    if (!_0xcd2e43()) {
      return _0x73fc08("Save bridge not loaded yet.", "err");
    }
    _0xdf67d4(true);
    try {
      const _0x455b60 = new FileReader();
      _0x455b60.onload = function () {
        _0x11c49(_0x455b60.result, _0x27f194.name, _0x2ddc5e, _0x2c2b9f);
      };
      _0x455b60.onerror = function () {
        try {
          _0x73fc08("Could not read file.", "err");
        } finally {
          _0xdf67d4(false);
        }
      };
      _0x455b60.onabort = function () {
        try {
          _0x73fc08("File import cancelled.", "warn");
        } finally {
          _0xdf67d4(false);
        }
      };
      if (/\.(?:dat|bak)$/i.test(_0x27f194.name)) {
        _0x455b60.readAsArrayBuffer(_0x27f194);
      } else {
        _0x455b60.readAsText(_0x27f194);
      }
    } catch (_0x33248f) {
      try {
        _0x73fc08("Could not read file: " + _0x33248f.message, "err");
      } finally {
        _0xdf67d4(false);
      }
    }
  }
  function _0x72c380() {
    if (typeof window.ssNudge !== "function") {
      return _0x73fc08("Unstick unavailable.", "warn");
    }
    try {
      _0x73fc08("Unstick: " + window.ssNudge("FINISHED"), "ok");
    } catch (_0x565a0a) {
      _0x73fc08("Unstick failed: " + _0x565a0a.message, "err");
    }
  }
  function _0x4c91ae() {
    if (typeof window.ssWidowNudge !== "function") {
      return _0x73fc08("Widow recovery unavailable.", "warn");
    }
    try {
      _0x73fc08("Widow bind: " + window.ssWidowNudge(), "ok");
    } catch (_0x5b80a0) {
      _0x73fc08("Widow bind failed: " + _0x5b80a0.message, "err");
    }
  }
  function _0x33c661() {
    if (typeof window.ssGmsNudge !== "function") {
      return _0x73fc08("GMS recovery unavailable.", "warn");
    }
    try {
      _0x73fc08("GMS bind: " + window.ssGmsNudge(), "ok");
    } catch (_0x169bb3) {
      _0x73fc08("GMS bind failed: " + _0x169bb3.message, "err");
    }
  }
  function _0x54ecef() {
    try {
      if (!document.fullscreenElement) {
        const _0x23c27c = document.documentElement || document.getElementById("unity-container");
        if (_0x23c27c && typeof _0x23c27c.requestFullscreen === "function") {
          _0x23c27c.requestFullscreen().catch(function (_0x23d7ec) {
            _0x73fc08("Fullscreen blocked: " + _0x23d7ec.message, "warn");
          });
        }
      } else if (typeof document.exitFullscreen === "function") {
        document.exitFullscreen().catch(function () {});
      }
    } catch (_0x5ea67d) {
      _0x73fc08("Fullscreen error: " + _0x5ea67d.message, "warn");
    }
  }
  window.ssToggleFullscreen = _0x54ecef;
  function _0x4962a3() {
    (document.head || document.documentElement).appendChild(_0x7191d4("style", {
      text: _0x2f1366
    }));
    const _0x10d899 = _0x7191d4("button", {
      class: "ss-close",
      title: "Close",
      "aria-label": "Close settings",
      text: "×"
    });
    const _0x2fdaf6 = _0x7191d4("div", {
      class: "ss-head"
    }, [_0x7191d4("h3", {
      text: "Settings"
    }), _0x10d899]);
    const _0x4c51fe = _0x7191d4("select", {
      "aria-label": "Save slot"
    });
    const _0x56f312 = _0x7191d4("button", {
      class: "ss-icon",
      title: "Refresh slot list",
      text: "↻"
    });
    const _0x110e7b = _0x7191d4("button", {
      class: "ss-primary",
      text: "Backup .dat"
    });
    const _0x1eb889 = _0x7191d4("button", {
      class: "ss-ghost",
      text: "Import file"
    });
    const _0x25298c = _0x7191d4("div", {
      id: "ss-drop",
      text: "Drop a .dat save file here",
      "aria-disabled": "false"
    });
    const _0x10fb56 = _0x7191d4("div", {
      class: "ss-hint",
      text: "Checkpoints are written to each slot’s in-game Rewind (↺) menu."
    });
    const _0x3af971 = _0x7191d4("input", {
      type: "file",
      accept: ".dat,.bak,.json,.txt,application/octet-stream,application/json,text/plain"
    });
    _0x3af971.style.display = "none";
    const _0x43536f = _0x7191d4("div", {
      class: "ss-stat",
      text: "Checking offline cache…"
    });
    const _0x403520 = _0x7191d4("div", {
      class: "ss-stat-sub",
      text: ""
    });
    const _0xb7b8c2 = _0x7191d4("progress", {
      class: "ss-bar",
      max: "100",
      value: "0"
    });
    const _0x14a1bc = _0x7191d4("div", {
      class: "ss-card"
    }, [_0x43536f, _0xb7b8c2, _0x403520]);
    const _0x254553 = _0x7191d4("button", {
      id: "ss-btn-cache-full",
      class: "ss-primary",
      text: "Cache Full Game"
    });
    const _0x1a745c = _0x7191d4("button", {
      id: "ss-btn-verify-cache",
      class: "ss-ghost",
      text: "Verify"
    });
    const _0x271eac = _0x7191d4("div", {
      class: "ss-stat",
      text: "OOM Left: waiting for engine…"
    });
    const _0x4c216e = _0x7191d4("div", {
      class: "ss-stat-sub",
      text: ""
    });
    const _0x1802c3 = _0x7191d4("progress", {
      class: "ss-bar is-ok",
      max: "100",
      value: "100"
    });
    const _0x2afdb5 = _0x7191d4("div", {
      class: "ss-card"
    }, [_0x271eac, _0x1802c3, _0x4c216e]);
    const _0x51f43b = _0x7191d4("select", {
      id: "ss-render-scale-sel",
      "aria-label": "Render scale"
    }, [_0x7191d4("option", {
      value: "1",
      text: "Scale: 1.0x"
    }), _0x7191d4("option", {
      value: "0.85",
      text: "Scale: 0.85x"
    }), _0x7191d4("option", {
      value: "0.75",
      text: "Scale: 0.75x"
    }), _0x7191d4("option", {
      value: "0.5",
      text: "Scale: 0.5x"
    })]);
    try {
      const _0x276fd3 = String(window.__ssAppliedRenderScale || localStorage.getItem("ss_render_scale") || "1");
      if (!["1", "0.85", "0.75", "0.5"].includes(_0x276fd3)) {
        _0x51f43b.appendChild(_0x7191d4("option", {
          value: _0x276fd3,
          text: "Scale: " + _0x276fd3 + "x (Custom)"
        }));
      }
      _0x51f43b.value = _0x276fd3;
    } catch (_0x5e87f3) {}
    const _0x262e08 = _0x7191d4("select", {
      id: "ss-hud-mode-sel",
      "aria-label": "HUD pill mode"
    }, [_0x7191d4("option", {
      value: "compact",
      text: "HUD: Compact"
    }), _0x7191d4("option", {
      value: "detailed",
      text: "HUD: Detailed"
    }), _0x7191d4("option", {
      value: "warnings",
      text: "HUD: Warnings"
    }), _0x7191d4("option", {
      value: "hidden",
      text: "HUD: Hidden"
    })]);
    try {
      const _0x40ba9b = localStorage.getItem("ss_hud_mode");
      if (_0x40ba9b && ["compact", "detailed", "warnings", "hidden"].includes(_0x40ba9b)) {
        _0x262e08.value = _0x40ba9b;
      }
    } catch (_0x564ffb) {}
    const _0x554fed = _0x7191d4("button", {
      class: "ss-ghost",
      text: "Fullscreen"
    });
    const _0x519993 = _0x7191d4("button", {
      class: "ss-ghost",
      text: "Diagnostics"
    });
    const _0x4c4f8c = [];
    if (_0x5c77df) {
      const _0x74cbd4 = _0x7191d4("button", {
        class: "ss-fix",
        text: "✦ Unstick animation"
      });
      const _0x1a5bdb = _0x7191d4("button", {
        class: "ss-fix",
        text: "✦ Continue Widow Bind"
      });
      const _0x1ae0e4 = _0x7191d4("button", {
        class: "ss-fix",
        text: "✦ Continue Grand Mother Silk Bind"
      });
      _0x74cbd4.addEventListener("click", _0x72c380);
      _0x1a5bdb.addEventListener("click", _0x4c91ae);
      _0x1ae0e4.addEventListener("click", _0x33c661);
      _0x4c4f8c.push(_0x7191d4("div", {
        class: "ss-label",
        text: "Repair"
      }), _0x74cbd4, _0x1a5bdb, _0x1ae0e4);
    }
    _0x51e528 = _0x7191d4("div", {
      id: "ss-save-msg",
      "aria-live": "polite"
    });
    const _0x41fd28 = _0x7191d4("div", {
      id: "ss-save-panel",
      role: "dialog",
      "aria-label": "Settings & Saves",
      "aria-hidden": "true",
      tabindex: "-1"
    }, [_0x2fdaf6, _0x7191d4("div", {
      class: "ss-thread"
    }), _0x7191d4("div", {
      class: "ss-label",
      text: "Save Slot"
    }), _0x7191d4("div", {
      class: "ss-row"
    }, [_0x4c51fe, _0x56f312]), _0x7191d4("div", {
      class: "ss-row"
    }, [_0x110e7b, _0x1eb889]), _0x25298c, _0x10fb56, _0x3af971, _0x7191d4("div", {
      class: "ss-label",
      text: "Offline Play"
    }), _0x14a1bc, _0x7191d4("div", {
      class: "ss-row"
    }, [_0x254553, _0x1a745c]), _0x7191d4("div", {
      class: "ss-label",
      text: "Memory & Display"
    }), _0x2afdb5, _0x7191d4("div", {
      class: "ss-row"
    }, [_0x51f43b, _0x262e08]), _0x7191d4("div", {
      class: "ss-row"
    }, [_0x554fed, _0x519993])].concat(_0x4c4f8c, [_0x51e528]));
    _0x41fd28.inert = true;
    _0x41fd28.setAttribute("aria-hidden", "true");
    document.body.appendChild(_0x41fd28);
    let _0x25517e = null;
    let _0x1aee17 = false;
    if (!window.ssOffline && !document.getElementById("ss-offline-badge")) {
      _0x25517e = _0x7191d4("button", {
        id: "ss-save-pill",
        text: "HUD",
        "aria-label": "Open settings",
        "aria-controls": "ss-save-panel",
        "aria-expanded": "false"
      });
      document.body.appendChild(_0x25517e);
      window.addEventListener("pointermove", function (_0x53aafd) {
        const _0x54ea0c = window.innerWidth - _0x53aafd.clientX <= 180 && window.innerHeight - _0x53aafd.clientY <= 76;
        if (_0x54ea0c !== _0x1aee17) {
          _0x1aee17 = _0x54ea0c;
          _0x2a2e4f();
        }
      }, {
        passive: true
      });
      document.addEventListener("mouseleave", function () {
        if (_0x1aee17) {
          _0x1aee17 = false;
          _0x2a2e4f();
        }
      });
      _0x25517e.addEventListener("mouseenter", function () {
        _0x25517e.dataset.hovered = "1";
        _0x2a2e4f();
      });
      _0x25517e.addEventListener("mouseleave", function () {
        delete _0x25517e.dataset.hovered;
        _0x2a2e4f();
      });
    }
    function _0x2a2e4f() {
      if (typeof window.__ssRefreshHudBadge === "function") {
        try {
          window.__ssRefreshHudBadge();
        } catch (_0x4caf86) {}
      }
      if (!_0x25517e) {
        return;
      }
      const _0x43fe7a = _0x41fd28.classList.contains("ss-show");
      const _0x2d9e5a = _0x262e08.value === "hidden" || _0x262e08.value === "warnings";
      if (_0x2d9e5a && !_0x1aee17 && !_0x25517e.dataset.hovered && !_0x43fe7a) {
        _0x25517e.style.opacity = "0";
        _0x25517e.style.pointerEvents = "none";
      } else {
        _0x25517e.style.pointerEvents = "auto";
        _0x25517e.style.opacity = _0x25517e.dataset.hovered || _0x43fe7a || _0x2d9e5a && _0x1aee17 ? "0.96" : "";
      }
    }
    _0x2a2e4f();
    function _0x3c22dc() {
      const _0x3ea383 = document.getElementById("unity-canvas");
      if (!_0x3ea383 || typeof _0x3ea383.focus !== "function") {
        return;
      }
      if (!_0x3ea383.hasAttribute("tabindex")) {
        _0x3ea383.tabIndex = -1;
      }
      try {
        _0x3ea383.focus({
          preventScroll: true
        });
      } catch (_0x20a61d) {
        try {
          _0x3ea383.focus();
        } catch (_0x3a8bbe) {}
      }
    }
    function _0x32a306(_0x25e902) {
      _0x41fd28.inert = false;
      _0x41fd28.setAttribute("aria-hidden", "false");
      _0x41fd28.classList.add("ss-show");
      if (_0x25517e) {
        _0x25517e.setAttribute("aria-expanded", "true");
      }
      _0x2a2e4f();
      if (_0x25e902) {
        try {
          _0x4c51fe.focus({
            preventScroll: true
          });
        } catch (_0x46536d) {
          try {
            _0x4c51fe.focus();
          } catch (_0x132dac) {}
        }
      }
    }
    function _0x5ec415(_0x189e25) {
      const _0x5b87b1 = document.activeElement;
      const _0x57ab9d = Boolean(_0x5b87b1 && _0x41fd28.contains(_0x5b87b1));
      if (_0x57ab9d && typeof _0x5b87b1.blur === "function") {
        try {
          _0x5b87b1.blur();
        } catch (_0x82e351) {}
      }
      _0x41fd28.inert = true;
      _0x41fd28.setAttribute("aria-hidden", "true");
      _0x41fd28.classList.remove("ss-show");
      if (_0x25517e) {
        _0x25517e.setAttribute("aria-expanded", "false");
      }
      _0x2a2e4f();
      if (_0x57ab9d || _0x189e25) {
        _0x3c22dc();
      }
    }
    window.ssToggleSavePanel = function () {
      if (_0x41fd28.classList.contains("ss-show")) {
        _0x5ec415(true);
      } else {
        _0x32a306(false);
      }
    };
    const _0x415e65 = ["keydown", "keypress", "pointerdown", "pointermove", "mousedown", "click", "wheel"];
    _0x415e65.forEach(function (_0x3d9c4a) {
      _0x41fd28.addEventListener(_0x3d9c4a, function (_0x4e4fec) {
        _0x4e4fec.stopPropagation();
        if (_0x3d9c4a === "keydown" && _0x4e4fec.key === "Escape") {
          _0x4e4fec.preventDefault();
          _0x5ec415(true);
        }
      }, {
        passive: false
      });
      if (_0x25517e) {
        _0x25517e.addEventListener(_0x3d9c4a, function (_0x587042) {
          _0x587042.stopPropagation();
          if (_0x3d9c4a === "keydown" && _0x587042.key === "Escape") {
            _0x587042.preventDefault();
            _0x5ec415(true);
          }
        }, {
          passive: false
        });
      }
    });
    document.addEventListener("pointerdown", function (_0x3bb5e2) {
      if (!_0x41fd28.classList.contains("ss-show")) {
        return;
      }
      const _0x22d224 = _0x3bb5e2.target;
      const _0x512b89 = document.getElementById("ss-offline-badge");
      if (_0x41fd28.contains(_0x22d224) || _0x25517e && _0x25517e.contains(_0x22d224) || _0x512b89 && _0x512b89.contains(_0x22d224)) {
        return;
      }
      _0x5ec415(false);
    }, true);
    window.addEventListener("keydown", function (_0x385dce) {
      if (_0x385dce.ctrlKey && _0x385dce.shiftKey && (_0x385dce.key === "S" || _0x385dce.key === "s")) {
        _0x385dce.preventDefault();
        window.ssToggleSavePanel();
      }
    });
    _0x10d899.addEventListener("click", function () {
      _0x5ec415(true);
    });
    if (_0x25517e) {
      _0x25517e.addEventListener("click", function (_0xa6f216) {
        _0xa6f216.stopPropagation();
        if (_0x41fd28.classList.contains("ss-show")) {
          _0x5ec415(true);
        } else {
          _0x32a306(true);
        }
      });
    }
    _0x52d09f = function () {
      _0x1eb889.disabled = _0x575068;
      _0x3af971.disabled = _0x575068;
      _0x25298c.inert = _0x575068;
      _0x25298c.setAttribute("aria-disabled", String(_0x575068));
      _0x25298c.classList.toggle("ss-disabled", _0x575068);
      if (_0x575068) {
        _0x25298c.classList.remove("ss-hot");
      }
    };
    _0x52d09f();
    _0x56f312.addEventListener("click", function () {
      _0xb075b1(_0x4c51fe);
      _0x73fc08("Slot list refreshed.", "");
    });
    _0x110e7b.addEventListener("click", function () {
      _0x4ad5aa(_0x4c51fe.value);
    });
    _0x1eb889.addEventListener("click", function () {
      if (!_0x575068) {
        _0x3af971.click();
      }
    });
    _0x3af971.addEventListener("change", function () {
      const _0x40ef6a = _0x3af971.files && _0x3af971.files[0];
      if (_0x40ef6a && !_0x575068) {
        _0xdf4605(_0x40ef6a, _0x4c51fe.value, function () {
          _0xb075b1(_0x4c51fe);
        });
      }
      _0x3af971.value = "";
    });
    ["dragenter", "dragover"].forEach(function (_0x11f938) {
      _0x25298c.addEventListener(_0x11f938, function (_0x1aba49) {
        _0x1aba49.preventDefault();
        _0x1aba49.stopPropagation();
        if (!_0x575068) {
          _0x25298c.classList.add("ss-hot");
        }
      });
    });
    ["dragleave", "drop"].forEach(function (_0x12beda) {
      _0x25298c.addEventListener(_0x12beda, function (_0x13ec0c) {
        _0x13ec0c.preventDefault();
        _0x13ec0c.stopPropagation();
        _0x25298c.classList.remove("ss-hot");
      });
    });
    _0x25298c.addEventListener("drop", function (_0x15bb50) {
      if (_0x575068) {
        return;
      }
      const _0x1aedbe = _0x15bb50.dataTransfer && _0x15bb50.dataTransfer.files && _0x15bb50.dataTransfer.files[0];
      if (_0x1aedbe) {
        _0xdf4605(_0x1aedbe, _0x4c51fe.value, function () {
          _0xb075b1(_0x4c51fe);
        });
      } else {
        _0x73fc08("No file found in drop.", "warn");
      }
    });
    function _0x4f9a3d(_0xe57335) {
      if (!_0xe57335 || !_0xe57335.supported) {
        _0x43536f.textContent = "Offline CacheStorage unavailable in browser.";
        _0x403520.textContent = "";
        _0xb7b8c2.value = 0;
        _0xb7b8c2.className = "ss-bar";
        _0x254553.disabled = true;
        _0x1a745c.disabled = true;
        return;
      }
      const _0x239889 = Math.min(100, Math.max(0, _0xe57335.pct || 0));
      _0xb7b8c2.value = _0x239889;
      _0xb7b8c2.className = _0xe57335.error ? "ss-bar is-bad" : _0xe57335.fullCached ? "ss-bar is-ok" : "ss-bar";
      const _0x2dbf06 = _0x310c26(_0xe57335.totalCachedBytes) + " / " + _0x310c26(_0xe57335.totalGameBytes);
      const _0x583666 = _0xe57335.cachedFiles + "/" + (_0xe57335.totalFiles || _0xe57335.shellFiles) + " files";
      if (_0xe57335.fullCached) {
        _0x43536f.textContent = "Ready offline (" + _0x583666 + ")";
      } else if (_0xe57335.syncing) {
        _0x43536f.textContent = "Caching " + _0x239889.toFixed(1) + "% · " + _0x2dbf06;
      } else {
        _0x43536f.textContent = "Cached " + _0x239889.toFixed(1) + "% (" + _0x583666 + ")";
      }
      const _0x242b0e = [_0x2dbf06];
      if (Number.isFinite(_0xe57335.storageQuotaBytes) && Number.isFinite(_0xe57335.storageUsageBytes)) {
        _0x242b0e.push("Free quota: " + _0x310c26(Math.max(0, _0xe57335.storageQuotaBytes - _0xe57335.storageUsageBytes)));
      }
      if (_0xe57335.error) {
        _0x242b0e.push(_0xe57335.error);
      } else if (_0xe57335.syncing && _0xe57335.activePath) {
        _0x242b0e.push(_0xe57335.activePath.split("/").pop());
      }
      _0x403520.textContent = _0x242b0e.join(" · ");
      _0x1a745c.disabled = _0xe57335.syncing;
      if (_0xe57335.syncing) {
        _0x254553.disabled = false;
        _0x254553.textContent = "Pause Sync";
      } else if (_0xe57335.fullCached) {
        _0x254553.disabled = false;
        _0x254553.textContent = "Full Game Cached";
      } else if (_0xe57335.paused) {
        _0x254553.disabled = _0xe57335.online === false;
        _0x254553.textContent = "Resume Sync";
      } else {
        _0x254553.disabled = _0xe57335.online === false;
        _0x254553.textContent = _0xe57335.totalGameBytes > 0 ? "Cache Full Game (" + _0x310c26(_0xe57335.totalGameBytes) + ")" : "Cache Full Game";
      }
    }
    _0x254553.addEventListener("click", function () {
      if (!window.ssOffline) {
        return;
      }
      const _0x4c1c18 = window.ssOffline.getState();
      if (_0x4c1c18.syncing) {
        window.ssOffline.pauseFullSync();
        _0x73fc08("Offline sync paused; cached files remain saved.", "warn");
      } else {
        _0x73fc08("Starting full offline game cache sync…", "");
        window.ssOffline.startFullSync().then(function (_0x315551) {
          if (_0x315551 && _0x315551.fullCached) {
            _0x73fc08("All " + _0x315551.totalFiles + " game files verified for offline play.", "ok");
          }
        }).catch(function (_0x3c9677) {
          _0x73fc08("Offline sync error: " + (_0x3c9677 && _0x3c9677.message ? _0x3c9677.message : _0x3c9677), "err");
        });
      }
    });
    _0x1a745c.addEventListener("click", function () {
      if (!window.ssOffline) {
        return;
      }
      _0x1a745c.disabled = true;
      _0x73fc08("Verifying cached assets…", "");
      window.ssOffline.verifyAll().then(function (_0x58dd38) {
        _0x73fc08("Verified " + _0x58dd38.cachedFiles + "/" + _0x58dd38.totalFiles + " files (" + _0x310c26(_0x58dd38.totalCachedBytes) + ").", "ok");
      }).catch(function (_0x4a84b9) {
        _0x73fc08("Verify failed: " + (_0x4a84b9 && _0x4a84b9.message ? _0x4a84b9.message : _0x4a84b9), "err");
      }).finally(function () {
        _0x1a745c.disabled = false;
      });
    });
    if (window.ssOffline && typeof window.ssOffline.subscribe === "function") {
      window.ssOffline.subscribe(_0x4f9a3d);
    } else {
      setTimeout(function () {
        if (window.ssOffline && typeof window.ssOffline.subscribe === "function") {
          window.ssOffline.subscribe(_0x4f9a3d);
        }
      }, 1500);
    }
    function _0x7c9d15(_0x1a01f6) {
      if (!_0x1a01f6 || !_0x1a01f6.ready) {
        _0x271eac.textContent = "Memory Headroom: waiting for engine…";
        _0x4c216e.textContent = "";
        _0x1802c3.value = 100;
        _0x1802c3.className = "ss-bar";
        return;
      }
      _0x1802c3.value = Math.min(100, Math.max(0, _0x1a01f6.oomLeftPct));
      _0x1802c3.className = _0x1a01f6.level === "critical" ? "ss-bar is-bad" : _0x1a01f6.level === "warn" ? "ss-bar is-warn" : "ss-bar is-ok";
      _0x271eac.textContent = "OOM Left " + _0x1a01f6.oomLeftPct.toFixed(1) + "% · " + Math.round(_0x1a01f6.reusableFreeMB) + " MiB free · span " + Math.round(_0x1a01f6.largestContiguousMB) + " MiB";
      const _0xbbe54f = ["sbrk+ " + Math.round(_0x1a01f6.linearAboveBreakMB) + "M", "dlm " + Math.round(_0x1a01f6.dlmallocFreeMB) + "M", "pool " + Math.round(_0x1a01f6.unityUnusedReservedMB) + "M", _0x1a01f6.fps + "fps"];
      if (_0x1a01f6.jsHeadroomPct !== null) {
        _0xbbe54f.push("JS " + _0x1a01f6.jsHeadroomPct.toFixed(0) + "%");
      }
      _0x4c216e.textContent = _0x1a01f6.warning ? _0x1a01f6.warning + " · " + _0xbbe54f.join(" · ") : _0xbbe54f.join(" · ");
    }
    if (window.__ssOomMetrics && typeof window.__ssOomMetrics.subscribe === "function") {
      window.__ssOomMetrics.subscribe(_0x7c9d15);
      _0x7c9d15(window.__ssOomMetrics.latest());
    }
    _0x51f43b.addEventListener("change", function () {
      const _0x1af678 = _0x51f43b.value;
      try {
        localStorage.setItem("ss_render_scale", _0x1af678);
      } catch (_0x2172d2) {}
      if (window.__ssRenderScaleSource === "query") {
        _0x73fc08("Saved Render Scale " + _0x1af678 + "x (?renderscale= URL override active).", "warn");
      } else {
        _0x73fc08("Render Scale set to " + _0x1af678 + "x — reload to resize canvas.", "ok");
      }
    });
    _0x262e08.addEventListener("change", function () {
      const _0x42dff4 = _0x262e08.value;
      if (window.ssOffline && typeof window.ssOffline.setHudMode === "function") {
        window.ssOffline.setHudMode(_0x42dff4);
      } else {
        try {
          localStorage.setItem("ss_hud_mode", _0x42dff4);
        } catch (_0x5b4288) {}
      }
      _0x2a2e4f();
      _0x73fc08("HUD set to " + _0x42dff4 + ".", "ok");
    });
    _0x554fed.addEventListener("click", _0x54ecef);
    _0x519993.addEventListener("click", function () {
      if (typeof window.ssDownloadReport === "function") {
        window.ssDownloadReport();
      } else {
        _0x73fc08("Diagnostics report not ready.", "warn");
      }
    });
    if (_0x3c12f4) {
      _0x32a306(false);
    }
    let _0x81f0e7 = 0;
    (function _0xff751f() {
      _0x81f0e7++;
      let _0x335c2f = false;
      if (_0xcd2e43()) {
        try {
          window.ssSave.list();
          _0x335c2f = true;
        } catch (_0x400fdf) {}
      }
      if (_0x335c2f) {
        _0xb075b1(_0x4c51fe);
      } else if (_0x81f0e7 < 120) {
        setTimeout(_0xff751f, 1000);
      } else {
        _0x73fc08("Save filesystem not mounted yet — enter a save slot, then click ↻.", "warn");
      }
    })();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", _0x4962a3, {
      once: true
    });
  } else {
    _0x4962a3();
  }
})();