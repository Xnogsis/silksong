
(function () {
  'use strict';

  if (window.__ssPauseInstalled) {
    return;
  }
  window.__ssPauseInstalled = true;
  let _0x29664b = false;
  try {
    _0x29664b = new URLSearchParams(window.location.search).get("nopause") === "1";
  } catch (_0x3c0eb8) {}
  if (_0x29664b) {
    try {
      console.log("[ss-pause] nopause=1 auto-pause off");
    } catch (_0x5e35a4) {}
  }
  let _0x3cd91c = false;
  let _0x46690a = 0;
  let _0x760407 = null;
  let _0xf94511 = null;
  let _0x47892a = false;
  const _0x5c6fe3 = new WeakMap();
  const _0x14ba53 = new Set();
  const _0x4664c3 = new Set();
  const _0x5e53fb = new Set();
  const _0x5d66c4 = new Set();
  const _0x9e7ea4 = new WeakSet();
  const _0x3dfb7a = new WeakMap();
  const _0x5e8915 = new WeakMap();
  try {
    if (typeof Element !== "undefined" && Element.prototype && typeof Element.prototype.requestPointerLock === "function" && !Element.prototype.requestPointerLock.__ssSafeWrapped) {
      const _0x677991 = Element.prototype.requestPointerLock;
      const _0x40c20f = function () {
        const _0x1cb202 = _0x677991.apply(this, arguments);
        if (_0x1cb202 && typeof _0x1cb202.catch === "function") {
          _0x1cb202.catch(function () {});
        }
        return _0x1cb202;
      };
      _0x40c20f.__ssSafeWrapped = true;
      Element.prototype.requestPointerLock = _0x40c20f;
    }
  } catch (_0x1e7abd) {}
  const _0x537bb9 = function () {
    return window.unityInstance && window.unityInstance.Module || window.Module;
  };
  function _0x1aa41c(_0x49d204, _0x45bddb) {
    const _0x4e43f3 = _0x49d204.pausedResumeWaiter;
    if (!_0x4e43f3) {
      return;
    }
    _0x49d204.pausedResumeWaiter = null;
    if (_0x45bddb) {
      _0x4e43f3.reject(_0x45bddb);
    } else {
      _0x4e43f3.resolve();
    }
  }
  function _0x16b44c(_0xfa01d3) {
    if (!_0xfa01d3.pausedResumeWaiter) {
      let _0x279f6b;
      let _0x3f8e25;
      const _0xc3e801 = new Promise(function (_0x1911f3, _0x888e02) {
        _0x279f6b = _0x1911f3;
        _0x3f8e25 = _0x888e02;
      });
      _0xc3e801.catch(function () {});
      _0xfa01d3.pausedResumeWaiter = {
        promise: _0xc3e801,
        resolve: _0x279f6b,
        reject: _0x3f8e25
      };
    }
    return _0xfa01d3.pausedResumeWaiter.promise;
  }
  function _0x3b5f71(_0xad65da, _0x5dd137) {
    const _0xbaa9f2 = ++_0xad65da.audioGeneration;
    _0xad65da.ownedSuspend = true;
    const _0x1feaef = _0xad65da.audioTail.then(async function () {
      if (_0xbaa9f2 !== _0xad65da.audioGeneration) {
        return;
      }
      const _0x2c28cf = _0xad65da.ctx;
      if (_0x2c28cf.state === "closed") {
        _0x14ba53.delete(_0xad65da);
        const _0x530b7c = new DOMException("AudioContext closed", "InvalidStateError");
        _0x1aa41c(_0xad65da, _0x530b7c);
        throw _0x530b7c;
      }
      if (_0x2c28cf.state !== _0x5dd137) {
        let _0x1062a6;
        const _0x207767 = new Promise(function (_0xe530c9, _0x3552fb) {
          _0x1062a6 = function () {
            if (_0x2c28cf.state === "closed") {
              _0x3552fb(new DOMException("AudioContext closed", "InvalidStateError"));
            } else if (_0x2c28cf.state === _0x5dd137) {
              _0xe530c9();
            }
          };
          _0x2c28cf.addEventListener("statechange", _0x1062a6);
        });
        try {
          await Promise.all([_0x207767, _0x5dd137 === "running" ? _0xad65da.rawResume() : _0xad65da.rawSuspend()]);
        } finally {
          _0x2c28cf.removeEventListener("statechange", _0x1062a6);
        }
      }
      if (_0xbaa9f2 === _0xad65da.audioGeneration && _0x5dd137 === "running" && !_0x3cd91c) {
        _0xad65da.ownedSuspend = false;
        _0x1aa41c(_0xad65da, null);
      }
    });
    _0xad65da.audioPending = _0x1feaef;
    _0xad65da.audioTail = _0x1feaef.catch(function (_0x43b527) {
      if (_0xad65da.ctx && _0xad65da.ctx.state === "closed") {
        _0x1aa41c(_0xad65da, _0x43b527);
      }
    });
    return _0x1feaef;
  }
  function _0xf18339(_0x3faba9) {
    if (!_0x3faba9 || typeof _0x3faba9.suspend !== "function" || typeof _0x3faba9.resume !== "function") {
      return _0x3faba9;
    }
    const _0x2ce28f = _0x3faba9.suspend.bind(_0x3faba9);
    const _0xc4762f = _0x3faba9.resume.bind(_0x3faba9);
    const _0xb81167 = {
      ctx: _0x3faba9,
      rawSuspend: _0x2ce28f,
      rawResume: _0xc4762f,
      unityOnStateChange: typeof _0x3faba9.onstatechange === "function" ? _0x3faba9.onstatechange : null,
      ownedSuspend: false,
      sawRunning: _0x3faba9.state === "running",
      audioGeneration: 0,
      audioTail: Promise.resolve(),
      audioPending: Promise.resolve(),
      pausedResumeWaiter: null
    };
    try {
      Object.defineProperty(_0x3faba9, "onstatechange", {
        configurable: true,
        enumerable: true,
        get: function () {
          return _0xb81167.unityOnStateChange;
        },
        set: function (_0x1d8658) {
          _0xb81167.unityOnStateChange = typeof _0x1d8658 === "function" ? _0x1d8658 : null;
        }
      });
      _0x3faba9.addEventListener("statechange", function (_0x4428b5) {
        const _0xc1efa8 = _0x3faba9.state;
        if (_0xc1efa8 === "closed") {
          _0x14ba53.delete(_0xb81167);
          _0x1aa41c(_0xb81167, new DOMException("AudioContext closed", "InvalidStateError"));
        }
        if (_0xb81167.ownedSuspend) {
          return;
        }
        if (_0xb81167.unityOnStateChange) {
          _0xb81167.unityOnStateChange.call(_0x3faba9, _0x4428b5);
        }
        if (_0xc1efa8 === "running") {
          _0xb81167.sawRunning = true;
          _0x1aa41c(_0xb81167, null);
          if (_0x3cd91c) {
            _0x3b5f71(_0xb81167, "suspended");
          }
        }
      });
      _0x3faba9.resume = function () {
        if (_0x3cd91c) {
          return _0x16b44c(_0xb81167);
        }
        if (_0xb81167.ownedSuspend) {
          return _0xb81167.audioPending;
        } else {
          return _0xc4762f();
        }
      };
    } catch (_0x15b64d) {}
    _0x14ba53.add(_0xb81167);
    return _0x3faba9;
  }
  function _0x2b954c(_0x1a2b4e) {
    const _0x51e019 = window[_0x1a2b4e];
    if (typeof _0x51e019 !== "function" || _0x51e019.__ssPauseWrapped) {
      return;
    }
    const _0x234e10 = function () {
      const _0x3fcc91 = Reflect.construct(_0x51e019, arguments, new.target || _0x51e019);
      return _0xf18339(_0x3fcc91);
    };
    _0x234e10.prototype = _0x51e019.prototype;
    try {
      Object.setPrototypeOf(_0x234e10, _0x51e019);
    } catch (_0x1ea339) {}
    _0x234e10.__ssPauseWrapped = true;
    window[_0x1a2b4e] = _0x234e10;
  }
  _0x2b954c("AudioContext");
  _0x2b954c("webkitAudioContext");
  const _0x4a13e5 = typeof HTMLMediaElement !== "undefined" ? HTMLMediaElement.prototype : null;
  const _0x10bec5 = _0x4a13e5 && typeof _0x4a13e5.play === "function" ? _0x4a13e5.play : null;
  const _0x2da4cb = _0x4a13e5 && typeof _0x4a13e5.pause === "function" ? _0x4a13e5.pause : null;
  const _0x1bacb1 = _0x4a13e5 && typeof _0x4a13e5.load === "function" ? _0x4a13e5.load : null;
  function _0x786825(_0x22178c) {
    const _0x4685b1 = _0x3dfb7a.get(_0x22178c);
    if (!_0x4685b1) {
      return;
    }
    _0x3dfb7a.delete(_0x22178c);
    _0x4685b1.reject(new DOMException("The play() request was interrupted", "AbortError"));
  }
  function _0x4607f0(_0x128b61) {
    if (!_0x128b61 || typeof _0x128b61 !== "object" && typeof _0x128b61 !== "function") {
      return 0;
    }
    const _0x57d26c = (_0x5e8915.get(_0x128b61) || 0) + 1;
    _0x5e8915.set(_0x128b61, _0x57d26c);
    return _0x57d26c;
  }
  function _0x13fd84(_0x1a44de) {
    _0x4607f0(_0x1a44de);
    _0x4664c3.delete(_0x1a44de);
    _0x5e53fb.delete(_0x1a44de);
    _0x5d66c4.delete(_0x1a44de);
    _0x786825(_0x1a44de);
  }
  function _0x51e0f8(_0x3b16d2) {
    if (!_0x3b16d2) {
      return false;
    }
    if (_0x3b16d2.srcObject) {
      return true;
    }
    const _0x2a5289 = _0x3b16d2.getAttribute("src");
    if (_0x2a5289 !== null) {
      return _0x2a5289.trim() !== "";
    }
    if (_0x3b16d2.currentSrc) {
      return true;
    }
    try {
      const _0xa25a33 = _0x3b16d2.querySelectorAll("source[src]");
      for (let _0x7c9f0b = 0; _0x7c9f0b < _0xa25a33.length; _0x7c9f0b++) {
        const _0x39c7f0 = _0xa25a33[_0x7c9f0b].getAttribute("src");
        if (_0x39c7f0 && _0x39c7f0.trim() !== "") {
          return true;
        }
      }
    } catch (_0x387f03) {}
    return false;
  }
  function _0x5d8282(_0x4f5c30) {
    if (!_0x4f5c30 || !_0x51e0f8(_0x4f5c30)) {
      return null;
    }
    const _0xaca513 = _0x4f5c30.getAttribute("src");
    let _0x144b58 = null;
    if (_0xaca513 === null && !_0x4f5c30.srcObject) {
      try {
        const _0x1aa12b = _0x4f5c30.querySelector("source[src]");
        if (_0x1aa12b) {
          _0x144b58 = _0x1aa12b.getAttribute("src");
        }
      } catch (_0x1ac389) {}
    }
    return {
      srcObject: _0x4f5c30.srcObject || null,
      attrSrc: _0xaca513,
      childSrc: _0x144b58,
      currentSrc: _0x4f5c30.currentSrc || ""
    };
  }
  function _0x2b0c95(_0x5e0ca3, _0x378a67) {
    if (!_0x378a67 || !_0x5e0ca3 || !_0x51e0f8(_0x5e0ca3)) {
      return false;
    }
    if (_0x378a67.srcObject || _0x5e0ca3.srcObject) {
      return _0x5e0ca3.srcObject === _0x378a67.srcObject;
    }
    const _0x3c9c2c = _0x5e0ca3.getAttribute("src");
    if (_0x378a67.attrSrc !== null || _0x3c9c2c !== null) {
      return _0x3c9c2c === _0x378a67.attrSrc;
    }
    if (_0x378a67.childSrc !== null) {
      try {
        const _0x255ec6 = _0x5e0ca3.querySelector("source[src]");
        return Boolean(_0x255ec6 && _0x255ec6.getAttribute("src") === _0x378a67.childSrc);
      } catch (_0x1253bd) {
        return false;
      }
    }
    return Boolean(_0x5e0ca3.currentSrc && _0x5e0ca3.currentSrc === _0x378a67.currentSrc);
  }
  function _0x5cd63d(_0x350771) {
    _0x4664c3.add(_0x350771);
    if (_0x9e7ea4.has(_0x350771)) {
      return;
    }
    _0x9e7ea4.add(_0x350771);
    _0x350771.addEventListener("ended", function () {
      if (_0x350771.ended) {
        _0x13fd84(_0x350771);
      }
    });
    _0x350771.addEventListener("error", function () {
      if (_0x350771.error) {
        _0x13fd84(_0x350771);
      }
    });
  }
  function _0x4a22ac(_0x4c61fb) {
    let _0x2aa1ba = _0x3dfb7a.get(_0x4c61fb);
    if (!_0x2aa1ba) {
      let _0x48bbd6;
      let _0x3b86fb;
      const _0x2f3470 = new Promise(function (_0x2e05ff, _0x52723d) {
        _0x48bbd6 = _0x2e05ff;
        _0x3b86fb = _0x52723d;
      });
      _0x2f3470.catch(function () {});
      _0x2aa1ba = {
        promise: _0x2f3470,
        resolve: _0x48bbd6,
        reject: _0x3b86fb
      };
      _0x3dfb7a.set(_0x4c61fb, _0x2aa1ba);
    }
    return _0x2aa1ba.promise;
  }
  function _0x538845(_0x2abf0a, _0x438259, _0x2b1348, _0x3f9fe3, _0x2e3d6b) {
    if (!_0x438259 || typeof _0x438259.then !== "function") {
      if (_0x2e3d6b) {
        _0x2e3d6b.resolve();
      }
      return;
    }
    _0x438259.then(function () {
      if ((_0x5e8915.get(_0x2abf0a) || 0) === _0x2b1348) {
        _0x5d66c4.delete(_0x2abf0a);
        if (_0x3cd91c && !_0x2abf0a.ended && _0x2b0c95(_0x2abf0a, _0x3f9fe3)) {
          _0x5cd63d(_0x2abf0a);
          _0x5e53fb.add(_0x2abf0a);
          if (_0x2da4cb) {
            _0x47892a = true;
            try {
              _0x2da4cb.call(_0x2abf0a);
            } catch (_0x1d0b7b) {}
            _0x47892a = false;
          }
        }
      }
      if (_0x2e3d6b) {
        _0x2e3d6b.resolve();
      }
    }, function (_0x3c78d1) {
      const _0x30f6d5 = (_0x5e8915.get(_0x2abf0a) || 0) === _0x2b1348;
      if (_0x30f6d5 && _0x2abf0a.error) {
        _0x13fd84(_0x2abf0a);
      } else if (_0x30f6d5 && _0x3c78d1 && _0x3c78d1.name === "NotAllowedError" && !_0x2abf0a.ended && _0x2b0c95(_0x2abf0a, _0x3f9fe3)) {
        _0x5cd63d(_0x2abf0a);
        if (_0x3cd91c) {
          _0x5d66c4.delete(_0x2abf0a);
          _0x5e53fb.add(_0x2abf0a);
        } else {
          _0x5d66c4.add(_0x2abf0a);
        }
      }
      if (_0x2e3d6b) {
        _0x2e3d6b.reject(_0x3c78d1);
      }
    });
  }
  if (_0x4a13e5 && _0x10bec5 && _0x2da4cb && !_0x4a13e5.__ssPauseMediaWrapped) {
    try {
      Object.defineProperty(_0x4a13e5, "__ssPauseMediaWrapped", {
        value: true
      });
      _0x4a13e5.play = function () {
        const _0x1ebeab = this;
        _0x5cd63d(_0x1ebeab);
        const _0x48c959 = _0x4607f0(_0x1ebeab);
        const _0x2c17ec = _0x5d8282(_0x1ebeab);
        if (_0x3cd91c) {
          _0x5d66c4.delete(_0x1ebeab);
          _0x5e53fb.add(_0x1ebeab);
          _0x47892a = true;
          try {
            _0x2da4cb.call(_0x1ebeab);
          } catch (_0x2ee5e2) {}
          _0x47892a = false;
          return _0x4a22ac(_0x1ebeab);
        }
        const _0x4677bd = _0x10bec5.apply(_0x1ebeab, arguments);
        _0x538845(_0x1ebeab, _0x4677bd, _0x48c959, _0x2c17ec, null);
        return _0x4677bd;
      };
      _0x4a13e5.pause = function () {
        if (!_0x47892a) {
          _0x13fd84(this);
        }
        return _0x2da4cb.apply(this, arguments);
      };
      if (_0x1bacb1) {
        _0x4a13e5.load = function () {
          _0x13fd84(this);
          return _0x1bacb1.apply(this, arguments);
        };
      }
      const _0x32f845 = Object.getOwnPropertyDescriptor(_0x4a13e5, "src");
      if (_0x32f845 && typeof _0x32f845.set === "function" && typeof _0x32f845.get === "function") {
        Object.defineProperty(_0x4a13e5, "src", {
          configurable: _0x32f845.configurable !== false,
          enumerable: _0x32f845.enumerable !== false,
          get: _0x32f845.get,
          set: function (_0x33067e) {
            _0x13fd84(this);
            return _0x32f845.set.call(this, _0x33067e);
          }
        });
      }
      const _0x46af9f = Object.getOwnPropertyDescriptor(_0x4a13e5, "srcObject");
      if (_0x46af9f && typeof _0x46af9f.set === "function" && typeof _0x46af9f.get === "function") {
        Object.defineProperty(_0x4a13e5, "srcObject", {
          configurable: _0x46af9f.configurable !== false,
          enumerable: _0x46af9f.enumerable !== false,
          get: _0x46af9f.get,
          set: function (_0x35d8a2) {
            _0x13fd84(this);
            return _0x46af9f.set.call(this, _0x35d8a2);
          }
        });
      }
      if (typeof Element !== "undefined" && Element.prototype) {
        const _0x593c42 = Element.prototype.removeAttribute;
        if (typeof _0x593c42 === "function" && !_0x593c42.__ssMediaSrcWrapped) {
          const _0x28a18d = function (_0x577fd2) {
            if (this instanceof HTMLMediaElement && typeof _0x577fd2 === "string" && _0x577fd2.toLowerCase() === "src") {
              _0x13fd84(this);
            }
            return _0x593c42.apply(this, arguments);
          };
          _0x28a18d.__ssMediaSrcWrapped = true;
          Element.prototype.removeAttribute = _0x28a18d;
        }
        const _0x4e31d2 = Element.prototype.setAttribute;
        if (typeof _0x4e31d2 === "function" && !_0x4e31d2.__ssMediaSrcWrapped) {
          const _0x2d0be5 = function (_0x3e2732) {
            if (this instanceof HTMLMediaElement && typeof _0x3e2732 === "string" && _0x3e2732.toLowerCase() === "src") {
              _0x13fd84(this);
            }
            return _0x4e31d2.apply(this, arguments);
          };
          _0x2d0be5.__ssMediaSrcWrapped = true;
          Element.prototype.setAttribute = _0x2d0be5;
        }
      }
      const _0x169fa3 = Object.getOwnPropertyDescriptor(_0x4a13e5, "playbackRate");
      if (_0x169fa3 && typeof _0x169fa3.set === "function" && typeof _0x169fa3.get === "function") {
        Object.defineProperty(_0x4a13e5, "playbackRate", {
          configurable: _0x169fa3.configurable !== false,
          enumerable: _0x169fa3.enumerable !== false,
          get: _0x169fa3.get,
          set: function (_0x4bc8a0) {
            const _0x32e34b = Number(_0x4bc8a0);
            if (!Number.isFinite(_0x32e34b)) {
              return;
            }
            let _0x22ec1c = _0x32e34b;
            if (_0x22ec1c < 0) {
              _0x22ec1c = 0;
            } else if (_0x22ec1c > 0 && _0x22ec1c < 0.0625) {
              _0x22ec1c = 0.0625;
            } else if (_0x22ec1c > 16) {
              _0x22ec1c = 16;
            }
            try {
              _0x169fa3.set.call(this, _0x22ec1c);
            } catch (_0x41ec0d) {}
          }
        });
      }
    } catch (_0x41eb7d) {}
  }
  if (typeof document !== "undefined" && typeof HTMLMediaElement !== "undefined") {
    document.addEventListener("play", function (_0x1aaf79) {
      const _0x539cf0 = _0x1aaf79 && _0x1aaf79.target;
      if (!(_0x539cf0 instanceof HTMLMediaElement) || _0x539cf0.ended) {
        return;
      }
      _0x5cd63d(_0x539cf0);
      if (_0x3cd91c && _0x2da4cb && !_0x539cf0.paused) {
        _0x5e53fb.add(_0x539cf0);
        _0x47892a = true;
        try {
          _0x2da4cb.call(_0x539cf0);
        } catch (_0x135a09) {}
        _0x47892a = false;
      }
    }, true);
  }
  function _0x1cb0a0() {
    _0x14ba53.forEach(function (_0x500eaf) {
      if (_0x500eaf.ownedSuspend || _0x500eaf.sawRunning && _0x500eaf.ctx.state === "running") {
        _0x3b5f71(_0x500eaf, "suspended");
      }
    });
    if (_0x5d66c4.size > 0) {
      const _0x588bd0 = Array.from(_0x5d66c4);
      _0x5d66c4.clear();
      for (let _0x199b89 = 0; _0x199b89 < _0x588bd0.length; _0x199b89++) {
        const _0x404f4e = _0x588bd0[_0x199b89];
        if (!_0x404f4e || _0x404f4e.ended || !_0x51e0f8(_0x404f4e)) {
          _0x13fd84(_0x404f4e);
        } else {
          _0x5cd63d(_0x404f4e);
          _0x5e53fb.add(_0x404f4e);
        }
      }
    }
    if (_0x2da4cb) {
      _0x47892a = true;
      try {
        _0x4664c3.forEach(function (_0x4b13aa) {
          if (!_0x4b13aa || _0x4b13aa.ended || !_0x51e0f8(_0x4b13aa)) {
            _0x13fd84(_0x4b13aa);
            return;
          }
          if (!_0x4b13aa.paused) {
            _0x5e53fb.add(_0x4b13aa);
            try {
              _0x2da4cb.call(_0x4b13aa);
            } catch (_0x7be7f1) {}
          }
        });
      } finally {
        _0x47892a = false;
      }
    }
  }
  function _0x3db58c() {
    _0x14ba53.forEach(function (_0x2f7450) {
      if (_0x2f7450.ownedSuspend) {
        _0x3b5f71(_0x2f7450, "running");
      } else if (_0x2f7450.pausedResumeWaiter) {
        const _0x4f41bf = _0x2f7450.pausedResumeWaiter;
        _0x2f7450.pausedResumeWaiter = null;
        if (_0x2f7450.ctx.state === "running") {
          _0x4f41bf.resolve();
        } else if (_0x2f7450.ctx.state === "closed") {
          _0x4f41bf.reject(new DOMException("AudioContext closed", "InvalidStateError"));
        } else if (_0x2f7450.ctx.state === "suspended" || _0x2f7450.ctx.state === "interrupted") {
          try {
            _0x2f7450.rawResume().then(_0x4f41bf.resolve, _0x4f41bf.reject);
          } catch (_0x46984f) {
            _0x4f41bf.reject(_0x46984f);
          }
        }
      }
    });
    if (_0x10bec5 && _0x5e53fb.size > 0) {
      const _0x5daef4 = Array.from(_0x5e53fb);
      _0x5e53fb.clear();
      for (let _0x20f5b8 = 0; _0x20f5b8 < _0x5daef4.length; _0x20f5b8++) {
        const _0x2ebf8b = _0x5daef4[_0x20f5b8];
        if (!_0x2ebf8b || _0x2ebf8b.ended || !_0x51e0f8(_0x2ebf8b)) {
          _0x13fd84(_0x2ebf8b);
          continue;
        }
        if (!_0x3cd91c && _0x2ebf8b.paused) {
          const _0x153fa2 = _0x3dfb7a.get(_0x2ebf8b);
          if (_0x153fa2) {
            _0x3dfb7a.delete(_0x2ebf8b);
          }
          const _0x4412ee = _0x4607f0(_0x2ebf8b);
          const _0x25cb37 = _0x5d8282(_0x2ebf8b);
          try {
            const _0xe042ec = _0x10bec5.call(_0x2ebf8b);
            _0x538845(_0x2ebf8b, _0xe042ec, _0x4412ee, _0x25cb37, _0x153fa2 || null);
          } catch (_0x32dda5) {
            if (_0x153fa2) {
              _0x153fa2.reject(_0x32dda5);
            }
          }
        }
      }
    }
  }
  function _0x25472d() {
    if (_0x3cd91c) {
      return;
    }
    _0x14ba53.forEach(function (_0x252d5f) {
      if ((_0x252d5f.ctx.state === "suspended" || _0x252d5f.ctx.state === "interrupted") && !_0x252d5f.ownedSuspend) {
        try {
          _0x252d5f.rawResume().catch(function () {});
        } catch (_0x78f0b2) {}
      }
    });
    if (_0x10bec5 && _0x5d66c4.size > 0) {
      const _0x3d6b80 = Array.from(_0x5d66c4);
      _0x5d66c4.clear();
      for (let _0x1fc54b = 0; _0x1fc54b < _0x3d6b80.length; _0x1fc54b++) {
        const _0x404537 = _0x3d6b80[_0x1fc54b];
        if (!_0x404537 || _0x404537.ended || !_0x51e0f8(_0x404537)) {
          _0x13fd84(_0x404537);
          continue;
        }
        if (_0x404537.paused) {
          _0x5cd63d(_0x404537);
          const _0x16243a = _0x4607f0(_0x404537);
          const _0x5f1844 = _0x5d8282(_0x404537);
          try {
            const _0x304675 = _0x10bec5.call(_0x404537);
            _0x538845(_0x404537, _0x304675, _0x16243a, _0x5f1844, null);
          } catch (_0x2baf9e) {}
        }
      }
    }
  }
  window.addEventListener("pointerdown", _0x25472d, true);
  window.addEventListener("mousedown", _0x25472d, true);
  window.addEventListener("touchstart", _0x25472d, true);
  window.addEventListener("keydown", _0x25472d, true);
  const _0x1b2273 = window.setInterval;
  window.setInterval = function (_0x25ba6c, _0x3cd803) {
    let _0xaaf109 = false;
    try {
      _0xaaf109 = typeof _0x25ba6c === "function" && String(_0x25ba6c).indexOf("dynCall_vi") !== -1;
    } catch (_0x4d54e6) {}
    if (_0xaaf109) {
      _0x46690a++;
      const _0x3ed465 = _0x25ba6c;
      _0x25ba6c = function () {
        if (_0x3cd91c) {
          return;
        }
        return _0x3ed465.apply(this, arguments);
      };
    }
    const _0x555d41 = [_0x25ba6c, _0x3cd803].concat(Array.prototype.slice.call(arguments, 2));
    return _0x1b2273.apply(window, _0x555d41);
  };
  const _0x241439 = document.createElement("style");
  _0x241439.textContent = "\n#ss-pause-veil{\n  position:fixed;inset:0;z-index:200000;display:none;flex-direction:column;\n  align-items:center;justify-content:center;gap:8px;\n  background:rgba(11,13,17,.84);\n  color:#e6edf3;text-align:center;user-select:none;cursor:pointer;\n  font-family:ui-monospace,\"Cascadia Code\",\"JetBrains Mono\",Consolas,monospace;\n}\n#ss-pause-veil.ss-on{display:flex}\n#ss-pause-veil b{\n  display:block;font:600 22px/1.2 ui-monospace,\"Cascadia Code\",\"JetBrains Mono\",Consolas,monospace;\n  letter-spacing:.18em;text-indent:.18em;text-transform:uppercase;color:#58d5c9;\n}\n#ss-pause-veil span{\n  display:block;font:12px/1.4 ui-monospace,\"Cascadia Code\",\"JetBrains Mono\",Consolas,monospace;\n  color:#8b949e;\n}";
  (document.head || document.documentElement).appendChild(_0x241439);
  const _0x32c826 = document.createElement("div");
  _0x32c826.id = "ss-pause-veil";
  const _0xaf2935 = document.createElement("b");
  _0xaf2935.textContent = "PAUSED";
  const _0x5d32b0 = document.createElement("span");
  _0x5d32b0.textContent = "click to resume";
  _0x32c826.appendChild(_0xaf2935);
  _0x32c826.appendChild(_0x5d32b0);
  function _0x4e1c24() {
    if (document.body && !_0x32c826.isConnected) {
      document.body.appendChild(_0x32c826);
    }
  }
  if (document.body) {
    _0x4e1c24();
  } else {
    document.addEventListener("DOMContentLoaded", _0x4e1c24, {
      once: true
    });
  }
  function _0x159338(_0x49e18c) {
    if (!_0x49e18c || typeof _0x49e18c !== "object" && typeof _0x49e18c !== "function") {
      return false;
    }
    const _0x4245df = _0x5c6fe3.get(_0x49e18c);
    if (_0x4245df && _0x49e18c.preMainLoop === _0x4245df.fn) {
      _0x760407 = _0x49e18c;
      _0xf94511 = _0x4245df.fn;
      return true;
    }
    const _0x4499a9 = typeof _0x49e18c.preMainLoop === "function" ? _0x49e18c.preMainLoop : null;
    const _0x17b1b3 = function () {
      if (_0x3cd91c) {
        return false;
      }
      if (_0x4499a9) {
        return _0x4499a9.apply(this, arguments);
      } else {
        return true;
      }
    };
    try {
      _0x49e18c.preMainLoop = _0x17b1b3;
      if (_0x49e18c.preMainLoop !== _0x17b1b3) {
        return false;
      }
    } catch (_0x272d37) {
      return false;
    }
    _0x5c6fe3.set(_0x49e18c, {
      fn: _0x17b1b3,
      prev: _0x4499a9
    });
    _0x760407 = _0x49e18c;
    _0xf94511 = _0x17b1b3;
    try {
      _0x49e18c.__ssPauseGate = true;
    } catch (_0x111e15) {}
    return true;
  }
  function _0x221633() {
    _0x3cd91c = true;
    _0x159338(_0x537bb9());
    _0x1cb0a0();
    _0x32c826.classList.add("ss-on");
  }
  function _0x5d65cf() {
    _0x159338(_0x537bb9());
    _0x3cd91c = false;
    _0x3db58c();
    _0x32c826.classList.remove("ss-on");
  }
  const _0x7f6fbd = function () {
    return document.hidden || typeof document.hasFocus === "function" && !document.hasFocus();
  };
  _0x1b2273.call(window, function () {
    try {
      const _0x5196d3 = _0x537bb9();
      if (_0x5196d3 && (_0x5196d3 !== _0x760407 || _0x5196d3.preMainLoop !== _0xf94511)) {
        _0x159338(_0x5196d3);
      }
    } catch (_0x43f366) {}
  }, 100);
  window.addEventListener("blur", function () {
    if (!_0x29664b) {
      _0x221633();
    }
  });
  window.addEventListener("focus", function () {
    if (!_0x7f6fbd()) {
      _0x5d65cf();
    }
  });
  document.addEventListener("visibilitychange", function () {
    if (_0x7f6fbd()) {
      if (!_0x29664b) {
        _0x221633();
      }
    } else {
      _0x5d65cf();
    }
  });
  function _0x455d50() {
    _0x159338(_0x537bb9());
    if (!_0x29664b) {
      if (_0x7f6fbd()) {
        _0x221633();
      } else {
        _0x5d65cf();
      }
    }
  }
  _0x455d50();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", _0x455d50, {
      once: true
    });
  }
  window.__ssPause = {
    pause: _0x221633,
    resume: _0x5d65cf,
    state: function () {
      const _0x51d1e1 = _0x537bb9();
      const _0xdc0bd9 = _0x51d1e1 && _0x5c6fe3.get(_0x51d1e1);
      const _0x3cb689 = Boolean(_0xdc0bd9 && _0x51d1e1.preMainLoop === _0xdc0bd9.fn);
      let _0x27071f = null;
      _0x14ba53.forEach(function (_0x57b4ad) {
        if (!_0x27071f) {
          _0x27071f = _0x57b4ad;
        }
      });
      return {
        paused: _0x3cd91c,
        hasModule: Boolean(_0x51d1e1),
        gateArmed: _0x3cb689,
        engineTicksWrapped: _0x46690a,
        nopause: _0x29664b,
        gateSays: _0x3cb689 ? _0x3cd91c ? false : _0xdc0bd9.prev ? null : true : null,
        audioContexts: _0x14ba53.size,
        audioState: _0x27071f ? _0x27071f.ctx.state : null,
        ownedAudioSuspend: Boolean(_0x27071f && _0x27071f.ownedSuspend),
        sawAudioRunning: Boolean(_0x27071f && _0x27071f.sawRunning),
        knownMediaCount: _0x4664c3.size,
        pausedMediaCount: _0x5e53fb.size,
        autoplayBlockedMediaCount: _0x5d66c4.size
      };
    }
  };
})();