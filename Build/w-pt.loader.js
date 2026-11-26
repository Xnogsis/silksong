function createUnityInstance(e, t, n) {
  function r(e, n) {
    if (!r.aborted && t.showBanner) {
      if (n == "error") {
        r.aborted = true;
      }
      return t.showBanner(e, n);
    }
    switch (n) {
      case "error":
        console.error(e);
        break;
      case "warning":
        console.warn(e);
        break;
      default:
        console.log(e);
    }
  }
  function a(e) {
    var t = e.reason || e.error;
    var n = t ? t.toString() : e.message || e.reason || "";
    var r = t && t.stack ? t.stack.toString() : "";
    if ((n += "\n" + (r = r.startsWith(n) ? r.substring(n.length) : r).trim()) && s.stackTraceRegExp && s.stackTraceRegExp.test(n)) {
      S(n, e.filename || t && (t.fileName || t.sourceURL) || "", e.lineno || t && (t.lineNumber || t.line) || 0);
    }
  }
  function o(e, t, n) {
    var r = e[t];
    if (r === undefined || !r) {
      console.warn("Config option \"" + t + "\" is missing or empty. Falling back to default value: \"" + n + "\". Consider updating your WebGL template to include the missing config option.");
      e[t] = n;
    }
  }
  
  n = n || function () {};
  var i;
  var s = {
    canvas: e,
    webglContextAttributes: {
      preserveDrawingBuffer: false,
      powerPreference: 2
    },
    wasmFileSize: 82574276,
    cacheControl: function (e) {
      if (e == s.dataUrl || e.match(/\.bundle/)) {
        return "must-revalidate";
      } else {
        return "no-store";
      }
    },
    streamingAssetsUrl: "StreamingAssets",
    downloadProgress: {},
    deinitializers: [],
    intervals: {},
    setInterval: function (e, t) {
      e = window.setInterval(e, t);
      this.intervals[e] = true;
      return e;
    },
    clearInterval: function (e) {
      delete this.intervals[e];
      window.clearInterval(e);
    },
    preRun: [],
    postRun: [],
    print: function (e) {
      console.log(e);
    },
    printErr: function (e) {
      console.error(e);
      if (typeof e == "string" && e.indexOf("wasm streaming compile failed") != -1) {
        if (e.toLowerCase().indexOf("mime") != -1) {
          r("HTTP Response Header \"Content-Type\" configured incorrectly on the server for file " + s.codeUrl + " , should be \"application/wasm\". Startup time performance will suffer.", "warning");
        } else {
          r("WebAssembly streaming compilation failed! This can happen for example if \"Content-Encoding\" HTTP header is incorrectly enabled on the server for file " + s.codeUrl + ", but the file is not pre-compressed on disk (or vice versa). Check the Network tab in browser Devtools to debug server header configuration.", "warning");
        }
      }
    },
    locateFile: function (e) {
      return e;
    },
    disabledCanvasEvents: ["contextmenu", "dragstart"]
  };
  o(t, "companyName", "Unity");
  o(t, "productName", "WebGL Player");
  o(t, "productVersion", "1.0");
  for (i in t) {
    s[i] = t[i];
  }
  s.streamingAssetsUrl = t.streamingAssetsUrl && /^https?:\/\//.test(t.streamingAssetsUrl) ? t.streamingAssetsUrl : new URL("StreamingAssets", document.querySelector("base").href).href;
  var l = s.disabledCanvasEvents.slice();
  function c(e) {
    e.preventDefault();
  }
  l.forEach(function (t) {
    e.addEventListener(t, c);
  });
  window.addEventListener("error", a);
  window.addEventListener("unhandledrejection", a);
  var d = "";
  var u = "";
  function f(t) {
    if (document.webkitCurrentFullScreenElement === e) {
      if (e.style.width) {
        d = e.style.width;
        u = e.style.height;
        e.style.width = "100%";
        e.style.height = "100%";
      }
    } else if (d) {
      e.style.width = d;
      e.style.height = u;
      u = d = "";
    }
  }
  document.addEventListener("webkitfullscreenchange", f);
  s.deinitializers.push(function () {
    s.disableAccessToMediaDevices();
    l.forEach(function (t) {
      e.removeEventListener(t, c);
    });
    window.removeEventListener("error", a);
    window.removeEventListener("unhandledrejection", a);
    document.removeEventListener("webkitfullscreenchange", f);
    for (var t in s.intervals) {
      window.clearInterval(t);
    }
    s.intervals = {};
  });
  s.QuitCleanup = function () {
    for (var e = 0; e < s.deinitializers.length; e++) {
      s.deinitializers[e]();
    }
    s.deinitializers = [];
    if (typeof s.onQuit == "function") {
      s.onQuit();
    }
  };
  var h;
  var m;
  var b;
  var p;
  var g;
  var w;
  var v;
  var y;
  var k;
  var _ = {
    Module: s,
    SetFullscreen: function () {
      if (s.SetFullscreen) {
        return s.SetFullscreen.apply(s, arguments);
      }
      s.print("Failed to set Fullscreen mode: Player not loaded yet.");
    },
    SendMessage: function () {
      if (s.SendMessage) {
        return s.SendMessage.apply(s, arguments);
      }
      s.print("Failed to execute SendMessage: Player not loaded yet.");
    },
    Quit: function () {
      return new Promise(function (e, t) {
        s.shouldQuit = true;
        s.onQuit = e;
      });
    },
    GetMetricsInfo: function () {
      var e = Number(s._getMetricsInfo()) >>> 0;
      var t = 4 + e >>> 0;
      var n = 4 + t >>> 0;
      var r = 8 + n >>> 0;
      var a = 8 + r >>> 0;
      var o = 4 + a >>> 0;
      var i = 4 + o >>> 0;
      var l = 8 + i >>> 0;
      var c = 8 + l >>> 0;
      var d = 4 + c >>> 0;
      var u = 4 + d >>> 0;
      var f = 4 + u >>> 0;
      return {
        totalWASMHeapSize: s.HEAPU32[e >>> 2],
        usedWASMHeapSize: s.HEAPU32[t >>> 2],
        totalJSHeapSize: s.HEAPF64[n >>> 3],
        usedJSHeapSize: s.HEAPF64[r >>> 3],
        pageLoadTime: s.HEAPU32[a >>> 2],
        pageLoadTimeToFrame1: s.HEAPU32[o >>> 2],
        fps: s.HEAPF64[i >>> 3],
        movingAverageFps: s.HEAPF64[l >>> 3],
        assetLoadTime: s.HEAPU32[c >>> 2],
        webAssemblyStartupTime: s.HEAPU32[d >>> 2] - (s.webAssemblyTimeStart || 0),
        codeDownloadTime: s.HEAPU32[u >>> 2],
        gameStartupTime: s.HEAPU32[f >>> 2],
        numJankedFrames: s.HEAPU32[4 + f >>> 2]
      };
    }
  };
  function S(e, t, n) {
    if (e.indexOf("fullscreen error") == -1) {
      if (s.startupErrorHandler) {
        s.startupErrorHandler(e, t, n);
      } else if (!s.errorHandler || !s.errorHandler(e, t, n)) {
        console.log("Invoking error handler due to\n" + e);
        if (typeof dump == "function") {
          dump("Invoking error handler due to\n" + e);
        }
        if (!S.didShowErrorMessage) {
          if ((e = "An error occurred running the Unity content on this page. See your browser JavaScript console for more info. The error was:\n" + e).indexOf("DISABLE_EXCEPTION_CATCHING") != -1) {
            e = "An exception has occurred, but exception handling has been disabled in this build. If you are the developer of this content, enable exceptions in your project WebGL player settings to be able to catch the exception or see the stack trace.";
          } else if (e.indexOf("Cannot enlarge memory arrays") != -1) {
            e = "Out of memory. If you are the developer of this content, try allocating more memory to your WebGL build in the WebGL player settings.";
          } else if (e.indexOf("Invalid array buffer length") != -1 || e.indexOf("Invalid typed array length") != -1 || e.indexOf("out of memory") != -1 || e.indexOf("could not allocate memory") != -1) {
            e = "The browser could not allocate enough memory for the WebGL content. If you are the developer of this content, try allocating less memory to your WebGL build in the WebGL player settings.";
          }
          alert(e);
          S.didShowErrorMessage = true;
        }
      }
    }
  }
  var x = false;
  function E(e, t) {
    if (!x && e != "symbolsUrl") {
      var r = s.downloadProgress[e];
      r = r || (s.downloadProgress[e] = {
        started: false,
        finished: false,
        lengthComputable: false,
        total: 0,
        loaded: 0
      });
      if (typeof t == "object" && (t.type == "progress" || t.type == "load")) {
        if (!r.started) {
          r.started = true;
          r.lengthComputable = t.lengthComputable;
        }
        r.total = t.total;
        r.loaded = t.loaded;
        if (t.type == "load") {
          r.finished = true;
        }
      }
      var a = 0;
      var o = 0;
      var i = 0;
      var l = 0;
      var c = 0;
      for (e in s.downloadProgress) {
        if (!(r = s.downloadProgress[e]).started) {
          return;
        }
        i++;
        if (r.lengthComputable) {
          a += r.loaded;
          o += r.total;
          l++;
        } else if (!r.finished) {
          c++;
        }
      }
      n((i ? (i - c - (o ? l * (o - a) / o : 0)) / i : 0) * 0.9);
    }
  }
  function A() {
    var e = this;
    this.isConnected = this.connect().then(function () {
      return e.cleanUpCache();
    });
    this.isConnected.catch(function (e) {
      e = "Error when initializing cache: " + e;
      console.log("[UnityCache] " + e);
    });
  }
  function C(e) {
    console.log("[UnityCache] " + e);
  }
  function U(e) {
    U.link = U.link || document.createElement("a");
    U.link.href = e;
    return U.link.href;
  }
  s.SystemInfo = function () {
    var e;
    var t;
    var n;
    var r;
    var a;
    var o;
    var i = navigator.userAgent + " ";
    var s = [["Firefox", "Firefox"], ["OPR", "Opera"], ["Edg", "Edge"], ["SamsungBrowser", "Samsung Browser"], ["Trident", "Internet Explorer"], ["MSIE", "Internet Explorer"], ["Chrome", "Chrome"], ["CriOS", "Chrome on iOS Safari"], ["FxiOS", "Firefox on iOS Safari"], ["Safari", "Safari"]];
    function l(e, t, n) {
      return (e = RegExp(e, "i").exec(t)) && e[n];
    }
    for (var c = 0; c < s.length; ++c) {
      if (t = l(s[c][0] + "[/ ](.*?)[ \\)]", i, 1)) {
        e = s[c][1];
        break;
      }
    }
    if (e == "Safari") {
      t = l("Version/(.*?) ", i, 1);
    }
    if (e == "Internet Explorer") {
      t = l("rv:(.*?)\\)? ", i, 1) || t;
    }
    for (var d = [["Windows (.*?)[;)]", "Windows"], ["Android ([0-9_.]+)", "Android"], ["iPhone OS ([0-9_.]+)", "iPhoneOS"], ["iPad.*? OS ([0-9_.]+)", "iPadOS"], ["FreeBSD( )", "FreeBSD"], ["OpenBSD( )", "OpenBSD"], ["Linux|X11()", "Linux"], ["Mac OS X ([0-9_\\.]+)", "MacOS"], ["bot|google|baidu|bing|msn|teoma|slurp|yandex", "Search Bot"]], u = 0; u < d.length; ++u) {
      if (r = l(d[u][0], i, 1)) {
        n = d[u][1];
        r = r.replace(/_/g, ".");
        break;
      }
    }
    function f() {
      try {
        if (window.WebAssembly) {
          if (WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 4, 1, 96, 0, 0, 3, 2, 1, 0, 5, 3, 1, 0, 1, 10, 13, 1, 11, 0, 65, 0, 65, 0, 65, 1, 252, 11, 0, 11]))) {
            if (WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 4, 1, 96, 0, 0, 3, 2, 1, 0, 10, 11, 1, 9, 1, 1, 125, 32, 0, 252, 0, 26, 11]))) {
              if (WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 4, 1, 96, 0, 0, 3, 2, 1, 0, 10, 10, 1, 8, 1, 1, 126, 32, 0, 194, 26, 11]))) {
                if (WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 4, 1, 96, 0, 0, 3, 2, 1, 0, 10, 9, 1, 7, 0, 65, 0, 253, 15, 26, 11]))) {
                  return !!WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 4, 1, 96, 0, 0, 3, 2, 1, 0, 10, 10, 1, 8, 0, 6, 64, 1, 25, 1, 11, 11])) || "wasm-exceptions";
                } else {
                  return "wasm-simd128";
                }
              } else {
                return "sign-extend";
              }
            } else {
              return "non-trapping fp-to-int";
            }
          } else {
            return "bulk-memory";
          }
        } else {
          return "WebAssembly";
        }
      } catch (e) {
        return "Exception: " + e;
      }
    }
    r = {
      "NT 5.0": "2000",
      "NT 5.1": "XP",
      "NT 5.2": "Server 2003",
      "NT 6.0": "Vista",
      "NT 6.1": "7",
      "NT 6.2": "8",
      "NT 6.3": "8.1",
      "NT 10.0": "10"
    }[r] || r;
    webgpuVersion = 0;
    if (h = document.createElement("canvas")) {
      o = (m = h.getContext("webgl2")) ? 2 : 0;
      if (!m) {
        if (m = h && h.getContext("webgl")) {
          o = 1;
        }
      }
      if (m) {
        a = m.getExtension("WEBGL_debug_renderer_info") && m.getParameter(37446) || m.getParameter(7937);
      }
      webgpuVersion = navigator.gpu ? 1 : 0;
    }
    var h = typeof SharedArrayBuffer != "undefined";
    var m = typeof WebAssembly == "object" && typeof WebAssembly.compile == "function";
    var b = m && f() === true;
    return {
      width: screen.width,
      height: screen.height,
      userAgent: i.trim(),
      browser: e || "Unknown browser",
      browserVersion: t || "Unknown version",
      mobile: /Mobile|Android|iP(ad|hone)/.test(navigator.appVersion),
      os: n || "Unknown OS",
      osVersion: r || "Unknown OS Version",
      gpu: a || "Unknown GPU",
      language: navigator.userLanguage || navigator.language,
      hasWebGL: o,
      hasWebGPU: webgpuVersion,
      hasCursorLock: !!document.body.requestPointerLock,
      hasFullscreen: !!document.body.requestFullscreen || !!document.body.webkitRequestFullscreen,
      hasThreads: h,
      hasWasm: m,
      hasWasm2023: b,
      missingWasm2023Feature: b ? null : f(),
      hasWasmThreads: false
    };
  }();
  s.abortHandler = function (e) {
    S(e, "", 0);
    return true;
  };
  Error.stackTraceLimit = Math.max(Error.stackTraceLimit || 0, 50);
  s.readBodyWithProgress = function (e, t, n, r) {
    var a = !!r && !!n;
    var o = e.body ? e.body.getReader() : undefined;
    var i = e.headers.get("Content-Length") !== null && e.headers.get("Content-Length") !== undefined;
    var s = function (e, t) {
      if (!t) {
        return 0;
      }
      t = e.headers.get("Content-Encoding");
      var n = parseInt(e.headers.get("Content-Length"));
      var r = 536870912;
      switch (t) {
        case "br":
          return Math.min(Math.round(n * 2), r);
        case "gzip":
          return Math.min(Math.round(n * 1.6), r);
        default:
          return n;
      }
    }(e, i);
    var l = a ? null : new Uint8Array(s);
    var c = a ? null : [];
    var d = 0;
    var u = 0;
    if (!i) {
      console.warn("[UnityCache] Response is served without Content-Length header. Please reconfigure server to include valid Content-Length for better download performance.");
    }
    return function r() {
      if (o === undefined) {
        return e.arrayBuffer().then(function (r) {
          var o = new Uint8Array(r);
          t({
            type: "progress",
            response: e,
            total: r.length,
            loaded: 0,
            lengthComputable: i,
            chunk: n ? o : null
          });
          if (a) {
            return o.length;
          } else {
            return o;
          }
        });
      } else {
        return o.read().then(function (o) {
          if (o.done) {
            if (a) {
              return d;
            }
            if (d === s) {
              return l;
            }
            if (d < s) {
              return l.slice(0, d);
            }
            var f = new Uint8Array(d);
            f.set(l, 0);
            var h = u;
            for (var m = 0; m < c.length; ++m) {
              f.set(c[m], h);
              h += c[m].length;
            }
            return f;
          }
          if (a) {
            d += o.value.length;
            t({
              type: "progress",
              response: e,
              total: Math.max(s, d),
              loaded: d,
              lengthComputable: i,
              chunk: n ? o.value : null
            });
            return r();
          } else {
            if (d + o.value.length <= l.length) {
              l.set(o.value, d);
              u = d + o.value.length;
            } else {
              c.push(o.value);
            }
            d += o.value.length;
            t({
              type: "progress",
              response: e,
              total: Math.max(s, d),
              loaded: d,
              lengthComputable: i,
              chunk: n ? o.value : null
            });
            return r();
          }
        });
      }
    }().then(function (n) {
      if (a) {
        var r = typeof n == "number" ? n : n.length;
        t({
          type: "load",
          response: e,
          total: r,
          loaded: r,
          lengthComputable: i,
          chunk: null
        });
        e.parsedBody = null;
        e.downloadedLength = r;
        return e;
      }
      t({
        type: "load",
        response: e,
        total: n.length,
        loaded: n.length,
        lengthComputable: i,
        chunk: null
      });
      e.parsedBody = n;
      return e;
    });
  };
  s.fetchWithProgress = function (e, t) {
    function n() {}
    if (t && t.onProgress) {
      n = t.onProgress;
    }
    return fetch(e, t).then(function (e) {
      return s.readBodyWithProgress(e, n, t.enableStreamingDownload, t && t.skipBodyRetention);
    });
  };
  h = {
    name: "UnityCache",
    version: 4
  };
  m = {
    name: "RequestMetaDataStore",
    version: 1
  };
  b = "RequestStore";
  p = "WebAssembly";
  g = window.indexedDB || window.mozIndexedDB || window.webkitIndexedDB || window.msIndexedDB;
  w = null;
  A.getInstance = function () {
    return w = w || new A();
  };
  A.destroyInstance = function () {
    if (w) {
      return w.close().then(function () {
        w = null;
      });
    } else {
      return Promise.resolve();
    }
  };
  A.prototype.clearCache = function () {
    var e = this;
    return this.isConnected.then(function () {
      return e.execute(m.name, "clear", []);
    }).then(function () {
      return e.cache.keys();
    }).then(function t(n) {
      var r;
      if (n.length === 0) {
        return Promise.resolve();
      } else {
        r = n.pop();
        return e.cache.delete(r).then(function () {
          return t(n);
        });
      }
    });
  };
  A.UnityCacheDatabase = h;
  A.RequestMetaDataStore = m;
  A.MaximumCacheSize = 1073741824;
  A.prototype.loadRequest = function (e) {
    var t = this;
    return t.isConnected.then(function () {
      return Promise.all([t.cache.match(e), t.loadRequestMetaData(e)]);
    }).then(function (e) {
      if (e[0] !== undefined && e[1] !== undefined) {
        return {
          response: e[0],
          metaData: e[1]
        };
      }
    });
  };
  A.prototype.loadRequestMetaData = function (e) {
    e = typeof e == "string" ? e : e.url;
    return this.execute(m.name, "get", [e]);
  };
  A.prototype.updateRequestMetaData = function (e) {
    return this.execute(m.name, "put", [e]);
  };
  A.prototype.storeRequest = function (e, t) {
    var n = this;
    return n.isConnected.then(function () {
      return n.cache.put(e, t);
    });
  };
  A.prototype.close = function () {
    return this.isConnected.then(function () {
      if (this.database) {
        this.database.close();
        this.database = null;
      }
      this.cache &&= null;
    }.bind(this));
  };
  A.prototype.connect = function () {
    var e = this;
    if (g === undefined) {
      return Promise.reject(new Error("Could not connect to cache: IndexedDB is not supported."));
    } else if (window.caches === undefined) {
      return Promise.reject(new Error("Could not connect to cache: Cache API is not supported."));
    } else {
      return new Promise(function (t, n) {
        try {
          function r() {
            if (e.openDBTimeout) {
              clearTimeout(e.openDBTimeout);
              e.openDBTimeout = null;
            }
          }
          e.openDBTimeout = setTimeout(function () {
            if (e.database === undefined) {
              n(new Error("Could not connect to cache: Database timeout."));
            }
          }, 20000);
          var a = g.open(h.name, h.version);
          a.onupgradeneeded = e.upgradeDatabase.bind(e);
          a.onsuccess = function (n) {
            r();
            e.database = n.target.result;
            t();
          };
          a.onerror = function (t) {
            r();
            e.database = null;
            n(new Error("Could not connect to database."));
          };
        } catch (a) {
          r();
          e.database = null;
          e.cache = null;
          n(new Error("Could not connect to cache: Could not connect to database."));
        }
      }).then(function () {
        var e = h.name + "_" + s.companyName + "_" + s.productName;
        return caches.open(e);
      }).then(function (t) {
        e.cache = t;
      });
    }
  };
  A.prototype.upgradeDatabase = function (e) {
    var t;
    if (!(e = e.target.result).objectStoreNames.contains(m.name)) {
      t = e.createObjectStore(m.name, {
        keyPath: "url"
      });
      ["accessedAt", "updatedAt"].forEach(function (e) {
        t.createIndex(e, e);
      });
    }
    if (e.objectStoreNames.contains(b)) {
      e.deleteObjectStore(b);
    }
    if (e.objectStoreNames.contains(p)) {
      e.deleteObjectStore(p);
    }
  };
  A.prototype.execute = function (e, t, n) {
    return this.isConnected.then(function () {
      return new Promise(function (r, a) {
        try {
          var o;
          var i;
          var s;
          if (this.database === null) {
            a(new Error("indexedDB access denied"));
          } else {
            o = ["put", "delete", "clear"].indexOf(t) != -1 ? "readwrite" : "readonly";
            i = this.database.transaction([e], o).objectStore(e);
            if (t == "openKeyCursor") {
              i = i.index(n[0]);
              n = n.slice(1);
            }
            (s = i[t].apply(i, n)).onsuccess = function (e) {
              r(e.target.result);
            };
            s.onerror = function (e) {
              a(e);
            };
          }
        } catch (o) {
          a(o);
        }
      }.bind(this));
    }.bind(this));
  };
  A.prototype.getMetaDataEntries = function () {
    var e = this;
    var t = 0;
    var n = [];
    return new Promise(function (r, a) {
      var o = e.database.transaction([m.name], "readonly").objectStore(m.name).openCursor();
      o.onsuccess = function (e) {
        if (e = e.target.result) {
          t += e.value.size;
          n.push(e.value);
          e.continue();
        } else {
          r({
            metaDataEntries: n,
            cacheSize: t
          });
        }
      };
      o.onerror = function (e) {
        a(e);
      };
    });
  };
  A.prototype.cleanUpCache = function () {
    var e = this;
    return this.getMetaDataEntries().then(function (t) {
      for (var n = t.metaDataEntries, r = t.cacheSize, a = [], o = [], i = 0; i < n.length; ++i) {
        if (n[i].version == s.productVersion) {
          o.push(n[i]);
        } else {
          a.push(n[i]);
          r -= n[i].size;
        }
      }
      o.sort(function (e, t) {
        return e.accessedAt - t.accessedAt;
      });
      i = 0;
      for (; i < o.length && !(r < A.MaximumCacheSize); ++i) {
        a.push(o[i]);
        r -= o[i].size;
      }
      return function t() {
        var n;
        if (a.length === 0) {
          return Promise.resolve();
        } else {
          n = a.pop();
          return e.cache.delete(n.url).then(function (t) {
            if (t) {
              r = n.url;
              return new Promise(function (t, n) {
                var a = e.database.transaction([m.name], "readwrite");
                a.objectStore(m.name).delete(r);
                a.oncomplete = t;
                a.onerror = n;
              });
            }
            var r;
          }).then(t);
        }
      }();
    });
  };
  s.UnityCache = A;
  v = s.UnityCache;
  y = s.fetchWithProgress;
  k = s.readBodyWithProgress;
  s.cachedFetch = function (e, t) {
    var n;
    var r;
    var a = v.getInstance();
    var o = U(typeof e == "string" ? e : e.url);
    var i = {
      enabled: (n = o, (!(r = t) || !r.method || r.method === "GET") && (!r || ["must-revalidate", "immutable"].indexOf(r.control) != -1) && !!n.match("^https?://"))
    };
    function s(e, t) {
      return fetch(e, t).then(function (n) {
        var r;
        if (!i.enabled || i.revalidated) {
          return n;
        } else if (n.status === 304) {
          i.revalidated = true;
          a.updateRequestMetaData(i.metaData).then(function () {
            C("'" + i.metaData.url + "' successfully revalidated and served from the browser cache");
          }).catch(function (e) {
            C("'" + i.metaData.url + "' successfully revalidated but not stored in the browser cache due to the error: " + e);
          });
          return k(i.response, t.onProgress, t.enableStreamingDownload, !!t && !!t.skipBodyRetention);
        } else if (n.status == 200) {
          i.response = n;
          i.metaData.updatedAt = i.metaData.accessedAt;
          i.revalidated = true;
          r = n.clone();
          return k(n, t.onProgress, t.enableStreamingDownload, !!t && !!t.skipBodyRetention).then(function (t) {
            i.metaData.size = t.parsedBody ? t.parsedBody.length : t.downloadedLength || 0;
            Promise.all([a.storeRequest(e, r), a.updateRequestMetaData(i.metaData)]).then(function () {
              C("'" + o + "' successfully downloaded and stored in the browser cache");
            }).catch(function (e) {
              C("'" + o + "' successfully downloaded but not stored in the browser cache due to the error: " + e);
            });
            return t;
          });
        } else {
          C("'" + o + "' request failed with status: " + n.status + " " + n.statusText);
          return k(n, t.onProgress, t.enableStreamingDownload, !!t && !!t.skipBodyRetention);
        }
      });
    }
    if (t) {
      i.control = t.control;
      i.companyName = t.companyName;
      i.productName = t.productName;
      i.productVersion = t.productVersion;
    }
    i.revalidated = false;
    i.metaData = {
      url: o,
      accessedAt: Date.now(),
      version: i.productVersion
    };
    i.response = null;
    if (i.enabled) {
      return a.loadRequest(o).then(function (n) {
        var r;
        var l;
        var c;
        if (n) {
          r = n.response;
          l = n.metaData;
          i.response = r;
          i.metaData.size = l.size;
          i.metaData.updatedAt = l.updatedAt;
          if (i.control == "immutable") {
            i.revalidated = true;
            a.updateRequestMetaData(l).then(function () {
              C("'" + i.metaData.url + "' served from the browser cache without revalidation");
            });
            return k(r, t.onProgress, t.enableStreamingDownload, !!t && !!t.skipBodyRetention);
          } else {
            n = o;
            if ((c = window.location.href.match(/^[a-z]+:\/\/[^\/]+/)) && !n.lastIndexOf(c[0], 0) || !r.headers.get("Last-Modified") && !r.headers.get("ETag")) {
              n = (t = t || {}).headers || {};
              t.headers = n;
              if (r.headers.get("Last-Modified")) {
                n["If-Modified-Since"] = r.headers.get("Last-Modified");
                n["Cache-Control"] = "no-cache";
              } else if (r.headers.get("ETag")) {
                n["If-None-Match"] = r.headers.get("ETag");
                n["Cache-Control"] = "no-cache";
              }
              return s(e, t);
            } else {
              return fetch(o, {
                method: "HEAD"
              }).then(function (n) {
                i.revalidated = ["Last-Modified", "ETag"].every(function (e) {
                  return !r.headers.get(e) || r.headers.get(e) == n.headers.get(e);
                });
                if (i.revalidated) {
                  a.updateRequestMetaData(l).then(function () {
                    C("'" + i.metaData.url + "' successfully revalidated and served from the browser cache");
                  });
                  return k(i.response, t.onProgress, t.enableStreamingDownload, !!t && !!t.skipBodyRetention);
                } else {
                  return s(e, t);
                }
              });
            }
          }
        } else {
          return s(e, t);
        }
      }).catch(function (n) {
        C("Failed to load '" + i.metaData.url + "' from browser cache due to the error: " + n);
        return y(e, t);
      });
    } else {
      return y(e, t);
    }
  };
  var D = {
    gzip: {
      require: function (e) {
        var t;
        var n = {
          "inflate.js": function (e, t, n) {
            "use strict";

            var r = e("./zlib/inflate");
            var a = e("./utils/common");
            var o = e("./utils/strings");
            var i = e("./zlib/constants");
            var s = e("./zlib/messages");
            var l = e("./zlib/zstream");
            var c = e("./zlib/gzheader");
            var d = Object.prototype.toString;
            function u(e) {
              if (!(this instanceof u)) {
                return new u(e);
              }
              this.options = a.assign({
                chunkSize: 16384,
                windowBits: 0,
                to: ""
              }, e || {});
              var t = this.options;
              if (t.raw && t.windowBits >= 0 && t.windowBits < 16) {
                t.windowBits = -t.windowBits;
                if (t.windowBits === 0) {
                  t.windowBits = -15;
                }
              }
              if (!!(t.windowBits >= 0) && !!(t.windowBits < 16) && (!e || !e.windowBits)) {
                t.windowBits += 32;
              }
              if (t.windowBits > 15 && t.windowBits < 48 && !(t.windowBits & 15)) {
                t.windowBits |= 15;
              }
              this.err = 0;
              this.msg = "";
              this.ended = false;
              this.chunks = [];
              this.strm = new l();
              this.strm.avail_out = 0;
              if ((e = r.inflateInit2(this.strm, t.windowBits)) !== i.Z_OK) {
                throw new Error(s[e]);
              }
              this.header = new c();
              r.inflateGetHeader(this.strm, this.header);
            }
            function f(e, t) {
              (t = new u(t)).push(e, true);
              if (t.err) {
                throw t.msg || s[t.err];
              }
              return t.result;
            }
            u.prototype.push = function (e, t) {
              var n;
              var s;
              var l;
              var c;
              var u;
              var f = this.strm;
              var h = this.options.chunkSize;
              var m = this.options.dictionary;
              var b = false;
              if (this.ended) {
                return false;
              }
              s = t === ~~t ? t : t === true ? i.Z_FINISH : i.Z_NO_FLUSH;
              if (typeof e == "string") {
                f.input = o.binstring2buf(e);
              } else if (d.call(e) === "[object ArrayBuffer]") {
                f.input = new Uint8Array(e);
              } else {
                f.input = e;
              }
              f.next_in = 0;
              f.avail_in = f.input.length;
              do {
                if (f.avail_out === 0) {
                  f.output = new a.Buf8(h);
                  f.next_out = 0;
                  f.avail_out = h;
                }
                if ((n = r.inflate(f, i.Z_NO_FLUSH)) === i.Z_NEED_DICT && m) {
                  u = typeof m == "string" ? o.string2buf(m) : d.call(m) === "[object ArrayBuffer]" ? new Uint8Array(m) : m;
                  n = r.inflateSetDictionary(this.strm, u);
                }
                if (n === i.Z_BUF_ERROR && b === true) {
                  n = i.Z_OK;
                  b = false;
                }
                if (n !== i.Z_STREAM_END && n !== i.Z_OK) {
                  this.onEnd(n);
                  return !(this.ended = true);
                }
              } while (!f.next_out || f.avail_out !== 0 && n !== i.Z_STREAM_END && (f.avail_in !== 0 || s !== i.Z_FINISH && s !== i.Z_SYNC_FLUSH) || (this.options.to === "string" ? (u = o.utf8border(f.output, f.next_out), l = f.next_out - u, c = o.buf2string(f.output, u), f.next_out = l, f.avail_out = h - l, l && a.arraySet(f.output, f.output, u, l, 0), this.onData(c)) : this.onData(a.shrinkBuf(f.output, f.next_out))), f.avail_in === 0 && f.avail_out === 0 && (b = true), (f.avail_in > 0 || f.avail_out === 0) && n !== i.Z_STREAM_END);
              if ((s = n === i.Z_STREAM_END ? i.Z_FINISH : s) === i.Z_FINISH) {
                n = r.inflateEnd(this.strm);
                this.onEnd(n);
                this.ended = true;
                return n === i.Z_OK;
              } else {
                return s !== i.Z_SYNC_FLUSH || (this.onEnd(i.Z_OK), !(f.avail_out = 0));
              }
            };
            u.prototype.onData = function (e) {
              this.chunks.push(e);
            };
            u.prototype.onEnd = function (e) {
              if (e === i.Z_OK) {
                if (this.options.to === "string") {
                  this.result = this.chunks.join("");
                } else {
                  this.result = a.flattenChunks(this.chunks);
                }
              }
              this.chunks = [];
              this.err = e;
              this.msg = this.strm.msg;
            };
            n.Inflate = u;
            n.inflate = f;
            n.inflateRaw = function (e, t) {
              (t = t || {}).raw = true;
              return f(e, t);
            };
            n.ungzip = f;
          },
          "utils/common.js": function (e, t, n) {
            "use strict";

            var r = typeof Uint8Array != "undefined" && typeof Uint16Array != "undefined" && typeof Int32Array != "undefined";
            n.assign = function (e) {
              for (var t = Array.prototype.slice.call(arguments, 1); t.length;) {
                var n = t.shift();
                if (n) {
                  if (typeof n != "object") {
                    throw new TypeError(n + "must be non-object");
                  }
                  for (var r in n) {
                    if (n.hasOwnProperty(r)) {
                      e[r] = n[r];
                    }
                  }
                }
              }
              return e;
            };
            n.shrinkBuf = function (e, t) {
              if (e.length !== t) {
                if (e.subarray) {
                  return e.subarray(0, t);
                }
                e.length = t;
              }
              return e;
            };
            var a = {
              arraySet: function (e, t, n, r, a) {
                if (t.subarray && e.subarray) {
                  e.set(t.subarray(n, n + r), a);
                } else {
                  for (var o = 0; o < r; o++) {
                    e[a + o] = t[n + o];
                  }
                }
              },
              flattenChunks: function (e) {
                var t;
                var n;
                var r;
                var a = 0;
                for (var o = 0, i = e.length; o < i; o++) {
                  a += e[o].length;
                }
                r = new Uint8Array(a);
                o = t = 0;
                i = e.length;
                for (; o < i; o++) {
                  n = e[o];
                  r.set(n, t);
                  t += n.length;
                }
                return r;
              }
            };
            var o = {
              arraySet: function (e, t, n, r, a) {
                for (var o = 0; o < r; o++) {
                  e[a + o] = t[n + o];
                }
              },
              flattenChunks: function (e) {
                return [].concat.apply([], e);
              }
            };
            n.setTyped = function (e) {
              if (e) {
                n.Buf8 = Uint8Array;
                n.Buf16 = Uint16Array;
                n.Buf32 = Int32Array;
                n.assign(n, a);
              } else {
                n.Buf8 = Array;
                n.Buf16 = Array;
                n.Buf32 = Array;
                n.assign(n, o);
              }
            };
            n.setTyped(r);
          },
          "utils/strings.js": function (e, t, n) {
            "use strict";

            var r = e("./common");
            var a = true;
            var o = true;
            try {
              String.fromCharCode.apply(null, [0]);
            } catch (e) {
              a = false;
            }
            try {
              String.fromCharCode.apply(null, new Uint8Array(1));
            } catch (e) {
              o = false;
            }
            var i = new r.Buf8(256);
            for (var s = 0; s < 256; s++) {
              i[s] = s >= 252 ? 6 : s >= 248 ? 5 : s >= 240 ? 4 : s >= 224 ? 3 : s >= 192 ? 2 : 1;
            }
            function l(e, t) {
              if (t < 65537 && (e.subarray && o || !e.subarray && a)) {
                return String.fromCharCode.apply(null, r.shrinkBuf(e, t));
              }
              var n = "";
              for (var i = 0; i < t; i++) {
                n += String.fromCharCode(e[i]);
              }
              return n;
            }
            i[254] = i[254] = 1;
            n.string2buf = function (e) {
              var t;
              var n;
              var a;
              var o;
              for (var i = e.length, s = 0, l = 0; l < i; l++) {
                if (((n = e.charCodeAt(l)) & 64512) == 55296 && l + 1 < i && ((a = e.charCodeAt(l + 1)) & 64512) == 56320) {
                  n = 65536 + (n - 55296 << 10) + (a - 56320);
                  l++;
                }
                s += n < 128 ? 1 : n < 2048 ? 2 : n < 65536 ? 3 : 4;
              }
              t = new r.Buf8(s);
              l = o = 0;
              for (; o < s; l++) {
                if (((n = e.charCodeAt(l)) & 64512) == 55296 && l + 1 < i && ((a = e.charCodeAt(l + 1)) & 64512) == 56320) {
                  n = 65536 + (n - 55296 << 10) + (a - 56320);
                  l++;
                }
                if (n < 128) {
                  t[o++] = n;
                } else {
                  if (n < 2048) {
                    t[o++] = n >>> 6 | 192;
                  } else {
                    if (n < 65536) {
                      t[o++] = n >>> 12 | 224;
                    } else {
                      t[o++] = n >>> 18 | 240;
                      t[o++] = n >>> 12 & 63 | 128;
                    }
                    t[o++] = n >>> 6 & 63 | 128;
                  }
                  t[o++] = n & 63 | 128;
                }
              }
              return t;
            };
            n.buf2binstring = function (e) {
              return l(e, e.length);
            };
            n.binstring2buf = function (e) {
              var t = new r.Buf8(e.length);
              for (var n = 0, a = t.length; n < a; n++) {
                t[n] = e.charCodeAt(n);
              }
              return t;
            };
            n.buf2string = function (e, t) {
              for (var n, r, a = t || e.length, o = new Array(a * 2), s = 0, c = 0; c < a;) {
                if ((n = e[c++]) < 128) {
                  o[s++] = n;
                } else if ((r = i[n]) > 4) {
                  o[s++] = 65533;
                  c += r - 1;
                } else {
                  for (n &= r === 2 ? 31 : r === 3 ? 15 : 7; r > 1 && c < a;) {
                    n = n << 6 | e[c++] & 63;
                    r--;
                  }
                  if (r > 1) {
                    o[s++] = 65533;
                  } else if (n < 65536) {
                    o[s++] = n;
                  } else {
                    n -= 65536;
                    o[s++] = n >> 10 & 1023 | 55296;
                    o[s++] = n & 1023 | 56320;
                  }
                }
              }
              return l(o, s);
            };
            n.utf8border = function (e, t) {
              for (var n = (t = (t = t || e.length) > e.length ? e.length : t) - 1; n >= 0 && (e[n] & 192) == 128;) {
                n--;
              }
              if (!(n < 0) && n !== 0 && n + i[e[n]] > t) {
                return n;
              } else {
                return t;
              }
            };
          },
          "zlib/inflate.js": function (e, t, n) {
            "use strict";

            var r = e("../utils/common");
            var a = e("./adler32");
            var o = e("./crc32");
            var i = e("./inffast");
            var s = e("./inftrees");
            var l = -2;
            function c(e) {
              return (e >>> 24 & 255) + (e >>> 8 & 65280) + ((e & 65280) << 8) + ((e & 255) << 24);
            }
            function d() {
              this.mode = 0;
              this.last = false;
              this.wrap = 0;
              this.havedict = false;
              this.flags = 0;
              this.dmax = 0;
              this.check = 0;
              this.total = 0;
              this.head = null;
              this.wbits = 0;
              this.wsize = 0;
              this.whave = 0;
              this.wnext = 0;
              this.window = null;
              this.hold = 0;
              this.bits = 0;
              this.length = 0;
              this.offset = 0;
              this.extra = 0;
              this.lencode = null;
              this.distcode = null;
              this.lenbits = 0;
              this.distbits = 0;
              this.ncode = 0;
              this.nlen = 0;
              this.ndist = 0;
              this.have = 0;
              this.next = null;
              this.lens = new r.Buf16(320);
              this.work = new r.Buf16(288);
              this.lendyn = null;
              this.distdyn = null;
              this.sane = 0;
              this.back = 0;
              this.was = 0;
            }
            function u(e) {
              var t;
              if (e && e.state) {
                t = e.state;
                e.total_in = e.total_out = t.total = 0;
                e.msg = "";
                if (t.wrap) {
                  e.adler = t.wrap & 1;
                }
                t.mode = 1;
                t.last = 0;
                t.havedict = 0;
                t.dmax = 32768;
                t.head = null;
                t.hold = 0;
                t.bits = 0;
                t.lencode = t.lendyn = new r.Buf32(852);
                t.distcode = t.distdyn = new r.Buf32(592);
                t.sane = 1;
                t.back = -1;
                return 0;
              } else {
                return l;
              }
            }
            function f(e) {
              var t;
              if (e && e.state) {
                (t = e.state).wsize = 0;
                t.whave = 0;
                t.wnext = 0;
                return u(e);
              } else {
                return l;
              }
            }
            function h(e, t) {
              var n;
              var r;
              if (!e || !e.state || (r = e.state, t < 0 ? (n = 0, t = -t) : (n = 1 + (t >> 4), t < 48 && (t &= 15)), t && (t < 8 || t > 15))) {
                return l;
              } else {
                if (r.window !== null && r.wbits !== t) {
                  r.window = null;
                }
                r.wrap = n;
                r.wbits = t;
                return f(e);
              }
            }
            function m(e, t) {
              var n;
              if (e) {
                n = new d();
                (e.state = n).window = null;
                if ((n = h(e, t)) !== 0) {
                  e.state = null;
                }
                return n;
              } else {
                return l;
              }
            }
            var b;
            var p;
            var g = true;
            function w(e, t, n, a) {
              var o;
              if ((e = e.state).window === null) {
                e.wsize = 1 << e.wbits;
                e.wnext = 0;
                e.whave = 0;
                e.window = new r.Buf8(e.wsize);
              }
              if (a >= e.wsize) {
                r.arraySet(e.window, t, n - e.wsize, e.wsize, 0);
                e.wnext = 0;
                e.whave = e.wsize;
              } else {
                if (a < (o = e.wsize - e.wnext)) {
                  o = a;
                }
                r.arraySet(e.window, t, n - a, o, e.wnext);
                if (a -= o) {
                  r.arraySet(e.window, t, n - a, a, 0);
                  e.wnext = a;
                  e.whave = e.wsize;
                } else {
                  e.wnext += o;
                  if (e.wnext === e.wsize) {
                    e.wnext = 0;
                  }
                  if (e.whave < e.wsize) {
                    e.whave += o;
                  }
                }
              }
              return 0;
            }
            n.inflateReset = f;
            n.inflateReset2 = h;
            n.inflateResetKeep = u;
            n.inflateInit = function (e) {
              return m(e, 15);
            };
            n.inflateInit2 = m;
            n.inflate = function (e, t) {
              var n;
              var d;
              var u;
              var f;
              var h;
              var m;
              var v;
              var y;
              var k;
              var _;
              var S;
              var x;
              var E;
              var A;
              var C;
              var U;
              var D;
              var P;
              var B;
              var R;
              var T;
              var L;
              var I;
              var O;
              var z = 0;
              var F = new r.Buf8(4);
              var M = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
              if (!e || !e.state || !e.output || !e.input && e.avail_in !== 0) {
                return l;
              }
              if ((n = e.state).mode === 12) {
                n.mode = 13;
              }
              h = e.next_out;
              u = e.output;
              v = e.avail_out;
              f = e.next_in;
              d = e.input;
              m = e.avail_in;
              y = n.hold;
              k = n.bits;
              _ = m;
              S = v;
              L = 0;
              e: while (true) {
                switch (n.mode) {
                  case 1:
                    if (n.wrap === 0) {
                      n.mode = 13;
                    } else {
                      while (k < 16) {
                        if (m === 0) {
                          break e;
                        }
                        m--;
                        y += d[f++] << k;
                        k += 8;
                      }
                      if (n.wrap & 2 && y === 35615) {
                        F[n.check = 0] = y & 255;
                        F[1] = y >>> 8 & 255;
                        n.check = o(n.check, F, 2, 0);
                        k = y = 0;
                        n.mode = 2;
                      } else {
                        n.flags = 0;
                        if (n.head) {
                          n.head.done = false;
                        }
                        if (!(n.wrap & 1) || (((y & 255) << 8) + (y >> 8)) % 31) {
                          e.msg = "incorrect header check";
                          n.mode = 30;
                        } else if ((y & 15) != 8) {
                          e.msg = "unknown compression method";
                          n.mode = 30;
                        } else {
                          k -= 4;
                          T = 8 + ((y >>>= 4) & 15);
                          if (n.wbits === 0) {
                            n.wbits = T;
                          } else if (T > n.wbits) {
                            e.msg = "invalid window size";
                            n.mode = 30;
                            break;
                          }
                          n.dmax = 1 << T;
                          e.adler = n.check = 1;
                          n.mode = y & 512 ? 10 : 12;
                          k = y = 0;
                        }
                      }
                    }
                    break;
                  case 2:
                    while (k < 16) {
                      if (m === 0) {
                        break e;
                      }
                      m--;
                      y += d[f++] << k;
                      k += 8;
                    }
                    n.flags = y;
                    if ((n.flags & 255) != 8) {
                      e.msg = "unknown compression method";
                      n.mode = 30;
                      break;
                    }
                    if (n.flags & 57344) {
                      e.msg = "unknown header flags set";
                      n.mode = 30;
                      break;
                    }
                    if (n.head) {
                      n.head.text = y >> 8 & 1;
                    }
                    if (n.flags & 512) {
                      F[0] = y & 255;
                      F[1] = y >>> 8 & 255;
                      n.check = o(n.check, F, 2, 0);
                    }
                    k = y = 0;
                    n.mode = 3;
                  case 3:
                    while (k < 32) {
                      if (m === 0) {
                        break e;
                      }
                      m--;
                      y += d[f++] << k;
                      k += 8;
                    }
                    if (n.head) {
                      n.head.time = y;
                    }
                    if (n.flags & 512) {
                      F[0] = y & 255;
                      F[1] = y >>> 8 & 255;
                      F[2] = y >>> 16 & 255;
                      F[3] = y >>> 24 & 255;
                      n.check = o(n.check, F, 4, 0);
                    }
                    k = y = 0;
                    n.mode = 4;
                  case 4:
                    while (k < 16) {
                      if (m === 0) {
                        break e;
                      }
                      m--;
                      y += d[f++] << k;
                      k += 8;
                    }
                    if (n.head) {
                      n.head.xflags = y & 255;
                      n.head.os = y >> 8;
                    }
                    if (n.flags & 512) {
                      F[0] = y & 255;
                      F[1] = y >>> 8 & 255;
                      n.check = o(n.check, F, 2, 0);
                    }
                    k = y = 0;
                    n.mode = 5;
                  case 5:
                    if (n.flags & 1024) {
                      while (k < 16) {
                        if (m === 0) {
                          break e;
                        }
                        m--;
                        y += d[f++] << k;
                        k += 8;
                      }
                      n.length = y;
                      if (n.head) {
                        n.head.extra_len = y;
                      }
                      if (n.flags & 512) {
                        F[0] = y & 255;
                        F[1] = y >>> 8 & 255;
                        n.check = o(n.check, F, 2, 0);
                      }
                      k = y = 0;
                    } else if (n.head) {
                      n.head.extra = null;
                    }
                    n.mode = 6;
                  case 6:
                    if (n.flags & 1024 && ((x = m < (x = n.length) ? m : x) && (n.head && (T = n.head.extra_len - n.length, n.head.extra ||= new Array(n.head.extra_len), r.arraySet(n.head.extra, d, f, x, T)), n.flags & 512 && (n.check = o(n.check, d, x, f)), m -= x, f += x, n.length -= x), n.length)) {
                      break e;
                    }
                    n.length = 0;
                    n.mode = 7;
                  case 7:
                    if (n.flags & 2048) {
                      if (m === 0) {
                        break e;
                      }
                      for (x = 0; T = d[f + x++], n.head && T && n.length < 65536 && (n.head.name += String.fromCharCode(T)), T && x < m;);
                      if (n.flags & 512) {
                        n.check = o(n.check, d, x, f);
                      }
                      m -= x;
                      f += x;
                      if (T) {
                        break e;
                      }
                    } else if (n.head) {
                      n.head.name = null;
                    }
                    n.length = 0;
                    n.mode = 8;
                  case 8:
                    if (n.flags & 4096) {
                      if (m === 0) {
                        break e;
                      }
                      for (x = 0; T = d[f + x++], n.head && T && n.length < 65536 && (n.head.comment += String.fromCharCode(T)), T && x < m;);
                      if (n.flags & 512) {
                        n.check = o(n.check, d, x, f);
                      }
                      m -= x;
                      f += x;
                      if (T) {
                        break e;
                      }
                    } else if (n.head) {
                      n.head.comment = null;
                    }
                    n.mode = 9;
                  case 9:
                    if (n.flags & 512) {
                      while (k < 16) {
                        if (m === 0) {
                          break e;
                        }
                        m--;
                        y += d[f++] << k;
                        k += 8;
                      }
                      if (y !== (n.check & 65535)) {
                        e.msg = "header crc mismatch";
                        n.mode = 30;
                        break;
                      }
                      k = y = 0;
                    }
                    if (n.head) {
                      n.head.hcrc = n.flags >> 9 & 1;
                      n.head.done = true;
                    }
                    e.adler = n.check = 0;
                    n.mode = 12;
                    break;
                  case 10:
                    while (k < 32) {
                      if (m === 0) {
                        break e;
                      }
                      m--;
                      y += d[f++] << k;
                      k += 8;
                    }
                    e.adler = n.check = c(y);
                    k = y = 0;
                    n.mode = 11;
                  case 11:
                    if (n.havedict === 0) {
                      e.next_out = h;
                      e.avail_out = v;
                      e.next_in = f;
                      e.avail_in = m;
                      n.hold = y;
                      n.bits = k;
                      return 2;
                    }
                    e.adler = n.check = 1;
                    n.mode = 12;
                  case 12:
                    if (t === 5 || t === 6) {
                      break e;
                    }
                  case 13:
                    if (n.last) {
                      y >>>= k & 7;
                      k -= k & 7;
                      n.mode = 27;
                    } else {
                      while (k < 3) {
                        if (m === 0) {
                          break e;
                        }
                        m--;
                        y += d[f++] << k;
                        k += 8;
                      }
                      n.last = y & 1;
                      --k;
                      switch ((y >>>= 1) & 3) {
                        case 0:
                          n.mode = 14;
                          break;
                        case 1:
                          var N = H = undefined;
                          var H = n;
                          if (g) {
                            b = new r.Buf32(512);
                            p = new r.Buf32(32);
                            N = 0;
                            while (N < 144) {
                              H.lens[N++] = 8;
                            }
                            while (N < 256) {
                              H.lens[N++] = 9;
                            }
                            while (N < 280) {
                              H.lens[N++] = 7;
                            }
                            while (N < 288) {
                              H.lens[N++] = 8;
                            }
                            s(1, H.lens, 0, 288, b, 0, H.work, {
                              bits: 9
                            });
                            N = 0;
                            while (N < 32) {
                              H.lens[N++] = 5;
                            }
                            s(2, H.lens, 0, 32, p, 0, H.work, {
                              bits: 5
                            });
                            g = false;
                          }
                          H.lencode = b;
                          H.lenbits = 9;
                          H.distcode = p;
                          H.distbits = 5;
                          n.mode = 20;
                          if (t !== 6) {
                            break;
                          }
                          y >>>= 2;
                          k -= 2;
                          break e;
                        case 2:
                          n.mode = 17;
                          break;
                        case 3:
                          e.msg = "invalid block type";
                          n.mode = 30;
                      }
                      y >>>= 2;
                      k -= 2;
                    }
                    break;
                  case 14:
                    y >>>= k & 7;
                    k -= k & 7;
                    while (k < 32) {
                      if (m === 0) {
                        break e;
                      }
                      m--;
                      y += d[f++] << k;
                      k += 8;
                    }
                    if ((y & 65535) != (y >>> 16 ^ 65535)) {
                      e.msg = "invalid stored block lengths";
                      n.mode = 30;
                      break;
                    }
                    n.length = y & 65535;
                    k = y = 0;
                    n.mode = 15;
                    if (t === 6) {
                      break e;
                    }
                  case 15:
                    n.mode = 16;
                  case 16:
                    if (x = n.length) {
                      if ((x = v < (x = m < x ? m : x) ? v : x) === 0) {
                        break e;
                      }
                      r.arraySet(u, d, f, x, h);
                      m -= x;
                      f += x;
                      v -= x;
                      h += x;
                      n.length -= x;
                    } else {
                      n.mode = 12;
                    }
                    break;
                  case 17:
                    while (k < 14) {
                      if (m === 0) {
                        break e;
                      }
                      m--;
                      y += d[f++] << k;
                      k += 8;
                    }
                    n.nlen = 257 + (y & 31);
                    y >>>= 5;
                    k -= 5;
                    n.ndist = 1 + (y & 31);
                    y >>>= 5;
                    k -= 5;
                    n.ncode = 4 + (y & 15);
                    y >>>= 4;
                    k -= 4;
                    if (n.nlen > 286 || n.ndist > 30) {
                      e.msg = "too many length or distance symbols";
                      n.mode = 30;
                      break;
                    }
                    n.have = 0;
                    n.mode = 18;
                  case 18:
                    while (n.have < n.ncode) {
                      while (k < 3) {
                        if (m === 0) {
                          break e;
                        }
                        m--;
                        y += d[f++] << k;
                        k += 8;
                      }
                      n.lens[M[n.have++]] = y & 7;
                      y >>>= 3;
                      k -= 3;
                    }
                    while (n.have < 19) {
                      n.lens[M[n.have++]] = 0;
                    }
                    n.lencode = n.lendyn;
                    n.lenbits = 7;
                    I = {
                      bits: n.lenbits
                    };
                    L = s(0, n.lens, 0, 19, n.lencode, 0, n.work, I);
                    n.lenbits = I.bits;
                    if (L) {
                      e.msg = "invalid code lengths set";
                      n.mode = 30;
                      break;
                    }
                    n.have = 0;
                    n.mode = 19;
                  case 19:
                    while (n.have < n.nlen + n.ndist) {
                      while (U = (z = n.lencode[y & (1 << n.lenbits) - 1]) >>> 16 & 255, D = z & 65535, !((C = z >>> 24) <= k)) {
                        if (m === 0) {
                          break e;
                        }
                        m--;
                        y += d[f++] << k;
                        k += 8;
                      }
                      if (D < 16) {
                        y >>>= C;
                        k -= C;
                        n.lens[n.have++] = D;
                      } else {
                        if (D === 16) {
                          for (O = C + 2; k < O;) {
                            if (m === 0) {
                              break e;
                            }
                            m--;
                            y += d[f++] << k;
                            k += 8;
                          }
                          y >>>= C;
                          k -= C;
                          if (n.have === 0) {
                            e.msg = "invalid bit length repeat";
                            n.mode = 30;
                            break;
                          }
                          T = n.lens[n.have - 1];
                          x = 3 + (y & 3);
                          y >>>= 2;
                          k -= 2;
                        } else if (D === 17) {
                          for (O = C + 3; k < O;) {
                            if (m === 0) {
                              break e;
                            }
                            m--;
                            y += d[f++] << k;
                            k += 8;
                          }
                          T = 0;
                          x = 3 + ((y >>>= C) & 7);
                          y >>>= 3;
                          k = k - C - 3;
                        } else {
                          for (O = C + 7; k < O;) {
                            if (m === 0) {
                              break e;
                            }
                            m--;
                            y += d[f++] << k;
                            k += 8;
                          }
                          T = 0;
                          x = 11 + ((y >>>= C) & 127);
                          y >>>= 7;
                          k = k - C - 7;
                        }
                        if (n.have + x > n.nlen + n.ndist) {
                          e.msg = "invalid bit length repeat";
                          n.mode = 30;
                          break;
                        }
                        while (x--) {
                          n.lens[n.have++] = T;
                        }
                      }
                    }
                    if (n.mode === 30) {
                      break;
                    }
                    if (n.lens[256] === 0) {
                      e.msg = "invalid code -- missing end-of-block";
                      n.mode = 30;
                      break;
                    }
                    n.lenbits = 9;
                    I = {
                      bits: n.lenbits
                    };
                    L = s(1, n.lens, 0, n.nlen, n.lencode, 0, n.work, I);
                    n.lenbits = I.bits;
                    if (L) {
                      e.msg = "invalid literal/lengths set";
                      n.mode = 30;
                      break;
                    }
                    n.distbits = 6;
                    n.distcode = n.distdyn;
                    I = {
                      bits: n.distbits
                    };
                    L = s(2, n.lens, n.nlen, n.ndist, n.distcode, 0, n.work, I);
                    n.distbits = I.bits;
                    if (L) {
                      e.msg = "invalid distances set";
                      n.mode = 30;
                      break;
                    }
                    n.mode = 20;
                    if (t === 6) {
                      break e;
                    }
                  case 20:
                    n.mode = 21;
                  case 21:
                    if (m >= 6 && v >= 258) {
                      e.next_out = h;
                      e.avail_out = v;
                      e.next_in = f;
                      e.avail_in = m;
                      n.hold = y;
                      n.bits = k;
                      i(e, S);
                      h = e.next_out;
                      u = e.output;
                      v = e.avail_out;
                      f = e.next_in;
                      d = e.input;
                      m = e.avail_in;
                      y = n.hold;
                      k = n.bits;
                      if (n.mode === 12) {
                        n.back = -1;
                      }
                      break;
                    }
                    for (n.back = 0; U = (z = n.lencode[y & (1 << n.lenbits) - 1]) >>> 16 & 255, D = z & 65535, !((C = z >>> 24) <= k);) {
                      if (m === 0) {
                        break e;
                      }
                      m--;
                      y += d[f++] << k;
                      k += 8;
                    }
                    if (U && !(U & 240)) {
                      P = C;
                      B = U;
                      R = D;
                      while (U = (z = n.lencode[R + ((y & (1 << P + B) - 1) >> P)]) >>> 16 & 255, D = z & 65535, !(P + (C = z >>> 24) <= k)) {
                        if (m === 0) {
                          break e;
                        }
                        m--;
                        y += d[f++] << k;
                        k += 8;
                      }
                      y >>>= P;
                      k -= P;
                      n.back += P;
                    }
                    y >>>= C;
                    k -= C;
                    n.back += C;
                    n.length = D;
                    if (U === 0) {
                      n.mode = 26;
                      break;
                    }
                    if (U & 32) {
                      n.back = -1;
                      n.mode = 12;
                      break;
                    }
                    if (U & 64) {
                      e.msg = "invalid literal/length code";
                      n.mode = 30;
                      break;
                    }
                    n.extra = U & 15;
                    n.mode = 22;
                  case 22:
                    if (n.extra) {
                      for (O = n.extra; k < O;) {
                        if (m === 0) {
                          break e;
                        }
                        m--;
                        y += d[f++] << k;
                        k += 8;
                      }
                      n.length += y & (1 << n.extra) - 1;
                      y >>>= n.extra;
                      k -= n.extra;
                      n.back += n.extra;
                    }
                    n.was = n.length;
                    n.mode = 23;
                  case 23:
                    while (U = (z = n.distcode[y & (1 << n.distbits) - 1]) >>> 16 & 255, D = z & 65535, !((C = z >>> 24) <= k)) {
                      if (m === 0) {
                        break e;
                      }
                      m--;
                      y += d[f++] << k;
                      k += 8;
                    }
                    if (!(U & 240)) {
                      P = C;
                      B = U;
                      R = D;
                      while (U = (z = n.distcode[R + ((y & (1 << P + B) - 1) >> P)]) >>> 16 & 255, D = z & 65535, !(P + (C = z >>> 24) <= k)) {
                        if (m === 0) {
                          break e;
                        }
                        m--;
                        y += d[f++] << k;
                        k += 8;
                      }
                      y >>>= P;
                      k -= P;
                      n.back += P;
                    }
                    y >>>= C;
                    k -= C;
                    n.back += C;
                    if (U & 64) {
                      e.msg = "invalid distance code";
                      n.mode = 30;
                      break;
                    }
                    n.offset = D;
                    n.extra = U & 15;
                    n.mode = 24;
                  case 24:
                    if (n.extra) {
                      for (O = n.extra; k < O;) {
                        if (m === 0) {
                          break e;
                        }
                        m--;
                        y += d[f++] << k;
                        k += 8;
                      }
                      n.offset += y & (1 << n.extra) - 1;
                      y >>>= n.extra;
                      k -= n.extra;
                      n.back += n.extra;
                    }
                    if (n.offset > n.dmax) {
                      e.msg = "invalid distance too far back";
                      n.mode = 30;
                      break;
                    }
                    n.mode = 25;
                  case 25:
                    if (v === 0) {
                      break e;
                    }
                    if (n.offset > (x = S - v)) {
                      if ((x = n.offset - x) > n.whave && n.sane) {
                        e.msg = "invalid distance too far back";
                        n.mode = 30;
                        break;
                      }
                      E = x > n.wnext ? (x -= n.wnext, n.wsize - x) : n.wnext - x;
                      if (x > n.length) {
                        x = n.length;
                      }
                      A = n.window;
                    } else {
                      A = u;
                      E = h - n.offset;
                      x = n.length;
                    }
                    v -= x = v < x ? v : x;
                    n.length -= x;
                    while (u[h++] = A[E++], --x);
                    if (n.length === 0) {
                      n.mode = 21;
                    }
                    break;
                  case 26:
                    if (v === 0) {
                      break e;
                    }
                    u[h++] = n.length;
                    v--;
                    n.mode = 21;
                    break;
                  case 27:
                    if (n.wrap) {
                      while (k < 32) {
                        if (m === 0) {
                          break e;
                        }
                        m--;
                        y |= d[f++] << k;
                        k += 8;
                      }
                      S -= v;
                      e.total_out += S;
                      n.total += S;
                      if (S) {
                        e.adler = n.check = (n.flags ? o : a)(n.check, u, S, h - S);
                      }
                      S = v;
                      if ((n.flags ? y : c(y)) !== n.check) {
                        e.msg = "incorrect data check";
                        n.mode = 30;
                        break;
                      }
                      k = y = 0;
                    }
                    n.mode = 28;
                  case 28:
                    if (n.wrap && n.flags) {
                      while (k < 32) {
                        if (m === 0) {
                          break e;
                        }
                        m--;
                        y += d[f++] << k;
                        k += 8;
                      }
                      if (y !== (n.total & -1)) {
                        e.msg = "incorrect length check";
                        n.mode = 30;
                        break;
                      }
                      k = y = 0;
                    }
                    n.mode = 29;
                  case 29:
                    L = 1;
                    break e;
                  case 30:
                    L = -3;
                    break e;
                  case 31:
                    return -4;
                  default:
                    return l;
                }
              }
              e.next_out = h;
              e.avail_out = v;
              e.next_in = f;
              e.avail_in = m;
              n.hold = y;
              n.bits = k;
              if ((n.wsize || S !== e.avail_out && n.mode < 30 && (n.mode < 27 || t !== 4)) && w(e, e.output, e.next_out, S - e.avail_out)) {
                n.mode = 31;
                return -4;
              } else {
                _ -= e.avail_in;
                S -= e.avail_out;
                e.total_in += _;
                e.total_out += S;
                n.total += S;
                if (n.wrap && S) {
                  e.adler = n.check = (n.flags ? o : a)(n.check, u, S, e.next_out - S);
                }
                e.data_type = n.bits + (n.last ? 64 : 0) + (n.mode === 12 ? 128 : 0) + (n.mode === 20 || n.mode === 15 ? 256 : 0);
                if ((_ == 0 && S === 0 || t === 4) && L === 0) {
                  return -5;
                } else {
                  return L;
                }
              }
            };
            n.inflateEnd = function (e) {
              if (e && e.state) {
                e.state.window &&= null;
                e.state = null;
                return 0;
              } else {
                return l;
              }
            };
            n.inflateGetHeader = function (e, t) {
              if (e && e.state && (e = e.state).wrap & 2) {
                (e.head = t).done = false;
                return 0;
              } else {
                return l;
              }
            };
            n.inflateSetDictionary = function (e, t) {
              var n;
              var r = t.length;
              if (!e || !e.state || (n = e.state).wrap !== 0 && n.mode !== 11) {
                return l;
              } else if (n.mode === 11 && a(1, t, r, 0) !== n.check) {
                return -3;
              } else if (w(e, t, r, r)) {
                n.mode = 31;
                return -4;
              } else {
                n.havedict = 1;
                return 0;
              }
            };
            n.inflateInfo = "pako inflate (from Nodeca project)";
          },
          "zlib/constants.js": function (e, t, n) {
            "use strict";

            t.exports = {
              Z_NO_FLUSH: 0,
              Z_PARTIAL_FLUSH: 1,
              Z_SYNC_FLUSH: 2,
              Z_FULL_FLUSH: 3,
              Z_FINISH: 4,
              Z_BLOCK: 5,
              Z_TREES: 6,
              Z_OK: 0,
              Z_STREAM_END: 1,
              Z_NEED_DICT: 2,
              Z_ERRNO: -1,
              Z_STREAM_ERROR: -2,
              Z_DATA_ERROR: -3,
              Z_BUF_ERROR: -5,
              Z_NO_COMPRESSION: 0,
              Z_BEST_SPEED: 1,
              Z_BEST_COMPRESSION: 9,
              Z_DEFAULT_COMPRESSION: -1,
              Z_FILTERED: 1,
              Z_HUFFMAN_ONLY: 2,
              Z_RLE: 3,
              Z_FIXED: 4,
              Z_DEFAULT_STRATEGY: 0,
              Z_BINARY: 0,
              Z_TEXT: 1,
              Z_UNKNOWN: 2,
              Z_DEFLATED: 8
            };
          },
          "zlib/messages.js": function (e, t, n) {
            "use strict";

            t.exports = {
              2: "need dictionary",
              1: "stream end",
              0: "",
              "-1": "file error",
              "-2": "stream error",
              "-3": "data error",
              "-4": "insufficient memory",
              "-5": "buffer error",
              "-6": "incompatible version"
            };
          },
          "zlib/zstream.js": function (e, t, n) {
            "use strict";

            t.exports = function () {
              this.input = null;
              this.next_in = 0;
              this.avail_in = 0;
              this.total_in = 0;
              this.output = null;
              this.next_out = 0;
              this.avail_out = 0;
              this.total_out = 0;
              this.msg = "";
              this.state = null;
              this.data_type = 2;
              this.adler = 0;
            };
          },
          "zlib/gzheader.js": function (e, t, n) {
            "use strict";

            t.exports = function () {
              this.text = 0;
              this.time = 0;
              this.xflags = 0;
              this.os = 0;
              this.extra = null;
              this.extra_len = 0;
              this.name = "";
              this.comment = "";
              this.hcrc = 0;
              this.done = false;
            };
          },
          "zlib/adler32.js": function (e, t, n) {
            "use strict";

            t.exports = function (e, t, n, r) {
              var a = e & 65535;
              var o = e >>> 16 & 65535;
              var i = 0;
              for (; n !== 0;) {
                for (n -= i = n > 2000 ? 2000 : n; o = o + (a = a + t[r++] | 0) | 0, --i;);
                a %= 65521;
                o %= 65521;
              }
              return a | o << 16;
            };
          },
          "zlib/crc32.js": function (e, t, n) {
            "use strict";

            var r = function () {
              var e = [];
              for (var t = 0; t < 256; t++) {
                var n = t;
                for (var r = 0; r < 8; r++) {
                  n = n & 1 ? n >>> 1 ^ -306674912 : n >>> 1;
                }
                e[t] = n;
              }
              return e;
            }();
            t.exports = function (e, t, n, a) {
              var o = r;
              var i = a + n;
              e ^= -1;
              for (var s = a; s < i; s++) {
                e = e >>> 8 ^ o[(e ^ t[s]) & 255];
              }
              return e ^ -1;
            };
          },
          "zlib/inffast.js": function (e, t, n) {
            "use strict";

            t.exports = function (e, t) {
              var n;
              var r;
              var a;
              var o;
              var i;
              var s;
              var l = e.state;
              var c = e.next_in;
              var d = e.input;
              var u = c + (e.avail_in - 5);
              var f = e.next_out;
              var h = e.output;
              var m = f - (t - e.avail_out);
              var b = f + (e.avail_out - 257);
              var p = l.dmax;
              var g = l.wsize;
              var w = l.whave;
              var v = l.wnext;
              var y = l.window;
              var k = l.hold;
              var _ = l.bits;
              var S = l.lencode;
              var x = l.distcode;
              var E = (1 << l.lenbits) - 1;
              var A = (1 << l.distbits) - 1;
              e: do {
                if (_ < 15) {
                  k += d[c++] << _;
                  _ += 8;
                  k += d[c++] << _;
                  _ += 8;
                }
                n = S[k & E];
                while (true) {
                  k >>>= r = n >>> 24;
                  _ -= r;
                  if ((r = n >>> 16 & 255) == 0) {
                    h[f++] = n & 65535;
                  } else {
                    if (!(r & 16)) {
                      if (!(r & 64)) {
                        n = S[(n & 65535) + (k & (1 << r) - 1)];
                        continue;
                      }
                      if (r & 32) {
                        l.mode = 12;
                        break e;
                      }
                      e.msg = "invalid literal/length code";
                      l.mode = 30;
                      break e;
                    }
                    a = n & 65535;
                    if (r &= 15) {
                      if (_ < r) {
                        k += d[c++] << _;
                        _ += 8;
                      }
                      a += k & (1 << r) - 1;
                      k >>>= r;
                      _ -= r;
                    }
                    if (_ < 15) {
                      k += d[c++] << _;
                      _ += 8;
                      k += d[c++] << _;
                      _ += 8;
                    }
                    n = x[k & A];
                    while (true) {
                      k >>>= r = n >>> 24;
                      _ -= r;
                      if (!((r = n >>> 16 & 255) & 16)) {
                        if (!(r & 64)) {
                          n = x[(n & 65535) + (k & (1 << r) - 1)];
                          continue;
                        }
                        e.msg = "invalid distance code";
                        l.mode = 30;
                        break e;
                      }
                      o = n & 65535;
                      if (_ < (r &= 15)) {
                        k += d[c++] << _;
                        if ((_ += 8) < r) {
                          k += d[c++] << _;
                          _ += 8;
                        }
                      }
                      if (p < (o += k & (1 << r) - 1)) {
                        e.msg = "invalid distance too far back";
                        l.mode = 30;
                        break e;
                      }
                      k >>>= r;
                      _ -= r;
                      if ((r = f - m) < o) {
                        if (w < (r = o - r) && l.sane) {
                          e.msg = "invalid distance too far back";
                          l.mode = 30;
                          break e;
                        }
                        s = y;
                        if ((i = 0) === v) {
                          i += g - r;
                          if (r < a) {
                            for (a -= r; h[f++] = y[i++], --r;);
                            i = f - o;
                            s = h;
                          }
                        } else if (v < r) {
                          i += g + v - r;
                          if ((r -= v) < a) {
                            for (a -= r; h[f++] = y[i++], --r;);
                            i = 0;
                            if (v < a) {
                              for (a -= r = v; h[f++] = y[i++], --r;);
                              i = f - o;
                              s = h;
                            }
                          }
                        } else {
                          i += v - r;
                          if (r < a) {
                            for (a -= r; h[f++] = y[i++], --r;);
                            i = f - o;
                            s = h;
                          }
                        }
                        while (a > 2) {
                          h[f++] = s[i++];
                          h[f++] = s[i++];
                          h[f++] = s[i++];
                          a -= 3;
                        }
                        if (a) {
                          h[f++] = s[i++];
                          if (a > 1) {
                            h[f++] = s[i++];
                          }
                        }
                      } else {
                        for (i = f - o; h[f++] = h[i++], h[f++] = h[i++], h[f++] = h[i++], (a -= 3) > 2;);
                        if (a) {
                          h[f++] = h[i++];
                          if (a > 1) {
                            h[f++] = h[i++];
                          }
                        }
                      }
                      break;
                    }
                  }
                  break;
                }
              } while (c < u && f < b);
              k &= (1 << (_ -= (a = _ >> 3) << 3)) - 1;
              e.next_in = c -= a;
              e.next_out = f;
              e.avail_in = c < u ? u - c + 5 : 5 - (c - u);
              e.avail_out = f < b ? b - f + 257 : 257 - (f - b);
              l.hold = k;
              l.bits = _;
            };
          },
          "zlib/inftrees.js": function (e, t, n) {
            "use strict";

            var r = e("../utils/common");
            var a = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258, 0, 0];
            var o = [16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 18, 18, 18, 18, 19, 19, 19, 19, 20, 20, 20, 20, 21, 21, 21, 21, 16, 72, 78];
            var i = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577, 0, 0];
            var s = [16, 16, 16, 16, 17, 17, 18, 18, 19, 19, 20, 20, 21, 21, 22, 22, 23, 23, 24, 24, 25, 25, 26, 26, 27, 27, 28, 28, 29, 29, 64, 64];
            t.exports = function (e, t, n, l, c, d, u, f) {
              var h;
              var m;
              var b;
              var p;
              var g;
              var w;
              var v;
              var y;
              var k;
              var _ = f.bits;
              var S = 0;
              var x = 0;
              var E = 0;
              var A = 0;
              var C = 0;
              var U = 0;
              var D = 0;
              var P = 0;
              var B = 0;
              var R = 0;
              var T = null;
              var L = 0;
              var I = new r.Buf16(16);
              var O = new r.Buf16(16);
              var z = null;
              var F = 0;
              for (S = 0; S <= 15; S++) {
                I[S] = 0;
              }
              for (x = 0; x < l; x++) {
                I[t[n + x]]++;
              }
              C = _;
              A = 15;
              for (; A >= 1 && I[A] === 0; A--);
              if (A < C) {
                C = A;
              }
              if (A === 0) {
                c[d++] = 20971520;
                c[d++] = 20971520;
                f.bits = 1;
              } else {
                for (E = 1; E < A && I[E] === 0; E++);
                if (C < E) {
                  C = E;
                }
                S = P = 1;
                for (; S <= 15; S++) {
                  if ((P = (P <<= 1) - I[S]) < 0) {
                    return -1;
                  }
                }
                if (P > 0 && (e === 0 || A !== 1)) {
                  return -1;
                }
                O[1] = 0;
                S = 1;
                for (; S < 15; S++) {
                  O[S + 1] = O[S] + I[S];
                }
                for (x = 0; x < l; x++) {
                  if (t[n + x] !== 0) {
                    u[O[t[n + x]]++] = x;
                  }
                }
                w = e === 0 ? (T = z = u, 19) : e === 1 ? (T = a, L -= 257, z = o, F -= 257, 256) : (T = i, z = s, -1);
                S = E;
                g = d;
                D = x = R = 0;
                b = -1;
                p = (B = 1 << (U = C)) - 1;
                if (e === 1 && B > 852 || e === 2 && B > 592) {
                  return 1;
                }
                while (true) {
                  k = u[x] < w ? (y = 0, u[x]) : u[x] > w ? (y = z[F + u[x]], T[L + u[x]]) : (y = 96, 0);
                  h = 1 << (v = S - D);
                  E = m = 1 << U;
                  while (c[g + (R >> D) + (m -= h)] = v << 24 | y << 16 | k, m !== 0);
                  for (h = 1 << S - 1; R & h;) {
                    h >>= 1;
                  }
                  R = h !== 0 ? (R & h - 1) + h : 0;
                  x++;
                  if (--I[S] == 0) {
                    if (S === A) {
                      break;
                    }
                    S = t[n + u[x]];
                  }
                  if (C < S && (R & p) !== b) {
                    g += E;
                    P = 1 << (U = S - (D = D === 0 ? C : D));
                    while (U + D < A && !((P -= I[U + D]) <= 0)) {
                      U++;
                      P <<= 1;
                    }
                    B += 1 << U;
                    if (e === 1 && B > 852 || e === 2 && B > 592) {
                      return 1;
                    }
                    c[b = R & p] = C << 24 | U << 16 | g - d;
                  }
                }
                if (R !== 0) {
                  c[g + R] = S - D << 24 | 4194304;
                }
                f.bits = C;
              }
              return 0;
            };
          }
        };
        for (t in n) {
          n[t].folder = t.substring(0, t.lastIndexOf("/") + 1);
        }
        function r(e) {
          var t = [];
          if (e = e.split("/").every(function (e) {
            if (e == "..") {
              return t.pop();
            } else {
              return e == "." || e == "" || t.push(e);
            }
          }) ? t.join("/") : null) {
            return n[e] || n[e + ".js"] || n[e + "/index.js"];
          } else {
            return null;
          }
        }
        function a(e, t) {
          if (e) {
            return r(e.folder + "node_modules/" + t) || a(e.parent, t);
          } else {
            return null;
          }
        }
        return function e(t, n) {
          var o = n.match(/^\//) ? null : t ? n.match(/^\.\.?\//) ? r(t.folder + n) : a(t, n) : r(n);
          if (o) {
            if (!o.exports) {
              o.parent = t;
              o(e.bind(null, o), o, o.exports = {});
            }
            return o.exports;
          }
          throw "module not found: " + n;
        }(null, e);
      },
      decompress: function (e) {
        this.exports ||= this.require("inflate.js");
        try {
          return this.exports.inflate(e);
        } catch (e) {}
      },
      hasUnityMarker: function (e) {
        return e.length >= 3 && e[0] === 31 && e[1] === 139 && e[2] === 8;
      }
    },
    br: {
      hasUnityMarker: function (e) {
        var t = "UnityWeb Compressed Content (brotli)";
        if (!e.length) {
          return false;
        }
        var n = e[0] & 1 ? e[0] & 14 ? 4 : 7 : 1;
        var r = e[0] & (1 << n) - 1;
        var a = 1 + (Math.log(35) / Math.log(2) >> 3);
        commentOffset = 1 + n + 2 + 1 + 2 + (a << 3) + 7 >> 3;
        if (r == 17 || commentOffset > e.length) {
          return false;
        }
        for (var o = r + (6 + (a << 4) + 2240 << n), i = 0; i < commentOffset; i++, o >>>= 8) {
          if (e[i] != (o & 255)) {
            return false;
          }
        }
        return String.fromCharCode.apply(null, e.subarray(commentOffset, commentOffset + 36)) == t;
      }
    }
  };
  function P(e) {
    E(e);
    var t = s.cacheControl(s[e]);
    var n = s.companyName && s.productName ? s.cachedFetch : s.fetchWithProgress;
    var r = s[e];
    var a = /file:\/\//.exec(r) ? "same-origin" : undefined;
    return n(s[e], {
      method: "GET",
      companyName: s.companyName,
      productName: s.productName,
      productVersion: s.productVersion,
      control: t,
      mode: a,
      onProgress: function (t) {
        E(e, t);
      }
    }).then(function (t) {
      if (!t.ok) {
        throw new Error("HTTP " + t.status + " " + t.statusText);
      }
      n = t.parsedBody;
      r = s[e];
      return new Promise(function (e, t) {
        try {
          for (var a in D) {
            var o;
            var i;
            var s;
            let l = D[a];
            if (D[a].hasUnityMarker(n)) {
              if (r) {
                console.log("You can reduce startup time if you configure your web server to add \"Content-Encoding: " + a + "\" response header when serving \"" + r + "\" file.");
              }
              if (!(o = D[a]).worker) {
                i = URL.createObjectURL(new Blob(["this.require = ", o.require.toString(), "; this.decompress = ", o.decompress.toString(), "; this.onmessage = ", function (e) {
                  e = {
                    id: e.data.id,
                    decompressed: this.decompress(e.data.compressed)
                  };
                  postMessage(e, e.decompressed ? [e.decompressed.buffer] : []);
                }.toString(), "; postMessage({ ready: true });"], {
                  type: "application/javascript"
                }));
                o.worker = new Worker(i);
                o.worker.onmessage = function (e) {
                  if (e.data.ready) {
                    URL.revokeObjectURL(i);
                  } else {
                    var t = this.callbacks[e.data.id];
                    if (t) {
                      delete this.callbacks[e.data.id];
                      t(e.data.decompressed);
                    }
                  }
                };
                o.worker.onerror = function (e) {
                  e.preventDefault();
                  URL.revokeObjectURL(i);
                  var t = this.callbacks;
                  this.callbacks = {};
                  this.terminate();
                  l.worker = null;
                  Object.values(t).forEach(function (e) {
                    e(null);
                  });
                };
                o.worker.callbacks = {};
                o.worker.nextCallbackId = 0;
              }
              s = o.worker.nextCallbackId++;
              o.worker.callbacks[s] = function (n) {
                if (n && n.byteLength) {
                  e(n);
                } else {
                  t(new Error("Could not decompress the " + a + " asset"));
                }
              };
              o.worker.postMessage({
                id: s,
                compressed: n
              }, [n.buffer]);
              return;
            }
          }
          e(n);
        } catch (e) {
          t(e);
        }
      });
      var n;
      var r;
    }).catch(function (e) {
      throw new Error("Failed to download " + r + ": " + (e?.message || e), {
        cause: e
      });
    });
  }
  function B() {
    var e = performance.now();
    var t = Promise.all([P("frameworkUrl").then(function (e) {
      var t = URL.createObjectURL(new Blob([e], {
        type: "application/javascript"
      }));
      return new Promise(function (e, n) {
        var r = document.createElement("script");
        r.src = t;
        r.onload = function () {
          URL.revokeObjectURL(t);
          if (typeof unityFramework == "function") {
            var r = unityFramework;
            unityFramework = null;
            e(r);
          } else {
            n(new Error("Invalid Unity framework: " + s.frameworkUrl));
          }
        };
        r.onerror = function () {
          URL.revokeObjectURL(t);
          n(new Error("Failed to load Unity framework: " + s.frameworkUrl));
        };
        document.body.appendChild(r);
        s.deinitializers.push(function () {
          document.body.removeChild(r);
        });
      });
    }), P("codeUrl")]).then(function (t) {
      if (!x) {
        s.wasmBinary = t[1];
        t[0](s);
        s.codeDownloadTimeEnd = performance.now() - e;
      }
    });
    var n = performance.now();
    var a = P("dataUrl");
    a.catch(s.startupErrorHandler);
    s.sceneArchiveUrl = new URL("aa/WebGL/packed-scenes-hornet_scenes_all_c907e217c56bc36e9412cc713b6511b0.bundle", s.streamingAssetsUrl.replace(/\/?$/, "/")).href;
    s.preRun.push(function () {
      var e;
      var t;
      var n;
      (e = s, t = function () {
        return P("sceneArchiveUrl");
      }, n = "ss-full-scene-archive", e.addRunDependency(n), e.__ssSceneArchiveStatus = {
        state: "loading"
      }, Promise.resolve().then(t).then(function (t) {
        if (!(t instanceof Uint8Array) || t.byteLength !== 506548830) {
          throw new Error("The full scene archive download is incomplete.");
        }
        for (var r = [85, 110, 105, 116, 121, 70, 83, 0], a = 0; a < r.length; a++) {
          if (t[a] !== r[a]) {
            throw new Error("The scene archive has an invalid header.");
          }
        }
        e.FS_createPath("/", "ss-area-cache", true, true);
        e.FS_createDataFile("/ss-area-cache", "hornet-scenes.bundle", t, true, false, true);
        e.__ssSceneArchiveStatus = {
          state: "ready",
          bytes: t.byteLength,
          storage: "file-backed"
        };
        e.removeRunDependency(n);
      }).catch(function (t) {
        e.__ssSceneArchiveStatus = {
          state: "failed"
        };
        throw t;
      })).catch(function (e) {
        var t = "Failed to prepare the scene archive: " + e.message;
        if (s.startupErrorHandler) {
          s.startupErrorHandler(t);
        } else {
          r(t, "error");
        }
      });
    });
    s.preRun.push(function () {
      s.addRunDependency("dataUrl");
      a.then(function (e) {
        var t = new TextDecoder("utf-8");
        var r = 0;
        function a() {
          var t = (e[r] | e[r + 1] << 8 | e[r + 2] << 16 | e[r + 3] << 24) >>> 0;
          r += 4;
          return t;
        }
        function o(t) {
          if (D.gzip.hasUnityMarker(e)) {
            throw t + ". Failed to parse binary data file, because it is still gzip-compressed and should have been uncompressed by the browser. Web server has likely provided gzip-compressed data without specifying the HTTP Response Header \"Content-Encoding: gzip\" with it to instruct the browser to decompress it. Please verify your web server hosting configuration.";
          }
          if (D.br.hasUnityMarker(e)) {
            throw t + ". Failed to parse binary data file, because it is still brotli-compressed and should have been uncompressed by the browser. Web server has likely provided brotli-compressed data without specifying the HTTP Response Header \"Content-Encoding: br\" with it to instruct the browser to decompress it. Please verify your web server hosting configuration.";
          }
          throw t;
        }
        var i = "UnityWebData1.0\0";
        var l = t.decode(e.subarray(0, 16));
        if (l != i) {
          o("Unknown data format (id=\"" + l + "\")");
        }
        r += 16;
        var c = a();
        for ((c < r || c > e.length) && o("Invalid binary data file header!"); r < c;) {
          if (r + 12 > c) {
            o("Incomplete binary data file entry!");
          }
          var d = a();
          var u = a();
          if (d < c || d + u > e.length) {
            o("Invalid binary data file size! (offset=" + d + ", size=" + u + ", file length=" + e.length + ")");
          }
          var f = a();
          if (r + f > c) {
            o("Invalid binary data file path name! (pos=" + r + ", length=" + f + ", file length=" + e.length + ")");
          }
          var h = t.decode(e.subarray(r, r + f));
          r += f;
          for (var m = 0, b = h.indexOf("/", m) + 1; b > 0; m = b, b = h.indexOf("/", m) + 1) {
            s.FS_createPath(h.substring(0, m), h.substring(m, b - 1), true, true);
          }
          s.FS_createDataFile(h, null, e.slice(d, d + u), true, true, true);
        }
        e = null;
        for (var p in D) {
          if (D[p] && D[p].worker && Object.keys(D[p].worker.callbacks || {}).length === 0) {
            D[p].worker.terminate();
            D[p].worker = null;
          }
        }
        s.removeRunDependency("dataUrl");
        s.dataUrlLoadEndTime = performance.now() - n;
      }).catch(s.startupErrorHandler);
    });
    return t;
  }
  return new Promise(function (e, t) {
    var r;
    function a(e) {
      if (!x) {
        x = true;
        t(e);
      }
    }
    if (s.SystemInfo.hasWebGL) {
      if (s.SystemInfo.hasWebGL == 1) {
        r = "Your browser does not support graphics API \"WebGL 2\" which is required for this content.";
        if (s.SystemInfo.browser == "Safari" && parseInt(s.SystemInfo.browserVersion) < 15) {
          if (s.SystemInfo.mobile || navigator.maxTouchPoints > 1) {
            r += "\nUpgrade to iOS 15 or later.";
          } else {
            r += "\nUpgrade to Safari 15 or later.";
          }
        }
        t(r);
      } else if (s.SystemInfo.hasWasm) {
        s.startupErrorHandler = a;
        n(0);
        s.postRun.push(function () {
          n(1);
          s.WebPlayer.WaitForInitialization().then(function () {
            if (!x) {
              delete s.startupErrorHandler;
              e(_);
              s.pageStartupTime = performance.now();
            }
          }).catch(a);
        });
        Promise.resolve().then(function () {
          return navigator.gpu?.requestAdapter();
        }).then(function (e) {
          s.SystemInfo.hasWebGPU = Boolean(e);
        }, function (e) {
          s.SystemInfo.hasWebGPU = false;
          console.warn("[Unity] WebGPU adapter check failed:", e);
        }).then(B).catch(a);
      } else {
        t("Your browser does not support WebAssembly.");
      }
    } else {
      t("Your browser does not support WebGL.");
    }
  });
}

(function (_0x499ab9, _0x583640) {
  const _0xa40264 = _0x583640(_0x499ab9);
  if (typeof module === "object" && module.exports) {
    module.exports = _0xa40264;
  }
  if (_0x499ab9 && typeof _0x499ab9 === "object") {
    _0x499ab9.OomQuit2ReleaseHarness851 = _0xa40264;
    _0x499ab9.createOomQuit2ReleaseHarness851 = _0xa40264.createOomQuit2ReleaseHarness851;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function (_0x2e1a54) {
  'use strict';

  const _0x2cea90 = Object.freeze({
    QUIT_TO_MENU_MOVE_NEXT: 61519,
    RETURN_TO_MAIN_MENU_MOVE_NEXT: 53156,
    GM_UNLOAD_SCENE: 52716,
    ADDRESSABLES_UNLOAD_SCENE_ASYNC: 30934,
    ADDRESSABLES_ON_SCENE_UNLOADED: 138294,
    RESOURCE_MANAGER_REMOVE_OP_CACHE: 162441,
    RESOURCE_MANAGER_RELEASE: 162445,
    ASYNC_OP_HANDLE_RELEASE: 162895,
    ADDRESSABLES_IMPL_RELEASE: 138328,
    ASSET_BUNDLE_PROVIDER_PROVIDE: 162698,
    ASSET_BUNDLE_PROVIDER_RELEASE: 162700,
    ASSET_BUNDLE_PROVIDER_RELEASE_B0: 162706,
    ASSET_BUNDLE_RESOURCE_COMPLETE_LOAD: 162683,
    ASSET_BUNDLE_RESOURCE_WEB_REQ_COMPLETE: 162684,
    ASSET_BUNDLE_RESOURCE_UNLOAD: 162685,
    LOCATION_GET_INTERNAL_ID_A: 162831,
    LOCATION_GET_INTERNAL_ID_B: 138586
  });
  const _0x583a0d = Object.freeze({
    COROUTINE_STATE: 8,
    COROUTINE_CURRENT: 12,
    COROUTINE_THIS: 16,
    GM_SCENE_NAME: 20,
    GM_NEXT_SCENE_NAME: 28,
    GM_SCENE_LOAD: 284,
    GM_LAST_SCENE_LOAD: 384,
    SCENE_LOAD_INFO_PTR: 8,
    SCENE_LOAD_INFO_SCENE_NAME: 12,
    SCENE_LOAD_OP_HANDLE: 12,
    SCENE_LOAD_OP_INTERNAL_OP: 12,
    SCENE_LOAD_OP_VERSION_OR_TARGET_NAME: 16,
    SCENE_LOAD_OP_LOCATION_NAME_OR_VERSION: 20,
    INTERNAL_OP_RESULT: 32,
    INTERNAL_OP_REF_COUNT_OR_VERSION: 36,
    ASSET_BUNDLE_RESOURCE_BUNDLE: 8,
    ASSET_BUNDLE_RESOURCE_REQUEST_OP: 12,
    ASSET_BUNDLE_RESOURCE_LOAD_HANDLE: 32,
    RESOURCE_LOCATION_INTERNAL_ID: 12,
    RESOURCE_LOCATION_PROVIDER_ID: 16,
    RESOURCE_LOCATION_PRIMARY_KEY: 24,
    IL2CPP_STRING_LENGTH: 8,
    IL2CPP_STRING_CHARS: 12
  });
  const _0x549c5a = Object.freeze(["packed-core_assets_all", "packed-foundations_assets_all", "packed-localisation_assets_all", "packed-ui_assets_all", "packed-shaders_unitybuiltinshaders", "packed-materials_assets_all", "packed-fonts_assets_all", "packed-audio-master_assets_all", "packed-audio-sfx_assets_all", "packed-audio-voices_assets_all", "packed-audio-hornetvoices_assets_all", "packed-audio-hornetmusic_assets_all", "packed-audio-atmos_assets_all", "packed-audio-music_assets_all", "packed-audio-ui_assets_all", "packed-audio-soundoptions_assets_all", "packed-audio-musicoptions_assets_all", "packed-audio-vibrationfiles_assets_all", "unitydefaultresources_assets_all"]);
  const _0x33b042 = Object.freeze(["packed-scenes-menu_title_", "packed-scenes-quit_to_menu_", "scenes_scenes_scenes/menu_title", "scenes_scenes_scenes/quit_to_menu"]);
  const _0x2c1fe4 = Object.freeze(["packed-animations-belltownhouseanim_assets_all_1e8d4e735b275f12537f0aa3ae7c9ff8.bundle", "packed-animations-clockworkdancersanim_assets_all_c3d6f32dc6421dfedbfd5d644d1dc36d.bundle", "packed-animations-fleagamedodgeplat_assets_all_3e9e89f39031abc9057ddf5d644d1dc36d.bundle", "packed-animations-fleagamedodgeplat_assets_all_3e9e89f39031abc9057ddf528291c722.bundle", "packed-animations-hornetstrungupanim_assets_all_c6e684363608e2c9a1e5bad1734435ca.bundle", "packed-animations-join_ring_animator_assets_all_6dc1b31454a73c287f124bf397cbb98c.bundle", "packed-animations-lantern_glow_019_assets_all_cee6af70e5e2b51e9f719ee4c9c88533.bundle", "packed-animations-lavahaze(1)_assets_all_f8726fb95e3781a387648029b1c00c94.bundle", "packed-animations-npc_assets_all_a4fa06d517093202691ef61fdc5379bb.bundle", "packed-animations-slabcloaksceneanim_assets_all_c7ecc4fedd0e7666ab38f88e6f89a479.bundle", "packed-animations-strumstringanim_assets_all_5c781f6fceaca2b9f0d90c64f73555fe.bundle", "packed-animations-weaverwebshotsceneanim_assets_all_5f0d6609c413da1742b8a5399f4f0720.bundle", "packed-audio-atmoscues_assets_all_555a6d36d8c2af7076dbd02bf0a2eeda.bundle", "packed-audio-audioplayeractor2dnoreverb_assets_all_28e5be14762a99c85fe808b6c0cea41c.bundle", "packed-audio-audioplayeractordistantv3_assets_all_4c6e86839cca8cea61601652e5d19596.bundle", "packed-audio-audioplayeractorinfiniterange_assets_all_ddf4622b7f42780a24712bbd2fe13e2e.bundle", "packed-audio-audioplayergreyroot_assets_all_05d77bd6f3d5dd6b193a606439b6633d.bundle", "packed-audio-cinematics_assets_all_0e913cdd2d9e2cc715f27d82f5cc397a.bundle", "packed-audio-diegeticmusic_assets_all_416c70b5bbfc903ea065c4914a1f0d94.bundle", "packed-cinematics_assets_all_5ec2ac5cfb98b69438cb91f6e253bbbc.bundle", "packed-pieces_assets_all_1266ff9ae9e61f5a30431fe007d76c01.bundle", "packed-scenes-hornet_scenes_all_c907e217c56bc36e9412cc713b6511b0.bundle", "packed-sprites-anticring_assets_all_18a78b9f68eca3c989a850b1fece1cbb.bundle", "packed-sprites-masks_assets_all_ee221219d3e5897142ba21b5be0ab368.bundle", "packed-tilemapdata_assets_all_ed498d76f233cf7607e0dc3487cf1745.bundle"]);
  function _0x479856(_0x268a62) {
    return _0x268a62 >>> 0;
  }
  function _0x38aee3(_0x4d2891) {
    return "0x" + (_0x4d2891 >>> 0).toString(16).padStart(8, "0");
  }
  function _0x5f2c36(_0x2e93ee, _0x1fb013, _0xac69e4) {
    if (!_0x2e93ee || !_0x2e93ee.buffer || _0x2e93ee.buffer.detached || typeof _0x2e93ee.byteLength !== "number") {
      return false;
    }
    const _0x5b651a = _0x1fb013 >>> 0;
    if (_0x5b651a === 0) {
      return false;
    }
    const _0x160f37 = _0xac69e4 >>> 0;
    return _0x5b651a + _0x160f37 <= _0x2e93ee.byteLength;
  }
  function _0x314824(_0x315360, _0x16b694) {
    const _0x113ce4 = _0x16b694 >>> 0;
    if (!_0x5f2c36(_0x315360, _0x113ce4, 4)) {
      return 0;
    }
    return _0x315360.getUint32(_0x113ce4, true) >>> 0;
  }
  function _0x322915(_0xc74f5d, _0x3adfdd) {
    const _0x18b29b = _0x3adfdd >>> 0;
    if (!_0x5f2c36(_0xc74f5d, _0x18b29b, 4)) {
      return 0;
    }
    return _0xc74f5d.getInt32(_0x18b29b, true) | 0;
  }
  function _0x6908f3(_0x1e8f34, _0x5263b7, _0x32a132) {
    const _0x40591f = _0x5263b7 >>> 0;
    if (!_0x5f2c36(_0x1e8f34, _0x40591f, 4)) {
      return false;
    }
    _0x1e8f34.setUint32(_0x40591f, _0x32a132 >>> 0, true);
    return true;
  }
  function _0x2dca6e(_0x40ca9c, _0x1a1d06, _0x18ab41) {
    const _0x240b47 = _0x1a1d06 >>> 0;
    if (!_0x5f2c36(_0x40ca9c, _0x240b47, 4)) {
      return false;
    }
    _0x40ca9c.setInt32(_0x240b47, _0x18ab41 | 0, true);
    return true;
  }
  function _0x318d8a(_0x30bcc2, _0x1704df, _0x1e71d6 = 1024) {
    const _0x15197b = _0x1704df >>> 0;
    if (!_0x30bcc2 || _0x15197b === 0) {
      return null;
    }
    if (!_0x5f2c36(_0x30bcc2, _0x15197b, _0x583a0d.IL2CPP_STRING_CHARS)) {
      return null;
    }
    const _0x4d4cfa = _0x30bcc2.getInt32(_0x15197b + _0x583a0d.IL2CPP_STRING_LENGTH >>> 0, true);
    if (_0x4d4cfa <= 0 || _0x4d4cfa > _0x1e71d6) {
      return null;
    }
    const _0x54c136 = _0x15197b + _0x583a0d.IL2CPP_STRING_CHARS >>> 0;
    const _0x44d5f5 = _0x4d4cfa * 2 >>> 0;
    if (!_0x5f2c36(_0x30bcc2, _0x54c136, _0x44d5f5)) {
      return null;
    }
    const _0x5cdfd2 = new Array(_0x4d4cfa);
    for (let _0x6f76cf = 0; _0x6f76cf < _0x4d4cfa; _0x6f76cf++) {
      const _0x32d86c = _0x30bcc2.getUint16(_0x54c136 + _0x6f76cf * 2 >>> 0, true);
      if (_0x32d86c === 0) {
        return null;
      }
      _0x5cdfd2[_0x6f76cf] = _0x32d86c;
    }
    return String.fromCharCode.apply(null, _0x5cdfd2);
  }
  function _0x28a9a0(_0x12996a, _0x5b65ad) {
    if (!_0x12996a || typeof _0x12996a !== "string") {
      return "gameplay";
    }
    const _0x4b1f2d = _0x12996a.toLowerCase();
    for (let _0x58f2f4 = 0; _0x58f2f4 < _0x33b042.length; _0x58f2f4++) {
      if (_0x4b1f2d.includes(_0x33b042[_0x58f2f4])) {
        return "menu";
      }
    }
    for (let _0x3a1f7e = 0; _0x3a1f7e < _0x549c5a.length; _0x3a1f7e++) {
      if (_0x4b1f2d.includes(_0x549c5a[_0x3a1f7e])) {
        return "core";
      }
    }
    if (Array.isArray(_0x5b65ad)) {
      for (let _0x3a755c = 0; _0x3a755c < _0x5b65ad.length; _0x3a755c++) {
        const _0x25cebf = String(_0x5b65ad[_0x3a755c] || "").toLowerCase();
        if (_0x25cebf && _0x4b1f2d.includes(_0x25cebf)) {
          return "core";
        }
      }
    }
    for (let _0x132434 = 0; _0x132434 < _0x2c1fe4.length; _0x132434++) {
      const _0x207508 = _0x2c1fe4[_0x132434].toLowerCase().replace(/\.bundle$/, "");
      if (_0x4b1f2d.includes(_0x207508)) {
        return "gameplay";
      }
    }
    if (_0x4b1f2d.includes("packed-") || _0x4b1f2d.includes("unitybuiltinassets") || _0x4b1f2d.includes("monoscripts") || _0x4b1f2d.includes("unitydefaultresources") || _0x4b1f2d.startsWith("loc_0x")) {
      return "core";
    }
    return "gameplay";
  }
  const _0x129f1c = Object.freeze({
    i32: 127,
    i64: 126,
    f32: 125,
    f64: 124
  });
  function _0x70f171(_0x2f115c) {
    const _0x246b3c = [];
    let _0x5229aa = _0x2f115c >>> 0;
    do {
      let _0x50f6da = _0x5229aa & 127;
      _0x5229aa >>>= 7;
      if (_0x5229aa !== 0) {
        _0x50f6da |= 128;
      }
      _0x246b3c.push(_0x50f6da);
    } while (_0x5229aa !== 0);
    return _0x246b3c;
  }
  function _0x40a41e(_0x165afe, _0x23c3dd = ["i32", "i32"], _0x41b9e3 = ["i32"]) {
    if (typeof WebAssembly === "object" && typeof WebAssembly.Function === "function") {
      try {
        return new WebAssembly.Function({
          parameters: _0x23c3dd,
          results: _0x41b9e3
        }, _0x165afe);
      } catch (_0x5634cc) {}
    }
    if (typeof WebAssembly !== "object" || typeof WebAssembly.Module !== "function") {
      return _0x165afe;
    }
    const _0x178bdf = _0x23c3dd.map(_0x5639eb => _0x129f1c[_0x5639eb] || 127);
    const _0x303286 = _0x41b9e3.map(_0x3fce37 => _0x129f1c[_0x3fce37] || 127);
    const _0x28b7ce = [1, 96, ..._0x70f171(_0x178bdf.length), ..._0x178bdf, ..._0x70f171(_0x303286.length), ..._0x303286];
    const _0x49ab8e = [1, 1, 101, 1, 102, 0, 0];
    const _0x45c193 = [1, 0];
    const _0x5ba65d = [1, 1, 119, 0, 1];
    const _0x3ec201 = [0];
    for (let _0x126ded = 0; _0x126ded < _0x178bdf.length; _0x126ded++) {
      _0x3ec201.push(32, ..._0x70f171(_0x126ded));
    }
    _0x3ec201.push(16, 0, 11);
    const _0x55dba4 = [1, ..._0x70f171(_0x3ec201.length), ..._0x3ec201];
    function _0x3810b4(_0xaa3a54, _0x2efb35) {
      return [_0xaa3a54, ..._0x70f171(_0x2efb35.length), ..._0x2efb35];
    }
    const _0x34b53f = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, ..._0x3810b4(1, _0x28b7ce), ..._0x3810b4(2, _0x49ab8e), ..._0x3810b4(3, _0x45c193), ..._0x3810b4(7, _0x5ba65d), ..._0x3810b4(10, _0x55dba4)]);
    const _0x4ab60f = new WebAssembly.Module(_0x34b53f);
    const _0x2bd0ae = new WebAssembly.Instance(_0x4ab60f, {
      e: {
        f: _0x165afe
      }
    });
    return _0x2bd0ae.exports.w;
  }
  function _0x5690a9(_0x513287, _0x17968e) {
    const _0x33b499 = _0x479856(_0x17968e);
    if (!_0x513287 || _0x33b499 === 0 || !_0x5f2c36(_0x513287, _0x33b499, 24)) {
      return {
        sceneLoadPtr: _0x33b499,
        sceneLoadHex: _0x38aee3(_0x33b499),
        exists: false,
        targetSceneName: null,
        sceneNameStrPtr: 0,
        handleAddr: 0,
        m_InternalOp: 0,
        m_InternalOpHex: _0x38aee3(0),
        m_Version: 0,
        m_ReferenceCount: 0,
        isValid: false
      };
    }
    const _0x39b103 = _0x314824(_0x513287, _0x33b499 + _0x583a0d.SCENE_LOAD_INFO_PTR >>> 0);
    let _0x1104b1 = 0;
    let _0x426260 = null;
    if (_0x39b103 !== 0 && _0x5f2c36(_0x513287, _0x39b103, 16)) {
      const _0xcc31ae = _0x314824(_0x513287, _0x39b103 + _0x583a0d.SCENE_LOAD_INFO_SCENE_NAME >>> 0);
      const _0x16129f = _0x318d8a(_0x513287, _0xcc31ae);
      if (_0x16129f) {
        _0x1104b1 = _0xcc31ae;
        _0x426260 = _0x16129f;
      }
    }
    const _0x1e7970 = _0x314824(_0x513287, _0x33b499 + 16 >>> 0);
    const _0xa95042 = _0x318d8a(_0x513287, _0x1e7970);
    const _0x49825f = _0x314824(_0x513287, _0x33b499 + 20 >>> 0);
    const _0x56454f = _0x318d8a(_0x513287, _0x49825f);
    let _0x4cf399 = 0;
    if (_0xa95042) {
      if (!_0x426260) {
        _0x426260 = _0xa95042;
        _0x1104b1 = _0x1e7970;
      }
      _0x4cf399 = _0x322915(_0x513287, _0x33b499 + 20 >>> 0);
    } else {
      _0x4cf399 = _0x322915(_0x513287, _0x33b499 + 16 >>> 0);
      if (!_0x426260 && _0x56454f) {
        _0x426260 = _0x56454f;
        _0x1104b1 = _0x49825f;
      }
    }
    const _0x5dc7be = _0x33b499 + _0x583a0d.SCENE_LOAD_OP_HANDLE >>> 0;
    const _0x2d4222 = _0x314824(_0x513287, _0x33b499 + _0x583a0d.SCENE_LOAD_OP_INTERNAL_OP >>> 0);
    let _0x434d47 = 0;
    if (_0x2d4222 !== 0 && _0x5f2c36(_0x513287, _0x2d4222, 44)) {
      _0x434d47 = _0x322915(_0x513287, _0x2d4222 + _0x583a0d.INTERNAL_OP_REF_COUNT_OR_VERSION >>> 0);
    }
    const _0x4ed60a = _0x33b499 >= 1048576 && Boolean(_0x426260) && _0x2d4222 !== 0 && _0x434d47 > 0;
    return {
      sceneLoadPtr: _0x33b499,
      sceneLoadHex: _0x38aee3(_0x33b499),
      exists: true,
      sceneLoadInfoPtr: _0x39b103,
      targetSceneName: _0x426260,
      sceneNameStrPtr: _0x1104b1,
      handleAddr: _0x5dc7be,
      m_InternalOp: _0x2d4222,
      m_InternalOpHex: _0x38aee3(_0x2d4222),
      m_Version: _0x4cf399,
      m_ReferenceCount: _0x434d47,
      isValid: _0x4ed60a
    };
  }
  function _0x43dbfb(_0x5df550, _0x2bcbcc) {
    const _0x1cb318 = _0x479856(_0x2bcbcc);
    if (!_0x5df550 || _0x1cb318 === 0 || !_0x5f2c36(_0x5df550, _0x1cb318, 388)) {
      return {
        gmPtr: _0x1cb318,
        gmHex: _0x38aee3(_0x1cb318),
        exists: false,
        sceneName: null,
        nextSceneName: null,
        sceneLoadPtr: 0,
        lastSceneLoadPtr: 0,
        sceneLoad: _0x5690a9(_0x5df550, 0),
        lastSceneLoad: _0x5690a9(_0x5df550, 0)
      };
    }
    const _0x45105d = _0x314824(_0x5df550, _0x1cb318 + _0x583a0d.GM_SCENE_NAME >>> 0);
    const _0x19ea5f = _0x314824(_0x5df550, _0x1cb318 + _0x583a0d.GM_NEXT_SCENE_NAME >>> 0);
    const _0x5b4f16 = _0x314824(_0x5df550, _0x1cb318 + _0x583a0d.GM_SCENE_LOAD >>> 0);
    const _0x162ade = _0x314824(_0x5df550, _0x1cb318 + _0x583a0d.GM_LAST_SCENE_LOAD >>> 0);
    return {
      gmPtr: _0x1cb318,
      gmHex: _0x38aee3(_0x1cb318),
      exists: true,
      sceneName: _0x318d8a(_0x5df550, _0x45105d),
      nextSceneName: _0x318d8a(_0x5df550, _0x19ea5f),
      sceneLoadPtr: _0x5b4f16,
      lastSceneLoadPtr: _0x162ade,
      sceneLoad: _0x5690a9(_0x5df550, _0x5b4f16),
      lastSceneLoad: _0x5690a9(_0x5df550, _0x162ade)
    };
  }
  function _0x503859(_0x36c299, _0x548776, _0x1a7b08) {
    const _0x4b5d92 = _0x479856(_0x548776);
    if (_0x4b5d92 === 0) {
      return null;
    }
    if (_0x1a7b08 && _0x1a7b08.has(_0x4b5d92)) {
      return _0x1a7b08.get(_0x4b5d92);
    }
    if (!_0x36c299 || !_0x5f2c36(_0x36c299, _0x4b5d92, 16)) {
      return null;
    }
    const _0x21e885 = _0x314824(_0x36c299, _0x4b5d92 + _0x583a0d.RESOURCE_LOCATION_INTERNAL_ID >>> 0);
    const _0x8f147a = _0x318d8a(_0x36c299, _0x21e885);
    if (_0x8f147a) {
      if (_0x1a7b08) {
        _0x1a7b08.set(_0x4b5d92, _0x8f147a);
      }
      return _0x8f147a;
    }
    const _0x59ec29 = _0x314824(_0x36c299, _0x4b5d92 + _0x583a0d.RESOURCE_LOCATION_PRIMARY_KEY >>> 0);
    const _0x5253a9 = _0x318d8a(_0x36c299, _0x59ec29);
    if (_0x5253a9) {
      if (_0x1a7b08) {
        _0x1a7b08.set(_0x4b5d92, _0x5253a9);
      }
      return _0x5253a9;
    }
    return null;
  }
  function _0x4c98c1(_0x5b2021, _0x4923db) {
    const _0xf891fc = _0x479856(_0x4923db);
    if (!_0x5b2021 || _0xf891fc === 0 || !_0x5f2c36(_0x5b2021, _0xf891fc, 16)) {
      return {
        assetObjPtr: _0xf891fc,
        assetObjHex: _0x38aee3(_0xf891fc),
        exists: false,
        m_AssetBundle: 0,
        m_RequestOperation: 0
      };
    }
    return {
      assetObjPtr: _0xf891fc,
      assetObjHex: _0x38aee3(_0xf891fc),
      exists: true,
      m_AssetBundle: _0x314824(_0x5b2021, _0xf891fc + _0x583a0d.ASSET_BUNDLE_RESOURCE_BUNDLE >>> 0),
      m_RequestOperation: _0x314824(_0x5b2021, _0xf891fc + _0x583a0d.ASSET_BUNDLE_RESOURCE_REQUEST_OP >>> 0)
    };
  }
  function _0x5653ac(_0x5b20e8 = {}) {
    let _0x478a7e = _0x5b20e8.mode === "repair" ? "repair" : "observe";
    let _0x2aaece = _0x5b20e8.enableGuardA !== false;
    const _0x4209b4 = _0x5b20e8.enableGuardB !== false;
    const _0x386a81 = typeof _0x5b20e8.guardBMinCycle === "number" ? _0x5b20e8.guardBMinCycle : 2;
    const _0x3a8dd3 = Array.isArray(_0x5b20e8.extraCorePatterns) ? _0x5b20e8.extraCorePatterns.slice() : [];
    let _0xaed844 = null;
    let _0x41ff53 = null;
    function _0x15b094() {
      if (typeof _0x5b20e8.getDataView === "function") {
        const _0x22dd8f = _0x5b20e8.getDataView();
        if (_0x22dd8f && _0x22dd8f.buffer && !_0x22dd8f.buffer.detached) {
          return _0x22dd8f;
        }
      }
      if (_0x5b20e8.memory && _0x5b20e8.memory.buffer instanceof ArrayBuffer && !_0x5b20e8.memory.buffer.detached) {
        if (_0xaed844 !== _0x5b20e8.memory.buffer) {
          _0xaed844 = _0x5b20e8.memory.buffer;
          _0x41ff53 = new DataView(_0xaed844);
        }
        return _0x41ff53;
      }
      const _0x4791c5 = _0x2e1a54 || {};
      const _0x346fbe = _0x5b20e8.Module || _0x4791c5.Module || _0x4791c5.unityInstance?.Module;
      const _0x558d0f = _0x346fbe?.asm?.Kk?.buffer || _0x346fbe?.asm?.il?.buffer || _0x346fbe?.HEAPU8?.buffer || _0x346fbe?.wasmMemory?.buffer || _0x346fbe?.asm?.memory?.buffer || null;
      if (_0x558d0f instanceof ArrayBuffer && !_0x558d0f.detached) {
        if (_0xaed844 !== _0x558d0f) {
          _0xaed844 = _0x558d0f;
          _0x41ff53 = new DataView(_0x558d0f);
        }
        return _0x41ff53;
      }
      return null;
    }
    function _0xb1aa39() {
      if (typeof _0x5b20e8.getTable === "function") {
        return _0x5b20e8.getTable();
      }
      if (_0x5b20e8.table) {
        return _0x5b20e8.table;
      }
      const _0x5369ae = _0x2e1a54 || {};
      const _0xd2adaa = _0x5b20e8.Module || _0x5369ae.Module || _0x5369ae.unityInstance?.Module;
      return _0xd2adaa?.asm?.kl || _0xd2adaa?.wasmTable || null;
    }
    const _0x4e41c3 = new Map();
    let _0x3f2f67 = false;
    let _0x2df79f = _0x479856(_0x5b20e8.initialGmPtr || 0);
    let _0x36fb5f = 0;
    let _0x86eb2e = null;
    const _0x29c4aa = [];
    const _0x500667 = new Map();
    const _0x3ba893 = new Map();
    const _0x763463 = new Set();
    const _0x49b9dc = new Set();
    const _0x239816 = [];
    const _0x356815 = [];
    const _0x22bbe2 = [];
    const _0x4c97b1 = 256;
    let _0xffe638 = 0;
    const _0x34e2ec = [];
    const _0x13409d = [];
    let _0x1bcb19 = false;
    let _0x83a31a = false;
    let _0x4045d5 = 0;
    let _0x4867aa = 0;
    let _0x1e99b4 = 0;
    const _0x24cfe4 = new Map();
    function _0x1300b0(_0x4ef701, _0x5630d2) {
      const _0x528b58 = _0x4ef701.cycleIndex;
      _0x4ef701.modeAtStart = _0x478a7e;
      _0x4ef701.triggerSource = _0x5630d2;
      _0x4ef701.gmPtr = _0x2df79f;
      _0x4ef701.gmHex = _0x38aee3(_0x2df79f);
      _0x4ef701.returnToMainMenuStates = [];
      _0x4ef701.quitToMenuStates = [];
      _0x4ef701.gmSnapshots = [];
      _0x4ef701.onSceneUnloadedCount = 0;
      _0x4ef701.nativeProviderReleases = 0;
      _0x4ef701.guardBProviderReleases = 0;
      _0x4ef701.totalProviderReleases = 0;
      _0x4ef701.gameplayBundlesReleased = 0;
      _0x4ef701.menuBundlesReleased = 0;
      _0x4ef701.coreBundlesReleased = 0;
      _0x4ef701.resourceUnloads = 0;
      _0x4ef701.guardATriggered = false;
      _0x4ef701.guardAUnloadedSceneLoads = [];
      _0x4ef701.guardBTriggered = false;
      _0x4ef701.guardBDrainedBundles = [];
      _0x4ef701.releasedBundleNames = [];
      _0x4ef701.bundleAfterNonZeroCount = 0;
      _0x4ef701.quitToMenuFinished = false;
      const _0x46aa28 = _0x528b58 + ":";
      for (const _0x3b92c9 of Array.from(_0x49b9dc)) {
        if (_0x3b92c9.startsWith(_0x46aa28)) {
          _0x49b9dc.delete(_0x3b92c9);
        }
      }
      for (const _0x562b1d of Array.from(_0x763463)) {
        if (_0x562b1d.startsWith(_0x46aa28)) {
          _0x763463.delete(_0x562b1d);
        }
      }
      for (let _0x1ba1d3 = _0x239816.length - 1; _0x1ba1d3 >= 0; _0x1ba1d3--) {
        if (_0x239816[_0x1ba1d3].cycleIndex === _0x528b58) {
          _0x239816.splice(_0x1ba1d3, 1);
        }
      }
      for (let _0x1abd8c = _0x356815.length - 1; _0x1abd8c >= 0; _0x1abd8c--) {
        if (_0x356815[_0x1abd8c].cycleIndex === _0x528b58) {
          _0x356815.splice(_0x1abd8c, 1);
        }
      }
      for (let _0xbaa53b = _0x22bbe2.length - 1; _0xbaa53b >= 0; _0xbaa53b--) {
        if (_0x22bbe2[_0xbaa53b].cycleIndex === _0x528b58) {
          _0x22bbe2.splice(_0xbaa53b, 1);
        }
      }
    }
    function _0x3db3af(_0x24f275) {
      if (!_0x86eb2e) {
        _0x36fb5f += 1;
        _0x86eb2e = {
          cycleIndex: _0x36fb5f,
          label: "Quit-" + _0x36fb5f,
          modeAtStart: _0x478a7e,
          triggerSource: _0x24f275,
          gmPtr: _0x2df79f,
          gmHex: _0x38aee3(_0x2df79f),
          returnToMainMenuStates: [],
          quitToMenuStates: [],
          gmSnapshots: [],
          onSceneUnloadedCount: 0,
          nativeProviderReleases: 0,
          guardBProviderReleases: 0,
          totalProviderReleases: 0,
          gameplayBundlesReleased: 0,
          menuBundlesReleased: 0,
          coreBundlesReleased: 0,
          resourceUnloads: 0,
          guardATriggered: false,
          guardAUnloadedSceneLoads: [],
          guardBTriggered: false,
          guardBDrainedBundles: [],
          releasedBundleNames: [],
          bundleAfterNonZeroCount: 0
        };
        _0x29c4aa.push(_0x86eb2e);
      }
      return _0x86eb2e;
    }
    function _0x4dd83b(_0x59ae26, _0x4c1c1a) {
      const _0x569772 = _0x479856(_0x59ae26);
      if (_0x569772 !== 0 && typeof _0x4c1c1a === "string" && _0x4c1c1a.length > 0) {
        _0x500667.set(_0x569772, _0x4c1c1a);
      }
      return _0x569772;
    }
    function _0x2b8b36(_0x85b802) {
      const _0x334bb3 = _0x479856(_0x85b802);
      if (_0x334bb3 !== 0) {
        _0x2df79f = _0x334bb3;
        if (_0x86eb2e && _0x86eb2e.gmPtr === 0) {
          _0x86eb2e.gmPtr = _0x334bb3;
          _0x86eb2e.gmHex = _0x38aee3(_0x334bb3);
        }
      }
      return _0x334bb3;
    }
    function _0x4e5050(_0x198d14, _0xd87917, _0x2570d9, _0x5a3029) {
      let _0x5cdc45 = _0x479856(_0x198d14);
      const _0x13b033 = _0x479856(_0xd87917);
      const _0x271a1c = _0x479856(_0x2570d9);
      if (_0x13b033 === 0 || _0x271a1c === 0) {
        return null;
      }
      if (_0x5cdc45 !== 0) {
        _0x4867aa = _0x5cdc45;
      }
      const _0x19affe = _0x15b094();
      if (_0x5a3029 && typeof _0x5a3029 === "string") {
        _0x500667.set(_0x13b033, _0x5a3029);
      }
      const _0x42e218 = _0x5a3029 || _0x503859(_0x19affe, _0x13b033, _0x500667) || "loc_" + _0x38aee3(_0x13b033);
      const _0xf5cd56 = _0x28a9a0(_0x42e218, _0x3a8dd3);
      const _0x42c44c = _0x4c98c1(_0x19affe, _0x271a1c);
      const _0x232f8a = _0x13b033 + ":" + _0x271a1c;
      const _0xc7d492 = _0x3ba893.get(_0x232f8a);
      if (_0x5cdc45 === 0) {
        _0x5cdc45 = _0xc7d492 && _0xc7d492.providerPtr || _0x4867aa || 0;
      }
      for (const [_0x41e0cd, _0x2c5ea3] of Array.from(_0x3ba893.entries())) {
        if (_0x2c5ea3.locationPtr === _0x13b033 && _0x2c5ea3.assetObjPtr !== _0x271a1c) {
          if (_0x5cdc45 === 0 && _0x2c5ea3.providerPtr !== 0) {
            _0x5cdc45 = _0x2c5ea3.providerPtr;
          }
          const _0x4bf653 = _0x4c98c1(_0x19affe, _0x2c5ea3.assetObjPtr);
          const _0x25fc9f = !_0x2c5ea3.currentlyLoaded || _0x4bf653.exists && _0x4bf653.m_AssetBundle === 0;
          if (_0x25fc9f) {
            _0x3ba893.delete(_0x41e0cd);
          }
        }
      }
      const _0x3ec843 = {
        tupleKey: _0x232f8a,
        providerPtr: _0x5cdc45,
        providerHex: _0x38aee3(_0x5cdc45),
        locationPtr: _0x13b033,
        locationHex: _0x38aee3(_0x13b033),
        assetObjPtr: _0x271a1c,
        assetObjHex: _0x38aee3(_0x271a1c),
        locationKey: _0x42e218,
        category: _0xf5cd56,
        lastSeenBundlePtr: _0x42c44c.m_AssetBundle || (_0xc7d492 ? _0xc7d492.lastSeenBundlePtr : 0),
        currentlyLoaded: _0x42c44c.exists ? _0x42c44c.m_AssetBundle !== 0 : true,
        releasedInCycle: _0xc7d492 ? _0xc7d492.releasedInCycle : 0,
        releaseCount: _0xc7d492 ? _0xc7d492.releaseCount : 0
      };
      _0x3ba893.set(_0x232f8a, _0x3ec843);
      return _0x3ec843;
    }
    function _0x4cfd95(_0xe35f11) {
      if (_0x4e41c3.has(_0xe35f11)) {
        return _0x4e41c3.get(_0xe35f11);
      }
      const _0x226a77 = _0xb1aa39();
      if (!_0x226a77) {
        return null;
      }
      if (typeof _0x226a77.get === "function") {
        try {
          return _0x226a77.get(_0xe35f11) || null;
        } catch (_0xfe95e1) {
          return null;
        }
      }
      return _0x226a77[_0xe35f11] || null;
    }
    function _0x1ada65(_0x2852b4, _0x1fd27d) {
      if (_0x478a7e !== "repair" || !_0x2aaece || _0x1bcb19) {
        return;
      }
      const _0x3244f9 = _0x15b094();
      const _0xe5000b = _0x479856((typeof _0x5b20e8.getGmPtr === "function" ? _0x5b20e8.getGmPtr() : 0) || _0x2df79f);
      if (!_0x3244f9 || _0xe5000b === 0) {
        return;
      }
      const _0x38852e = _0x43dbfb(_0x3244f9, _0xe5000b);
      _0x2852b4.gmSnapshots.push({
        stage: "quitToMenu_state0_before_guardA",
        snapshot: _0x38852e
      });
      if (!_0x38852e.exists) {
        return;
      }
      const _0x5b7c46 = [];
      if (_0x38852e.lastSceneLoadPtr !== 0) {
        _0x5b7c46.push({
          field: "lastSceneLoad",
          offset: _0x583a0d.GM_LAST_SCENE_LOAD,
          info: _0x38852e.lastSceneLoad
        });
      }
      if (_0x38852e.sceneLoadPtr !== 0 && _0x38852e.sceneLoadPtr !== _0x38852e.lastSceneLoadPtr) {
        _0x5b7c46.push({
          field: "sceneLoad",
          offset: _0x583a0d.GM_SCENE_LOAD,
          info: _0x38852e.sceneLoad
        });
      }
      _0x1bcb19 = true;
      try {
        for (let _0x5c0b05 = 0; _0x5c0b05 < _0x5b7c46.length; _0x5c0b05++) {
          const _0x29dfbc = _0x5b7c46[_0x5c0b05];
          const _0x4b1a2d = _0x29dfbc.info;
          const _0x39735a = _0x4b1a2d.sceneLoadPtr;
          const _0x1b46de = _0x2852b4.cycleIndex + ":" + _0x39735a;
          if (!_0x4b1a2d.exists || !_0x4b1a2d.isValid || _0x763463.has(_0x1b46de)) {
            continue;
          }
          let _0x3532f8 = null;
          let _0x83bef1 = false;
          const _0x383c34 = _0x4cfd95(_0x2cea90.GM_UNLOAD_SCENE);
          const _0x5da0e6 = _0x4cfd95(_0x2cea90.ASYNC_OP_HANDLE_RELEASE);
          const _0x616845 = _0x4cfd95(_0x2cea90.RESOURCE_MANAGER_RELEASE);
          if (typeof _0x383c34 === "function") {
            _0x3532f8 = "GameManager::UnloadScene(slot=52716)";
            try {
              _0x383c34(_0xe5000b | 0, (_0x4b1a2d.sceneNameStrPtr || 0) | 0, _0x39735a | 0, 0);
            } catch (_0x4036ba) {}
            _0x83bef1 = true;
          } else {
            const _0x2aa7ad = _0x5690a9(_0x3244f9, _0x39735a);
            if (_0x2aa7ad.isValid && typeof _0x5da0e6 === "function") {
              _0x3532f8 = "AsyncOperationHandle::Release(slot=162895)";
              _0x5da0e6(_0x4b1a2d.handleAddr | 0, 0);
              _0x83bef1 = true;
            } else if (_0x2aa7ad.isValid && typeof _0x616845 === "function") {
              const _0x4261b9 = _0xb1aa39();
              const _0x19010d = _0x4261b9 && typeof _0x4261b9.get === "function" && (typeof _0x4261b9.length !== "number" || _0x4261b9.length > 138209) ? _0x4261b9.get(138209) : null;
              const _0x49c616 = typeof _0x19010d === "function" ? _0x479856(_0x19010d(0)) : 0;
              if (_0x49c616 !== 0) {
                _0x3532f8 = "ResourceManager::Release(slot=162445)";
                _0x616845(_0x49c616 | 0, _0x4b1a2d.handleAddr | 0, 0);
                _0x83bef1 = true;
              }
            }
          }
          if (_0x83bef1) {
            _0x763463.add(_0x1b46de);
            _0x2852b4.guardATriggered = true;
            const _0x131db2 = _0x5690a9(_0x15b094(), _0x39735a);
            const _0x36dee2 = {
              guard: "GuardA",
              cycleIndex: _0x2852b4.cycleIndex,
              quitToMenuCoroutinePtr: _0x479856(_0x1fd27d),
              gmPtr: _0xe5000b,
              gmHex: _0x38aee3(_0xe5000b),
              field: _0x29dfbc.field,
              sceneLoadPtr: _0x39735a,
              sceneLoadHex: _0x38aee3(_0x39735a),
              targetSceneName: _0x4b1a2d.targetSceneName,
              methodUsed: _0x3532f8,
              before: {
                m_InternalOp: _0x4b1a2d.m_InternalOp,
                m_InternalOpHex: _0x4b1a2d.m_InternalOpHex,
                m_Version: _0x4b1a2d.m_Version,
                m_ReferenceCount: _0x4b1a2d.m_ReferenceCount,
                isValid: _0x4b1a2d.isValid
              },
              after: {
                m_InternalOp: _0x131db2.m_InternalOp,
                m_InternalOpHex: _0x131db2.m_InternalOpHex,
                m_Version: _0x131db2.m_Version,
                m_ReferenceCount: _0x131db2.m_ReferenceCount,
                isValid: _0x131db2.isValid
              }
            };
            _0x2852b4.guardAUnloadedSceneLoads.push(_0x36dee2);
            _0x34e2ec.push(_0x36dee2);
          }
        }
      } catch (_0x21fab6) {
        _0x13409d.push({
          phase: "GuardA",
          cycleIndex: _0x2852b4.cycleIndex,
          message: String(_0x21fab6 && _0x21fab6.message ? _0x21fab6.message : _0x21fab6)
        });
      } finally {
        _0x1bcb19 = false;
      }
    }
    function _0x3e0bca(_0x5a5d98, _0x4d47e7) {
      if (_0x478a7e !== "repair" || !_0x4209b4 || _0x83a31a) {
        return;
      }
      if (_0x5a5d98.cycleIndex < _0x386a81) {
        return;
      }
      const _0x839766 = _0x4cfd95(_0x2cea90.ASSET_BUNDLE_PROVIDER_RELEASE);
      if (typeof _0x839766 !== "function") {
        return;
      }
      const _0x3963c6 = _0x15b094();
      _0x83a31a = true;
      try {
        for (const [_0x580819, _0x1f6eb0] of _0x3ba893.entries()) {
          if (_0x1f6eb0.category !== "gameplay") {
            continue;
          }
          const _0x22abbe = _0x5a5d98.cycleIndex + ":" + _0x580819;
          if (_0x49b9dc.has(_0x22abbe)) {
            continue;
          }
          const _0x2cbc7f = _0x4c98c1(_0x15b094(), _0x1f6eb0.assetObjPtr);
          const _0x105d00 = _0x2cbc7f.exists ? _0x2cbc7f.m_AssetBundle !== 0 : _0x1f6eb0.currentlyLoaded;
          if (!_0x105d00) {
            continue;
          }
          _0x5a5d98.guardBTriggered = true;
          try {
            _0x37cf4f(_0x1f6eb0.providerPtr, _0x1f6eb0.locationPtr, _0x1f6eb0.assetObjPtr, 0, "GuardB");
            const _0x5db0e6 = _0x4c98c1(_0x15b094(), _0x1f6eb0.assetObjPtr);
            const _0x47e671 = {
              guard: "GuardB",
              cycleIndex: _0x5a5d98.cycleIndex,
              quitToMenuCoroutinePtr: _0x479856(_0x4d47e7),
              providerPtr: _0x1f6eb0.providerPtr,
              providerHex: _0x1f6eb0.providerHex,
              locationPtr: _0x1f6eb0.locationPtr,
              locationHex: _0x1f6eb0.locationHex,
              assetObjPtr: _0x1f6eb0.assetObjPtr,
              assetObjHex: _0x1f6eb0.assetObjHex,
              locationKey: _0x1f6eb0.locationKey,
              bundleBefore: _0x2cbc7f.m_AssetBundle,
              bundleAfter: _0x5db0e6.m_AssetBundle,
              requestAfter: _0x5db0e6.m_RequestOperation
            };
            _0x5a5d98.guardBDrainedBundles.push(_0x47e671);
            _0x34e2ec.push(_0x47e671);
          } catch (_0xd4db6a) {
            _0x13409d.push({
              phase: "GuardB_item",
              cycleIndex: _0x5a5d98.cycleIndex,
              tupleKey: _0x580819,
              locationKey: _0x1f6eb0.locationKey,
              message: String(_0xd4db6a && _0xd4db6a.message ? _0xd4db6a.message : _0xd4db6a)
            });
          }
        }
      } finally {
        _0x83a31a = false;
      }
    }
    function _0x37cf4f(_0x5c7530, _0x1ebe83, _0x56b44f, _0x3227b1, _0xa325bf) {
      const _0x31373e = _0x479856(_0x5c7530);
      const _0x46063e = _0x479856(_0x1ebe83);
      const _0x2396b2 = _0x479856(_0x56b44f);
      const _0x1aa3e8 = _0x479856(_0x3227b1);
      if (_0x86eb2e && _0x86eb2e.quitToMenuFinished) {
        _0x86eb2e = null;
      }
      const _0x32bb2a = _0x3db3af(_0xa325bf || "AssetBundleProvider::Release");
      const _0x385fc1 = _0x46063e + ":" + _0x2396b2;
      const _0x3d9864 = _0x32bb2a.cycleIndex + ":" + _0x385fc1;
      const _0x27659a = _0x15b094();
      const _0x183b4d = _0x4c98c1(_0x27659a, _0x2396b2);
      if (_0x49b9dc.has(_0x3d9864) && (!_0x183b4d.exists || _0x183b4d.m_AssetBundle === 0)) {
        return;
      }
      const _0x33abbf = _0x4e5050(_0x31373e, _0x46063e, _0x2396b2, null);
      const _0x1097ae = _0x4cfd95(_0x2cea90.ASSET_BUNDLE_PROVIDER_RELEASE);
      let _0x4c2635 = false;
      _0x4045d5 += 1;
      try {
        if (typeof _0x1097ae === "function") {
          _0x1097ae(_0x31373e | 0, _0x46063e | 0, _0x2396b2 | 0, _0x1aa3e8 | 0);
        }
      } catch (_0x448f26) {
        _0x4c2635 = true;
        _0x13409d.push({
          phase: "AssetBundleProvider::Release",
          message: String(_0x448f26 && _0x448f26.message ? _0x448f26.message : _0x448f26)
        });
        throw _0x448f26;
      } finally {
        _0x4045d5 -= 1;
      }
      const _0x3f7402 = _0x15b094();
      const _0x35b5c7 = _0x4c98c1(_0x3f7402, _0x2396b2);
      _0x49b9dc.add(_0x3d9864);
      if (_0x33abbf) {
        _0x33abbf.currentlyLoaded = _0x35b5c7.exists ? _0x35b5c7.m_AssetBundle !== 0 : false;
        _0x33abbf.releasedInCycle = _0x32bb2a.cycleIndex;
        _0x33abbf.releaseCount += 1;
      }
      const _0x2ca65c = _0x33abbf ? _0x33abbf.category : _0x28a9a0(_0x503859(_0x3f7402, _0x46063e, _0x500667), _0x3a8dd3);
      const _0x52fed2 = _0x33abbf ? _0x33abbf.locationKey : _0x503859(_0x3f7402, _0x46063e, _0x500667) || "loc_" + _0x38aee3(_0x46063e);
      _0x32bb2a.totalProviderReleases += 1;
      if (_0xa325bf === "GuardB") {
        _0x32bb2a.guardBProviderReleases += 1;
      } else {
        _0x32bb2a.nativeProviderReleases += 1;
      }
      if (_0x2ca65c === "gameplay") {
        _0x32bb2a.gameplayBundlesReleased += 1;
      } else if (_0x2ca65c === "menu") {
        _0x32bb2a.menuBundlesReleased += 1;
      } else {
        _0x32bb2a.coreBundlesReleased += 1;
      }
      if (_0x35b5c7.m_AssetBundle !== 0) {
        _0x32bb2a.bundleAfterNonZeroCount += 1;
      }
      _0x32bb2a.releasedBundleNames.push(_0x52fed2);
      if (_0x2ca65c === "menu" && _0x52fed2.toLowerCase().includes("packed-scenes-quit_to_menu_") && _0x32bb2a.quitToMenuStates.includes(8)) {
        _0x32bb2a.quitToMenuFinished = true;
      }
      _0x239816.push({
        cycleIndex: _0x32bb2a.cycleIndex,
        origin: _0xa325bf || "native",
        providerPtr: _0x31373e,
        providerHex: _0x38aee3(_0x31373e),
        locationPtr: _0x46063e,
        locationHex: _0x38aee3(_0x46063e),
        assetObjPtr: _0x2396b2,
        assetObjHex: _0x38aee3(_0x2396b2),
        locationKey: _0x52fed2,
        category: _0x2ca65c,
        bundleBefore: _0x183b4d.m_AssetBundle,
        requestBefore: _0x183b4d.m_RequestOperation,
        bundleAfter: _0x35b5c7.m_AssetBundle,
        requestAfter: _0x35b5c7.m_RequestOperation,
        threw: _0x4c2635
      });
    }
    function _0x3dd7f0(_0x36d755, _0x5195c3) {
      const _0x3d5962 = _0x479856(_0x36d755);
      const _0x59155a = _0x479856(_0x5195c3);
      const _0x749e97 = _0x15b094();
      const _0x159a65 = _0x749e97 ? _0x322915(_0x749e97, _0x3d5962 + _0x583a0d.COROUTINE_STATE >>> 0) : -1;
      const _0x1224e1 = _0x749e97 ? _0x314824(_0x749e97, _0x3d5962 + _0x583a0d.COROUTINE_THIS >>> 0) : 0;
      if (_0x159a65 === 0) {
        if (_0x86eb2e && _0x86eb2e.returnToMainMenuStates.length === 0 && _0x86eb2e.quitToMenuStates.length === 0) {
          _0x1300b0(_0x86eb2e, "ReturnToMainMenu::MoveNext");
        } else {
          _0x86eb2e = null;
        }
      }
      if (_0x1224e1 !== 0) {
        _0x2b8b36(_0x1224e1);
      }
      const _0x11a1e1 = _0x3db3af("ReturnToMainMenu::MoveNext");
      _0x11a1e1.returnToMainMenuStates.push(_0x159a65);
      if (_0x749e97 && _0x1224e1 !== 0 && _0x159a65 === 0) {
        _0x11a1e1.gmSnapshots.push({
          stage: "returnToMainMenu_state0",
          snapshot: _0x43dbfb(_0x749e97, _0x1224e1)
        });
      }
      const _0x5f20e8 = _0x4cfd95(_0x2cea90.RETURN_TO_MAIN_MENU_MOVE_NEXT);
      const _0x3999f4 = typeof _0x5f20e8 === "function" ? _0x5f20e8(_0x3d5962 | 0, _0x59155a | 0) | 0 : 0;
      return _0x3999f4;
    }
    function _0xaf3cf8(_0xe7ef8a, _0xde3f04) {
      const _0xde830a = _0x479856(_0xe7ef8a);
      const _0x332083 = _0x479856(_0xde3f04);
      const _0x1e6f58 = _0x15b094();
      const _0x25562b = _0x1e6f58 ? _0x322915(_0x1e6f58, _0xde830a + _0x583a0d.COROUTINE_STATE >>> 0) : -1;
      if (_0x25562b === 0 && _0x86eb2e) {
        if (_0x86eb2e.quitToMenuStates.includes(0)) {
          _0x86eb2e = null;
        } else if (_0x86eb2e.returnToMainMenuStates.length === 0 && _0x86eb2e.quitToMenuStates.length === 0 && _0x86eb2e.gameplayBundlesReleased === 0) {
          _0x1300b0(_0x86eb2e, "QuitToMenu::MoveNext");
        }
      }
      const _0x56e641 = _0x3db3af("QuitToMenu::MoveNext");
      _0x56e641.quitToMenuStates.push(_0x25562b);
      if (_0x25562b === 0) {
        _0x1ada65(_0x56e641, _0xde830a);
      } else if (_0x25562b === 2) {
        _0x3e0bca(_0x56e641, _0xde830a);
      }
      const _0x3e4b4a = _0x4cfd95(_0x2cea90.QUIT_TO_MENU_MOVE_NEXT);
      const _0x12193b = typeof _0x3e4b4a === "function" ? _0x3e4b4a(_0xde830a | 0, _0x332083 | 0) | 0 : 0;
      const _0x171b82 = _0x15b094();
      const _0x1acbcc = _0x171b82 ? _0x322915(_0x171b82, _0xde830a + _0x583a0d.COROUTINE_STATE >>> 0) : -1;
      if (_0x25562b !== 2 && _0x1acbcc === 2) {
        _0x3e0bca(_0x56e641, _0xde830a);
      }
      if (_0x25562b >= 9 && _0x12193b === 0) {
        _0x56e641.quitToMenuFinished = true;
      }
      return _0x12193b;
    }
    function _0x223255(_0x326206, _0x1f10df, _0x36c5c2, _0x5ae8b3) {
      const _0x572019 = _0x479856(_0x326206);
      const _0x406904 = _0x479856(_0x1f10df);
      const _0x2956fb = _0x479856(_0x36c5c2);
      const _0x4cc5ad = _0x479856(_0x5ae8b3);
      _0x2b8b36(_0x572019);
      if (_0x86eb2e && _0x2956fb !== 0) {
        _0x763463.add(_0x86eb2e.cycleIndex + ":" + _0x2956fb);
      }
      const _0xdde4bc = _0x4cfd95(_0x2cea90.GM_UNLOAD_SCENE);
      if (typeof _0xdde4bc === "function") {
        _0xdde4bc(_0x572019 | 0, _0x406904 | 0, _0x2956fb | 0, _0x4cc5ad | 0);
      }
    }
    function _0x2996d0(_0xf714cd, _0x3e3689, _0x40722c) {
      const _0x4927c0 = _0x479856(_0xf714cd);
      const _0x20208a = _0x479856(_0x3e3689);
      const _0x4738cb = _0x479856(_0x40722c);
      if (_0x86eb2e && _0x86eb2e.quitToMenuFinished) {
        _0x86eb2e = null;
      }
      const _0x36aeda = _0x3db3af("AddressablesImpl::OnSceneUnloaded");
      _0x36aeda.onSceneUnloadedCount += 1;
      _0xffe638 += 1;
      if (_0x22bbe2.length === _0x4c97b1) {
        _0x22bbe2.shift();
      }
      _0x22bbe2.push({
        cycleIndex: _0x36aeda.cycleIndex,
        addressablesImplPtr: _0x4927c0,
        addressablesImplHex: _0x38aee3(_0x4927c0),
        sceneStructVal: _0x20208a
      });
      const _0x292808 = _0x4cfd95(_0x2cea90.ADDRESSABLES_ON_SCENE_UNLOADED);
      if (typeof _0x292808 === "function") {
        _0x292808(_0x4927c0 | 0, _0x20208a | 0, _0x4738cb | 0);
      }
    }
    const _0x29dc83 = "/ss-bundle-cache/";
    const _0x15a8ed = _0x2e1a54.__ssBundleCache1004 = _0x2e1a54.__ssBundleCache1004 || {
      materialized: Object.create(null),
      inFlight: Object.create(null),
      queue: [],
      activeFetches: 0,
      maxConcurrent: 2,
      dirCreated: false,
      hits: 0,
      deferred: 0,
      completed: 0,
      failed: 0,
      totalBytes: 0,
      errors: []
    };
    function _0x13e402() {
      while (_0x15a8ed.activeFetches < _0x15a8ed.maxConcurrent && _0x15a8ed.queue.length > 0) {
        const _0x57c24e = _0x15a8ed.queue.shift();
        _0x15a8ed.activeFetches += 1;
        (async function _0x406dc1() {
          let _0x2eafd3 = null;
          for (let _0x1f5cab = 0; _0x1f5cab < 3; _0x1f5cab++) {
            try {
              const _0x40189d = await fetch(_0x57c24e.url, {
                credentials: "same-origin"
              });
              if (!_0x40189d || !_0x40189d.ok) {
                throw new Error("HTTP " + (_0x40189d ? _0x40189d.status : "0"));
              }
              const _0x32fcaf = await _0x40189d.arrayBuffer();
              const _0xf86116 = new Uint8Array(_0x32fcaf);
              if (_0xf86116.byteLength < 32 || _0xf86116[0] !== 85 || _0xf86116[1] !== 110 || _0xf86116[2] !== 105 || _0xf86116[3] !== 116 || _0xf86116[4] !== 121 || _0xf86116[5] !== 70 || _0xf86116[6] !== 83 || _0xf86116[7] !== 0) {
                throw new Error("Invalid UnityFS header for " + _0x57c24e.filename + " (" + _0xf86116.byteLength + " B)");
              }
              if (!_0x15a8ed.dirCreated) {
                _0x57c24e.mod.FS_createPath("/", "ss-bundle-cache", true, true);
                _0x15a8ed.dirCreated = true;
              }
              if (!_0x15a8ed.materialized[_0x57c24e.filename]) {
                _0x57c24e.mod.FS_createDataFile("/ss-bundle-cache", _0x57c24e.filename, _0xf86116, true, false, true);
                _0x15a8ed.materialized[_0x57c24e.filename] = _0xf86116.byteLength;
                _0x15a8ed.totalBytes += _0xf86116.byteLength;
              }
              _0x15a8ed.completed += 1;
              return true;
            } catch (_0x22afd6) {
              _0x2eafd3 = _0x22afd6;
              if (_0x1f5cab < 2) {
                await new Promise(function (_0x2ea1ce) {
                  setTimeout(_0x2ea1ce, (_0x1f5cab + 1) * 250);
                });
              }
            }
          }
          _0x15a8ed.failed += 1;
          if (_0x15a8ed.errors.length < 32) {
            _0x15a8ed.errors.push(_0x57c24e.filename + ": " + String(_0x2eafd3 && _0x2eafd3.message ? _0x2eafd3.message : _0x2eafd3));
          }
          return false;
        })().then(function (_0x5dfab2) {
          _0x15a8ed.activeFetches -= 1;
          delete _0x15a8ed.inFlight[_0x57c24e.filename];
          _0x57c24e.resolve(_0x5dfab2);
          _0x13e402();
        });
      }
    }
    function _0x4ea9f2(_0x172168, _0x2fd855, _0x574655) {
      if (_0x15a8ed.materialized[_0x2fd855]) {
        return Promise.resolve(true);
      }
      if (_0x15a8ed.inFlight[_0x2fd855]) {
        return _0x15a8ed.inFlight[_0x2fd855];
      }
      const _0x480524 = new Promise(function (_0x423a1e) {
        _0x15a8ed.queue.push({
          mod: _0x172168,
          filename: _0x2fd855,
          url: _0x574655,
          resolve: _0x423a1e
        });
        _0x13e402();
      });
      _0x15a8ed.inFlight[_0x2fd855] = _0x480524;
      return _0x480524;
    }
    function _0x2ab606(_0x33404d, _0x4520d9, _0x22da63) {
      const _0x33b60f = _0x479856(_0x33404d);
      const _0x24cb78 = _0x479856(_0x4520d9);
      const _0x1d259a = _0x479856(_0x22da63);
      if (_0x33b60f !== 0) {
        _0x4867aa = _0x33b60f;
      }
      const _0x31fb0c = _0x15b094();
      const _0x10e7a9 = _0x31fb0c && _0x24cb78 !== 0 ? _0x314824(_0x31fb0c, _0x24cb78 + 4 >>> 0) : 0;
      if (_0x10e7a9 !== 0 && _0x33b60f !== 0) {
        const _0x50b466 = _0x24cfe4.get(_0x10e7a9);
        _0x24cfe4.set(_0x10e7a9, {
          providerPtr: _0x33b60f,
          locationPtr: _0x50b466 ? _0x50b466.locationPtr : 0
        });
      }
      try {
        const _0x181a49 = _0x2e1a54 || {};
        const _0xebe5cc = _0x5b20e8.Module || _0x181a49.Module || _0x181a49.unityInstance && _0x181a49.unityInstance.Module || null;
        const _0x4c57f7 = _0xb1aa39();
        if (_0xebe5cc && typeof _0xebe5cc.FS_createDataFile === "function" && _0xebe5cc.asm && typeof _0xebe5cc.asm.dl === "function" && _0x4c57f7 && typeof _0x4c57f7.get === "function" && _0x24cb78 !== 0 && _0x31fb0c) {
          const _0x1296ce = _0x4c57f7.get(36044);
          if (typeof _0x1296ce === "function") {
            const _0x3e1ec6 = _0x479856(_0x1296ce(_0x24cb78 | 0, 0));
            if (_0x3e1ec6 !== 0) {
              const _0x4243dc = _0x15b094();
              const _0x99f005 = _0x314824(_0x4243dc, _0x3e1ec6 + 12 >>> 0);
              const _0x195e5e = _0x318d8a(_0x4243dc, _0x99f005);
              if (_0x195e5e && _0x195e5e.indexOf(_0x29dc83) === 0) {
                const _0x2c37d5 = _0x195e5e.slice(_0x29dc83.length);
                if (_0x15a8ed.materialized[_0x2c37d5]) {
                  _0x15a8ed.hits += 1;
                } else {
                  _0x15a8ed.deferred += 1;
                  const _0x3cd038 = _0x314824(_0x4243dc, _0x24cb78);
                  const _0x5dc3d3 = _0x314824(_0x4243dc, _0x24cb78 + 4 >>> 0);
                  const _0x529321 = _0x314824(_0x4243dc, _0x24cb78 + 8 >>> 0);
                  if (_0x5dc3d3 !== 0) {
                    _0x24cfe4.set(_0x5dc3d3, {
                      providerPtr: _0x33b60f || _0x4867aa,
                      locationPtr: _0x3e1ec6
                    });
                  }
                  const _0xa4dc3a = _0x4c57f7.get(177161);
                  const _0x167b9d = _0x4c57f7.get(177168);
                  const _0x48e7ab = _0x5dc3d3 !== 0 && typeof _0xa4dc3a === "function" ? _0x479856(_0xa4dc3a(_0x5dc3d3 | 0, 0)) : 0;
                  const _0x49d914 = _0xebe5cc.sceneArchiveUrl && _0xebe5cc.sceneArchiveUrl.replace(/[^/]+$/, "") || new URL("aa/WebGL/", new URL((_0xebe5cc.streamingAssetsUrl || "StreamingAssets").replace(/\/?$/, "/"), _0x2e1a54.location && _0x2e1a54.location.href || "http://localhost/").href).href;
                  _0x4ea9f2(_0xebe5cc, _0x2c37d5, _0x49d914 + _0x2c37d5).then(function () {
                    const _0x13b9ec = _0xebe5cc.asm;
                    const _0x10b3b1 = _0x13b9ec.dl() >>> 0;
                    const _0x206c94 = _0x13b9ec.fl(16) >>> 0;
                    try {
                      const _0x1886bc = _0x15b094();
                      _0x6908f3(_0x1886bc, _0x206c94, _0x3cd038);
                      _0x6908f3(_0x1886bc, _0x206c94 + 4 >>> 0, _0x5dc3d3);
                      _0x6908f3(_0x1886bc, _0x206c94 + 8 >>> 0, _0x529321);
                      _0x6908f3(_0x1886bc, _0x206c94 + 12 >>> 0, 0);
                      _0x1e99b4 = 0;
                      const _0x2606a0 = _0x4cfd95(_0x2cea90.ASSET_BUNDLE_PROVIDER_PROVIDE);
                      if (typeof _0x2606a0 === "function") {
                        _0x2606a0(_0x33b60f | 0, _0x206c94 | 0, _0x1d259a | 0);
                      }
                      const _0x6d8fc2 = _0x1e99b4 || _0x3e1ec6;
                      if (_0x5dc3d3 !== 0 && (_0x33b60f !== 0 || _0x6d8fc2 !== 0)) {
                        const _0x5bf30a = _0x24cfe4.get(_0x5dc3d3);
                        _0x24cfe4.set(_0x5dc3d3, {
                          providerPtr: _0x33b60f || (_0x5bf30a ? _0x5bf30a.providerPtr : _0x4867aa),
                          locationPtr: _0x6d8fc2 || (_0x5bf30a ? _0x5bf30a.locationPtr : 0)
                        });
                      }
                    } finally {
                      _0x13b9ec.el(_0x10b3b1);
                      if (_0x48e7ab && typeof _0x167b9d === "function") {
                        try {
                          _0x167b9d(_0x48e7ab | 0, 0);
                        } catch (_0x45d4c1) {}
                      }
                    }
                  });
                  return;
                }
              }
            }
          }
        }
      } catch (_0x17fc91) {
        if (_0x15a8ed.errors.length < 32) {
          _0x15a8ed.errors.push("hook: " + String(_0x17fc91 && _0x17fc91.message ? _0x17fc91.message : _0x17fc91));
        }
      }
      _0x1e99b4 = 0;
      const _0xd3b79f = _0x4cfd95(_0x2cea90.ASSET_BUNDLE_PROVIDER_PROVIDE);
      if (typeof _0xd3b79f === "function") {
        _0xd3b79f(_0x33b60f | 0, _0x24cb78 | 0, _0x1d259a | 0);
      }
      const _0x522eef = _0x15b094();
      const _0x5ab1c2 = _0x10e7a9 || (_0x522eef && _0x24cb78 !== 0 ? _0x314824(_0x522eef, _0x24cb78 + 4 >>> 0) : 0);
      const _0x3fa32c = _0x1e99b4;
      if (_0x5ab1c2 !== 0 && (_0x33b60f !== 0 || _0x3fa32c !== 0)) {
        const _0xf3677a = _0x24cfe4.get(_0x5ab1c2);
        _0x24cfe4.set(_0x5ab1c2, {
          providerPtr: _0x33b60f || (_0xf3677a ? _0xf3677a.providerPtr : _0x4867aa),
          locationPtr: _0x3fa32c || (_0xf3677a ? _0xf3677a.locationPtr : 0)
        });
      }
    }
    function _0x56aa1e(_0x38fb9c, _0x138c7e, _0x2ee886, _0x343212) {
      _0x37cf4f(_0x38fb9c, _0x138c7e, _0x2ee886, _0x343212, _0x83a31a ? "GuardB" : "native");
    }
    function _0x3f1d06(_0x338632, _0x5da55f, _0x13dd61) {
      const _0x4d25a2 = _0x479856(_0x338632);
      const _0x5362f0 = _0x479856(_0x5da55f);
      const _0x59218f = _0x479856(_0x13dd61);
      const _0x125cf7 = _0x15b094();
      const _0x578cf7 = _0x4c98c1(_0x125cf7, _0x4d25a2);
      const _0x11efc4 = _0x4cfd95(_0x2cea90.ASSET_BUNDLE_RESOURCE_UNLOAD);
      const _0x445126 = typeof _0x11efc4 === "function" ? _0x11efc4(_0x4d25a2 | 0, _0x5362f0 | 0, _0x59218f | 0) | 0 : 0;
      const _0x246877 = _0x4c98c1(_0x15b094(), _0x4d25a2);
      if (_0x86eb2e) {
        _0x86eb2e.resourceUnloads += 1;
      }
      _0x356815.push({
        cycleIndex: _0x86eb2e ? _0x86eb2e.cycleIndex : _0x36fb5f,
        slot: _0x2cea90.ASSET_BUNDLE_RESOURCE_UNLOAD,
        assetObjPtr: _0x4d25a2,
        assetObjHex: _0x38aee3(_0x4d25a2),
        outUnloadOpPtr: _0x5362f0,
        bundleBefore: _0x578cf7.m_AssetBundle,
        bundleAfter: _0x246877.m_AssetBundle,
        requestAfter: _0x246877.m_RequestOperation,
        returned: _0x445126
      });
      return _0x445126;
    }
    function _0x4823f0(_0x23e2c3, _0x1962d7) {
      if (_0x23e2c3 === 0) {
        return;
      }
      const _0x6f271d = _0x15b094();
      const _0x31d9b9 = _0x6f271d ? _0x314824(_0x6f271d, _0x23e2c3 + 24 >>> 0) : 0;
      const _0xfcc15a = _0x31d9b9 !== 0 ? _0x24cfe4.get(_0x31d9b9) : null;
      const _0x5cf3c1 = _0xfcc15a && _0xfcc15a.locationPtr || _0x1e99b4 || _0x1962d7 || 0;
      const _0x426ff6 = _0xfcc15a && _0xfcc15a.providerPtr || _0x4867aa || 0;
      if (_0x31d9b9 !== 0 && _0x5cf3c1 !== 0) {
        _0x24cfe4.set(_0x31d9b9, {
          providerPtr: _0x426ff6,
          locationPtr: _0x5cf3c1
        });
      }
      if (_0x5cf3c1 !== 0) {
        const _0x5d44ee = _0x503859(_0x6f271d, _0x5cf3c1, _0x500667) || "";
        const _0x1ea268 = _0x5d44ee ? _0x28a9a0(_0x5d44ee, _0x3a8dd3) : "core";
        let _0x1e509f = _0x1ea268 === "gameplay";
        if (!_0x1e509f) {
          for (const _0x3f2053 of _0x3ba893.values()) {
            if (_0x3f2053.locationPtr === _0x5cf3c1 && _0x3f2053.category === "gameplay") {
              _0x1e509f = true;
              break;
            }
          }
        }
        if (_0x1e509f) {
          _0x4e5050(_0x426ff6, _0x5cf3c1, _0x23e2c3, null);
        }
      }
    }
    function _0x460386(_0x1f4f8e, _0x5e9126, _0x50185f) {
      const _0x2a079d = _0x479856(_0x1f4f8e);
      const _0x4d59c5 = _0x479856(_0x5e9126);
      const _0x5af0e7 = _0x479856(_0x50185f);
      const _0x147563 = _0x1e99b4;
      const _0x3fcb99 = _0x4cfd95(_0x2cea90.ASSET_BUNDLE_RESOURCE_COMPLETE_LOAD);
      let _0x354ec4 = 0;
      if (typeof _0x3fcb99 === "function") {
        _0x354ec4 = _0x3fcb99(_0x2a079d | 0, _0x4d59c5 | 0, _0x5af0e7 | 0) | 0;
      }
      _0x4823f0(_0x2a079d, _0x147563);
      return _0x354ec4;
    }
    function _0x3eff8a(_0x21b62a, _0x2b6812, _0x56faf8) {
      const _0x4d6902 = _0x479856(_0x21b62a);
      const _0x1fe2f9 = _0x479856(_0x2b6812);
      const _0x4c6731 = _0x479856(_0x56faf8);
      const _0x14504e = _0x1e99b4;
      _0x1e99b4 = 0;
      const _0x10889d = _0x4cfd95(_0x2cea90.ASSET_BUNDLE_RESOURCE_WEB_REQ_COMPLETE);
      if (typeof _0x10889d === "function") {
        _0x10889d(_0x4d6902 | 0, _0x1fe2f9 | 0, _0x4c6731 | 0);
      }
      _0x4823f0(_0x4d6902, _0x14504e);
    }
    function _0xe8be79(_0x578042) {
      return function _0x501d6c(_0x318fa0, _0x4dc34a) {
        const _0x50dee4 = _0x479856(_0x318fa0);
        const _0x22edde = _0x479856(_0x4dc34a);
        if (_0x50dee4 !== 0) {
          _0x1e99b4 = _0x50dee4;
        }
        const _0x5a1b8f = _0x4cfd95(_0x578042);
        let _0x574c56 = 0;
        if (typeof _0x5a1b8f === "function") {
          _0x574c56 = _0x479856(_0x5a1b8f(_0x50dee4 | 0, _0x22edde | 0));
        } else {
          const _0x58e1b3 = _0x15b094();
          if (_0x58e1b3 && _0x50dee4 !== 0) {
            _0x574c56 = _0x314824(_0x58e1b3, _0x50dee4 + _0x583a0d.RESOURCE_LOCATION_INTERNAL_ID >>> 0);
          }
        }
        const _0x1f8bb4 = _0x15b094();
        const _0x10c546 = _0x318d8a(_0x1f8bb4, _0x574c56);
        if (_0x10c546) {
          _0x500667.set(_0x50dee4, _0x10c546);
        }
        return _0x574c56 | 0;
      };
    }
    function _0x4e694c(_0x1af011, _0x5545fb, _0x19bb0a, _0x502f02, _0xee01b6) {
      if (!_0x1af011) {
        return false;
      }
      if (typeof _0x1af011.get === "function" && typeof _0x1af011.set === "function") {
        let _0x2d8727 = null;
        try {
          _0x2d8727 = _0x1af011.get(_0x5545fb);
        } catch (_0x1dfe17) {
          return false;
        }
        if (typeof _0x2d8727 !== "function") {
          return false;
        }
        if (!_0x4e41c3.has(_0x5545fb)) {
          _0x4e41c3.set(_0x5545fb, _0x2d8727);
        }
        try {
          const _0x2d61a2 = _0x40a41e(_0x19bb0a, _0x502f02, _0xee01b6);
          _0x1af011.set(_0x5545fb, _0x2d61a2);
          return true;
        } catch (_0x28387b) {
          if (_0xee01b6.length > 0) {
            try {
              const _0x46bc9f = _0x40a41e(_0x19bb0a, _0x502f02, []);
              _0x1af011.set(_0x5545fb, _0x46bc9f);
              return true;
            } catch (_0xe2ba00) {
              return false;
            }
          }
          return false;
        }
      } else if (typeof _0x1af011 === "object") {
        const _0x44aebc = _0x1af011[_0x5545fb];
        if (typeof _0x44aebc !== "function") {
          return false;
        }
        if (!_0x4e41c3.has(_0x5545fb)) {
          _0x4e41c3.set(_0x5545fb, _0x44aebc);
        }
        _0x1af011[_0x5545fb] = _0x19bb0a;
        return true;
      }
      return false;
    }
    function _0x2dd759() {
      const _0x17a4f0 = _0xb1aa39();
      if (!_0x17a4f0) {
        return {
          installed: false,
          reason: "no_table"
        };
      }
      const _0x2f7428 = [];
      const _0x24ff72 = [{
        slot: _0x2cea90.RETURN_TO_MAIN_MENU_MOVE_NEXT,
        fn: _0x3dd7f0,
        params: ["i32", "i32"],
        results: ["i32"]
      }, {
        slot: _0x2cea90.QUIT_TO_MENU_MOVE_NEXT,
        fn: _0xaf3cf8,
        params: ["i32", "i32"],
        results: ["i32"]
      }, {
        slot: _0x2cea90.GM_UNLOAD_SCENE,
        fn: _0x223255,
        params: ["i32", "i32", "i32", "i32"],
        results: []
      }, {
        slot: _0x2cea90.ADDRESSABLES_ON_SCENE_UNLOADED,
        fn: _0x2996d0,
        params: ["i32", "i32", "i32"],
        results: []
      }, {
        slot: _0x2cea90.ASSET_BUNDLE_PROVIDER_PROVIDE,
        fn: _0x2ab606,
        params: ["i32", "i32", "i32"],
        results: []
      }, {
        slot: _0x2cea90.ASSET_BUNDLE_PROVIDER_RELEASE,
        fn: _0x56aa1e,
        params: ["i32", "i32", "i32", "i32"],
        results: []
      }, {
        slot: _0x2cea90.ASSET_BUNDLE_RESOURCE_UNLOAD,
        fn: _0x3f1d06,
        params: ["i32", "i32", "i32"],
        results: ["i32"]
      }, {
        slot: _0x2cea90.ASSET_BUNDLE_RESOURCE_COMPLETE_LOAD,
        fn: _0x460386,
        params: ["i32", "i32", "i32"],
        results: []
      }, {
        slot: _0x2cea90.ASSET_BUNDLE_RESOURCE_WEB_REQ_COMPLETE,
        fn: _0x3eff8a,
        params: ["i32", "i32", "i32"],
        results: []
      }, {
        slot: _0x2cea90.LOCATION_GET_INTERNAL_ID_A,
        fn: _0xe8be79(_0x2cea90.LOCATION_GET_INTERNAL_ID_A),
        params: ["i32", "i32"],
        results: ["i32"]
      }, {
        slot: _0x2cea90.LOCATION_GET_INTERNAL_ID_B,
        fn: _0xe8be79(_0x2cea90.LOCATION_GET_INTERNAL_ID_B),
        params: ["i32", "i32"],
        results: ["i32"]
      }];
      for (let _0x5a4334 = 0; _0x5a4334 < _0x24ff72.length; _0x5a4334++) {
        const _0x4e4dd0 = _0x24ff72[_0x5a4334];
        if (_0x4e694c(_0x17a4f0, _0x4e4dd0.slot, _0x4e4dd0.fn, _0x4e4dd0.params, _0x4e4dd0.results)) {
          _0x2f7428.push(_0x4e4dd0.slot);
        }
      }
      _0x3f2f67 = _0x2f7428.length > 0;
      return {
        installed: _0x3f2f67,
        hookedSlots: _0x2f7428
      };
    }
    function _0x197e91() {
      const _0x1b3a6f = _0xb1aa39();
      if (!_0x1b3a6f) {
        return false;
      }
      for (const [_0x2dc1f7, _0x2bf895] of _0x4e41c3.entries()) {
        if (typeof _0x1b3a6f.set === "function") {
          _0x1b3a6f.set(_0x2dc1f7, _0x2bf895);
        } else {
          _0x1b3a6f[_0x2dc1f7] = _0x2bf895;
        }
      }
      _0x4e41c3.clear();
      _0x3f2f67 = false;
      return true;
    }
    function _0xb2ba9b(_0xa1d577) {
      _0x478a7e = _0xa1d577 === "repair" ? "repair" : "observe";
      return _0x478a7e;
    }
    function _0x59496c() {
      const _0x3fff19 = [];
      for (const _0x2f5078 of _0x3ba893.values()) {
        if (_0x2f5078.category === "gameplay" && _0x2f5078.currentlyLoaded) {
          _0x3fff19.push(_0x2f5078);
        }
      }
      return {
        mode: _0x478a7e,
        installed: _0x3f2f67,
        lastKnownGmPtr: _0x2df79f,
        lastKnownGmHex: _0x38aee3(_0x2df79f),
        cycleCount: _0x29c4aa.length,
        cycles: _0x29c4aa.slice(),
        trackedBundlesCount: _0x3ba893.size,
        activeGameplayBundleCount: _0x3fff19.length,
        activeGameplayBundles: _0x3fff19,
        releaseEventsCount: _0x239816.length,
        releaseEvents: _0x239816.slice(),
        unloadEventsCount: _0x356815.length,
        unloadEvents: _0x356815.slice(),
        onSceneUnloadedEventsTotal: _0xffe638,
        onSceneUnloadedEvents: _0x22bbe2.slice(),
        guardActions: _0x34e2ec.slice(),
        errors: _0x13409d.slice()
      };
    }
    return {
      WASM_SLOTS_851: _0x2cea90,
      STRUCT_OFFSETS_851: _0x583a0d,
      install: _0x2dd759,
      uninstall: _0x197e91,
      setMode: _0xb2ba9b,
      setGuardAEnabled: _0x54f2e7 => {
        _0x2aaece = Boolean(_0x54f2e7);
      },
      getMode: () => _0x478a7e,
      registerGameManager: _0x2b8b36,
      registerLocationKey: _0x4dd83b,
      registerBundle: _0x4e5050,
      inspectGameManager: _0x56cd5f => _0x43dbfb(_0x15b094(), _0x56cd5f),
      inspectSceneLoad: _0x5b9e61 => _0x5690a9(_0x15b094(), _0x5b9e61),
      inspectAssetBundleResource: _0x3cca06 => _0x4c98c1(_0x15b094(), _0x3cca06),
      getReport: _0x59496c
    };
  }
  return {
    WASM_SLOTS_851: _0x2cea90,
    STRUCT_OFFSETS_851: _0x583a0d,
    CORE_BUNDLE_PATTERNS_851: _0x549c5a,
    MENU_TRANSITION_BUNDLE_PATTERNS_851: _0x33b042,
    KNOWN_24_GAMEPLAY_BUNDLE_STEMS_851: _0x2c1fe4,
    toU32: _0x479856,
    toHexU32: _0x38aee3,
    canReadRange851: _0x5f2c36,
    readU32: _0x314824,
    readI32: _0x322915,
    writeU32: _0x6908f3,
    writeI32: _0x2dca6e,
    decodeIl2CppString851: _0x318d8a,
    classifyBundleKey851: _0x28a9a0,
    inspectSceneLoad851: _0x5690a9,
    inspectGameManager851: _0x43dbfb,
    inspectAssetBundleResource851: _0x4c98c1,
    resolveLocationKey851: _0x503859,
    wrapJsAsWasmTableFunction851: _0x40a41e,
    createOomQuit2ReleaseHarness851: _0x5653ac
  };
});
(function (_0x27f5f4, _0x3f5142) {
  var _0x1fe209 = _0x3f5142(_0x27f5f4);
  if (typeof module === "object" && module.exports) {
    module.exports = _0x1fe209;
  }
  if (_0x27f5f4 && typeof _0x27f5f4 === "object") {
    _0x27f5f4.createOomQuit2AutoBootstrap860 = _0x1fe209.createOomQuit2AutoBootstrap860;
    if (!_0x27f5f4.__ssOom851AutoBootstrap860) {
      try {
        var _0x2da090 = typeof _0x27f5f4.document !== "undefined";
        _0x27f5f4.__ssOom851AutoBootstrap860 = _0x1fe209.createOomQuit2AutoBootstrap860({
          root: _0x27f5f4,
          autoStart: _0x2da090
        });
      } catch (_0x58ec6b) {
        try {
          _0x27f5f4.__ssOom851AutoBootstrap860 = {
            error: String(_0x58ec6b && _0x58ec6b.message || _0x58ec6b)
          };
        } catch (_0x53819a) {}
      }
    }
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function (_0x53f8a0) {
  'use strict';

  var _0x5bded7 = "860.1";
  var _0x57829a = 61519;
  var _0x54b8ad = 52716;
  var _0x34df66 = 500;
  function _0x3be458(_0x30cf0a) {
    return typeof _0x30cf0a === "function";
  }
  function _0x5c506d(_0x2fe026) {
    try {
      if (_0x2fe026 && _0x2fe026.WebAssembly) {
        return _0x2fe026.WebAssembly;
      }
    } catch (_0x338fda) {}
    try {
      if (typeof WebAssembly !== "undefined") {
        return WebAssembly;
      }
    } catch (_0x3aa6a1) {}
    return null;
  }
  function _0x53db8e(_0x2000cc) {
    _0x2000cc = _0x2000cc || {};
    var _0x34faa7 = _0x2000cc.root || _0x53f8a0 || {};
    var _0x57925d = typeof _0x2000cc.pollIntervalMs === "number" && _0x2000cc.pollIntervalMs > 0 ? _0x2000cc.pollIntervalMs : _0x34df66;
    var _0x4f0a5c = typeof _0x2000cc.maxAttempts === "number" && _0x2000cc.maxAttempts > 0 ? _0x2000cc.maxAttempts : 0;
    var _0x59366f = {
      mode: "repair",
      enableGuardA: true,
      enableGuardB: true
    };
    var _0x42ff3f = null;
    var _0x140ffd = false;
    var _0x17a637 = 0;
    var _0x441c45 = 0;
    var _0x3bcd62 = null;
    var _0x3a3e0c = null;
    var _0x2de845 = "not-started";
    var _0x40fdb3 = null;
    var _0x510f8e = null;
    var _0x426e1c = [];
    var _0x2899ce = false;
    function _0xf0b4db() {
      try {
        var _0x11c92f = _0x34faa7.__ssOom851;
        return !!_0x11c92f && (!!_0x3be458(_0x11c92f.install) || !!_0x3be458(_0x11c92f.getReport));
      } catch (_0xfecf3f) {
        return false;
      }
    }
    function _0x18397f() {
      try {
        return _0x3be458(_0x34faa7.createOomQuit2ReleaseHarness851);
      } catch (_0x256db1) {
        return false;
      }
    }
    function _0x21fe79() {
      if (_0x3be458(_0x2000cc.getTable)) {
        try {
          var _0x5b0d35 = _0x2000cc.getTable();
          if (_0x5b0d35) {
            return _0x5b0d35;
          }
        } catch (_0x524cb0) {}
      }
      var _0x3da07a = [];
      try {
        if (_0x34faa7.Module) {
          _0x3da07a.push(_0x34faa7.Module);
        }
      } catch (_0x1befb1) {}
      try {
        if (_0x34faa7.unityInstance && _0x34faa7.unityInstance.Module) {
          _0x3da07a.push(_0x34faa7.unityInstance.Module);
        }
      } catch (_0x201673) {}
      var _0x43d584 = _0x5c506d(_0x34faa7);
      for (var _0x5370c3 = 0; _0x5370c3 < _0x3da07a.length; _0x5370c3++) {
        var _0x44ae46 = _0x3da07a[_0x5370c3];
        if (!_0x44ae46 || typeof _0x44ae46 !== "object" && typeof _0x44ae46 !== "function") {
          continue;
        }
        try {
          if (_0x44ae46.asm && _0x44ae46.asm.kl) {
            return _0x44ae46.asm.kl;
          }
        } catch (_0x5b3ebf) {}
        try {
          if (_0x44ae46.wasmTable) {
            return _0x44ae46.wasmTable;
          }
        } catch (_0x586b69) {}
        if (_0x43d584 && _0x43d584.Table) {
          try {
            for (var _0x4d2364 in _0x44ae46) {
              try {
                if (_0x44ae46[_0x4d2364] instanceof _0x43d584.Table) {
                  return _0x44ae46[_0x4d2364];
                }
              } catch (_0x58e1dd) {}
            }
          } catch (_0x5d8c58) {}
        }
      }
      if (_0x510f8e) {
        return _0x510f8e;
      }
      return null;
    }
    function _0x14df6d(_0xe2824f, _0x2d20d7) {
      try {
        var _0x4a4851 = _0xe2824f && _0x3be458(_0xe2824f.get) ? _0xe2824f.get(_0x2d20d7) : _0xe2824f ? _0xe2824f[_0x2d20d7] : null;
        if (_0x3be458(_0x4a4851)) {
          return _0x4a4851;
        } else {
          return null;
        }
      } catch (_0x1e365f) {
        return null;
      }
    }
    function _0x563d20(_0x1519d5) {
      if (!_0x1519d5) {
        return false;
      }
      return !!_0x14df6d(_0x1519d5, _0x57829a) && !!_0x14df6d(_0x1519d5, _0x54b8ad);
    }
    function _0x12ab28(_0xf646f8) {
      try {
        var _0x57bac9 = _0x5c506d(_0x34faa7);
        if (!_0x57bac9 || !_0x57bac9.Table) {
          return;
        }
        var _0x1538df = _0xf646f8 && (_0xf646f8.instance || _0xf646f8);
        if (!_0x1538df || !_0x1538df.exports) {
          return;
        }
        var _0x3f8ebc = _0x1538df.exports;
        for (var _0x41bf3b in _0x3f8ebc) {
          try {
            if (_0x3f8ebc[_0x41bf3b] instanceof _0x57bac9.Table) {
              _0x510f8e = _0x3f8ebc[_0x41bf3b];
              break;
            }
          } catch (_0x45b7ae) {}
        }
      } catch (_0x4a8f59) {}
    }
    function _0x2131c5() {
      if (_0x2899ce) {
        return;
      }
      _0x2899ce = true;
      var _0x525dd2 = null;
      try {
        _0x525dd2 = _0x34faa7.WebAssembly || null;
      } catch (_0x1811e1) {
        _0x525dd2 = null;
      }
      if (!_0x525dd2) {
        try {
          _0x525dd2 = typeof WebAssembly !== "undefined" ? WebAssembly : null;
        } catch (_0x1ac61b) {
          _0x525dd2 = null;
        }
      }
      if (!_0x525dd2) {
        return;
      }
      var _0x3c8cc1 = ["instantiate", "instantiateStreaming"];
      for (var _0x14afa1 = 0; _0x14afa1 < _0x3c8cc1.length; _0x14afa1++) {
        (function (_0x4af5cc) {
          var _0x39d09d = null;
          try {
            _0x39d09d = _0x525dd2[_0x4af5cc];
          } catch (_0x48a26b) {
            _0x39d09d = null;
          }
          if (!_0x3be458(_0x39d09d) || _0x39d09d.__ssOom860Wrapped) {
            return;
          }
          function _0x28b9ad() {
            var _0x558b9d = null;
            try {
              _0x558b9d = _0x39d09d.apply(this, arguments);
            } catch (_0x194910) {
              throw _0x194910;
            }
            if (_0x558b9d && typeof _0x558b9d.then === "function") {
              _0x558b9d.then(function (_0x27acb9) {
                _0x12ab28(_0x27acb9);
              }, function () {});
            } else if (_0x558b9d && typeof _0x558b9d === "object") {
              _0x12ab28(_0x558b9d);
            }
            return _0x558b9d;
          }
          _0x28b9ad.__ssOom860Wrapped = true;
          _0x28b9ad.__ssOom860Original = _0x39d09d;
          _0x426e1c.push({
            obj: _0x525dd2,
            key: _0x4af5cc,
            original: _0x39d09d
          });
          try {
            _0x525dd2[_0x4af5cc] = _0x28b9ad;
          } catch (_0x533d6d) {}
        })(_0x3c8cc1[_0x14afa1]);
      }
    }
    function _0x187e74() {
      for (var _0x5b54bc = 0; _0x5b54bc < _0x426e1c.length; _0x5b54bc++) {
        var _0x1eee70 = _0x426e1c[_0x5b54bc];
        try {
          if (_0x1eee70.obj[_0x1eee70.key] && _0x1eee70.obj[_0x1eee70.key].__ssOom860Wrapped) {
            _0x1eee70.obj[_0x1eee70.key] = _0x1eee70.original;
          }
        } catch (_0x2a5629) {}
      }
      _0x426e1c = [];
      _0x2899ce = false;
    }
    function _0x3014a3() {
      _0x17a637 += 1;
      _0x40fdb3 = Date.now();
      if (_0xf0b4db()) {
        if (!_0x3bcd62) {
          _0x3bcd62 = "external";
        }
        _0x2de845 = "already-installed";
        return {
          installed: false,
          reason: "already-installed",
          installedBy: _0x3bcd62,
          attempts: _0x17a637
        };
      }
      if (!_0x18397f()) {
        _0x2de845 = "no-factory";
        return {
          installed: false,
          reason: "no-factory",
          attempts: _0x17a637
        };
      }
      var _0x187f79 = _0x21fe79();
      if (!_0x563d20(_0x187f79)) {
        _0x2de845 = _0x187f79 ? "slots-not-ready" : "no-table";
        return {
          installed: false,
          reason: _0x2de845,
          attempts: _0x17a637
        };
      }
      var _0x52f248 = null;
      try {
        var _0x26428f = Object.assign({}, _0x59366f, {
          enableGuardA: _0x59366f.enableGuardA !== false && !_0x34faa7.__ssOomHarness954 && !_0x34faa7.__ssOomHarness948 && !_0x34faa7.__ssOomHarness886
        });
        _0x52f248 = _0x34faa7.createOomQuit2ReleaseHarness851(_0x26428f);
      } catch (_0x18f37f) {
        _0x2de845 = "factory-threw";
        return {
          installed: false,
          reason: "factory-threw",
          detail: String(_0x18f37f && _0x18f37f.message || _0x18f37f),
          attempts: _0x17a637
        };
      }
      if (!_0x52f248 || !_0x3be458(_0x52f248.install)) {
        _0x2de845 = "bad-instance";
        return {
          installed: false,
          reason: "bad-instance",
          attempts: _0x17a637
        };
      }
      _0x34faa7.__ssOom851 = _0x52f248;
      var _0x27f3d6 = null;
      try {
        _0x27f3d6 = _0x52f248.install();
      } catch (_0xf22705) {
        _0x2de845 = "install-threw";
        return {
          installed: false,
          reason: "install-threw",
          detail: String(_0xf22705 && _0xf22705.message || _0xf22705),
          attempts: _0x17a637
        };
      }
      _0x441c45 += 1;
      _0x3bcd62 = "auto";
      _0x3a3e0c = _0x27f3d6 || null;
      _0x2de845 = "installed";
      _0x3e0866();
      return {
        installed: true,
        reason: "installed",
        installedBy: "auto",
        installResult: _0x27f3d6,
        attempts: _0x17a637
      };
    }
    function _0xdb0fcd() {
      var _0x35220e = null;
      try {
        _0x35220e = _0x3014a3();
      } catch (_0x2cdb72) {
        _0x2de845 = "tick-threw";
        return;
      }
      if (_0x35220e && _0x35220e.installed) {
        return;
      }
      if (_0x4f0a5c > 0 && _0x17a637 >= _0x4f0a5c) {
        _0x3e0866();
      }
    }
    function _0x4487aa(_0x262eb9) {
      if (_0x140ffd) {
        return _0x1694a8();
      }
      _0x140ffd = true;
      _0x2de845 = "started";
      try {
        _0x2131c5();
      } catch (_0x5307c1) {}
      if (_0x262eb9 && typeof _0x262eb9.pollIntervalMs === "number" && _0x262eb9.pollIntervalMs > 0) {
        _0x57925d = _0x262eb9.pollIntervalMs;
      }
      try {
        var _0x1bf179 = _0x3014a3();
        if (_0x1bf179 && _0x1bf179.installed) {
          return _0x1694a8();
        }
      } catch (_0x4dddfd) {}
      try {
        if (typeof setInterval === "function") {
          _0x42ff3f = setInterval(_0xdb0fcd, _0x57925d);
        }
      } catch (_0x1f9de3) {
        _0x42ff3f = null;
      }
      return _0x1694a8();
    }
    function _0x3e0866() {
      try {
        if (_0x42ff3f !== null && typeof clearInterval === "function") {
          clearInterval(_0x42ff3f);
        }
      } catch (_0x5a484e) {}
      _0x42ff3f = null;
      _0x140ffd = false;
      try {
        _0x187e74();
      } catch (_0x72eba0) {}
      if (_0x2de845 === "started") {
        _0x2de845 = "stopped";
      }
      return _0x1694a8();
    }
    function _0x1694a8() {
      var _0x273c89 = null;
      var _0x109bef = false;
      var _0x58aaed = false;
      try {
        _0x273c89 = _0x21fe79();
        _0x109bef = !!_0x273c89;
        _0x58aaed = _0x563d20(_0x273c89);
      } catch (_0x5a071a) {}
      return {
        version: _0x5bded7,
        started: _0x140ffd,
        attempts: _0x17a637,
        successfulInstalls: _0x441c45,
        installed: _0xf0b4db(),
        installedBy: _0x3bcd62,
        factoryPresent: _0x18397f(),
        tableFound: _0x109bef,
        slotsReady: _0x58aaed,
        quitToMenuSlot: _0x57829a,
        gmUnloadSceneSlot: _0x54b8ad,
        lastReason: _0x2de845,
        lastCheckAt: _0x40fdb3,
        createOptions: {
          mode: _0x59366f.mode,
          enableGuardA: _0x59366f.enableGuardA,
          enableGuardB: _0x59366f.enableGuardB
        }
      };
    }
    var _0x58d09d = {
      start: _0x4487aa,
      stop: _0x3e0866,
      tryInstallOnce: _0x3014a3,
      getStatus: _0x1694a8
    };
    if (_0x2000cc.autoStart) {
      try {
        _0x4487aa();
      } catch (_0x2ecfd5) {}
    }
    return _0x58d09d;
  }
  return {
    VERSION_860: _0x5bded7,
    QUIT_TO_MENU_MOVE_NEXT_860: _0x57829a,
    GM_UNLOAD_SCENE_860: _0x54b8ad,
    DEFAULT_POLL_MS_860: _0x34df66,
    createOomQuit2AutoBootstrap860: _0x53db8e
  };
});
(function (_0x56e0b8) {
  'use strict';

  if (!_0x56e0b8 || _0x56e0b8.__ssOom919Loaded) {
    return;
  }
  _0x56e0b8.__ssOom919Loaded = true;
  _0x56e0b8.__ssOom948Loaded = true;
  _0x56e0b8.__ssOom954Loaded = true;
  var _0x9ddb44 = "954-2gb-grow-and-gc-safe-v7";
  var _0x3fda0a = {
    "61519": {
      fi: 71412,
      params: ["i32", "i32"],
      results: ["i32"]
    },
    "53156": {
      fi: 172483,
      params: ["i32", "i32"],
      results: ["i32"]
    },
    "52916": {
      fi: 163619,
      params: ["i32", "i32", "i32", "i32", "i32", "i32"],
      results: ["i32"]
    },
    "52931": {
      fi: 163673,
      params: ["i32", "i32"],
      results: []
    },
    "52716": {
      fi: 33393,
      params: ["i32", "i32", "i32", "i32"],
      results: []
    },
    "30934": {
      fi: 25954,
      params: ["i32", "i32", "i32", "i32"],
      results: []
    },
    "138294": {
      fi: 68830,
      params: ["i32", "i32", "i32"],
      results: []
    },
    "162441": {
      fi: 9389,
      params: ["i32", "i32", "i32"],
      results: ["i32"]
    },
    "162445": {
      fi: 16492,
      params: ["i32", "i32", "i32"],
      results: []
    },
    "162895": {
      fi: 3493,
      params: ["i32", "i32"],
      results: []
    },
    "138328": {
      fi: 68816,
      params: ["i32", "i32", "i32"],
      results: []
    },
    "162698": {
      fi: 161173,
      params: ["i32", "i32", "i32"],
      results: []
    },
    "162700": {
      fi: 161171,
      params: ["i32", "i32", "i32", "i32"],
      results: []
    },
    "162706": {
      fi: 161168,
      params: ["i32", "i32", "i32"],
      results: []
    },
    "162683": {
      fi: 57576,
      params: ["i32", "i32", "i32"],
      results: []
    },
    "162684": {
      fi: 32290,
      params: ["i32", "i32", "i32"],
      results: []
    },
    "162685": {
      fi: 57575,
      params: ["i32", "i32", "i32"],
      results: ["i32"]
    },
    "162831": {
      fi: 671,
      params: ["i32", "i32"],
      results: ["i32"]
    },
    "138586": {
      fi: 671,
      params: ["i32", "i32"],
      results: ["i32"]
    },
    "30929": {
      fi: 92345,
      params: ["i32", "i32", "i32"],
      results: []
    },
    "30920": {
      fi: 41736,
      params: ["i32"],
      results: ["i32"]
    },
    "59350": {
      fi: 171010,
      params: ["i32", "i32"],
      results: []
    },
    "52884": {
      fi: 4966,
      params: ["i32", "i32", "i32", "i32", "i32", "i32"],
      results: []
    },
    "62467": {
      fi: 25955,
      params: ["i32", "i32", "i32"],
      results: []
    },
    "30931": {
      fi: 92434,
      params: ["i32", "i32", "i32"],
      results: []
    },
    "52891": {
      fi: 163594,
      params: ["i32", "i32", "i32", "i32"],
      results: []
    },
    "38927": {
      fi: 33387,
      params: ["i32", "i32", "i32", "i32"],
      results: []
    },
    "138209": {
      fi: 18123,
      params: ["i32"],
      results: ["i32"]
    },
    "62658": {
      fi: 92331,
      params: ["i32", "i32"],
      results: ["i32"]
    },
    "62671": {
      fi: 92320,
      params: ["i32", "i32"],
      results: ["i32"]
    },
    "53071": {
      fi: 172519,
      params: ["i32", "i32"],
      results: ["i32"]
    },
    "52971": {
      fi: 172573,
      params: ["i32", "i32"],
      results: []
    },
    "62622": {
      fi: 92344,
      params: ["i32", "i32"],
      results: []
    },
    "33851": {
      fi: 1104,
      params: ["i32", "i32", "i32", "i32"],
      results: []
    },
    "52726": {
      fi: 58234,
      params: ["i32", "i32"],
      results: []
    },
    "111457": {
      fi: 188236,
      params: ["i32"],
      results: ["i32"]
    },
    "120931": {
      fi: 56827,
      params: ["i32"],
      results: []
    },
    "62466": {
      fi: 92435,
      params: ["i32", "i32"],
      results: []
    },
    "62482": {
      fi: 92425,
      params: ["i32", "i32"],
      results: ["i32"]
    },
    "56207": {
      fi: 171796,
      params: ["i32", "i32", "i32"],
      results: []
    },
    "56208": {
      fi: 171800,
      params: ["i32", "i32", "i32"],
      results: []
    },
    "56195": {
      fi: 33332,
      params: ["i32", "i32"],
      results: ["i32"]
    },
    "66302": {
      fi: 169922,
      params: ["i32", "i32"],
      results: []
    },
    "112389": {
      fi: 180789,
      params: ["i32", "i32"],
      results: []
    },
    "112394": {
      fi: 180784,
      params: ["i32", "i32"],
      results: []
    },
    "112334": {
      fi: 180815,
      params: ["i32", "i32"],
      results: []
    },
    "112338": {
      fi: 180813,
      params: ["i32", "i32"],
      results: []
    },
    "112368": {
      fi: 180801,
      params: ["i32", "i32"],
      results: []
    },
    "112375": {
      fi: 180795,
      params: ["i32", "i32"],
      results: []
    },
    "112667": {
      fi: 181116,
      params: ["i32", "i32"],
      results: []
    },
    "112670": {
      fi: 181114,
      params: ["i32", "i32"],
      results: []
    },
    "57380": {
      fi: 187494,
      params: ["i32", "i32"],
      results: []
    },
    "62714": {
      fi: 92296,
      params: ["i32", "i32"],
      results: ["i32"]
    },
    "52976": {
      fi: 172567,
      params: ["i32", "i32"],
      results: []
    },
    "52974": {
      fi: 172569,
      params: ["i32", "i32"],
      results: []
    }
  };
  var _0x231896 = 61519;
  var _0x2c3d70 = 53156;
  var _0x501133 = 52916;
  var _0x4bb518 = 52891;
  var _0x31565f = 38927;
  var _0x5b6ecd = 52931;
  var _0x4e29fe = 52716;
  var _0x2bab4c = 30934;
  var _0x449e08 = 138294;
  var _0x279878 = 162441;
  var _0x31695e = 162445;
  var _0x2d1cd = 162895;
  var _0x5e5319 = 138328;
  var _0x17decc = 162698;
  var _0x2f8078 = 162700;
  var _0x44a673 = 162706;
  var _0x2d7b0e = 162683;
  var _0x543ef2 = 162684;
  var _0x44bc0a = 162685;
  var _0x9df9f7 = 162831;
  var _0x15e9b7 = 138586;
  var _0x3a7aa3 = 30929;
  var _0x499567 = 30920;
  var _0x4c92da = 59350;
  var _0x83b34b = 52884;
  var _0x4fec74 = 62467;
  var _0x50cff3 = 30931;
  var _0x20baf0 = 138209;
  var _0x3a35ff = 62658;
  var _0x2e7a39 = 62671;
  var _0x14f49b = 53071;
  var _0x49faac = 52971;
  var _0x5c5746 = 284;
  var _0x154d5a = 384;
  var _0x5ac184 = 12;
  var _0x5df9b8 = 64;
  var _0x343e43 = 80;
  var _0x393f5d = 72;
  var _0x2bd684 = 76;
  var _0x189591 = 51;
  var _0x253be7 = 52;
  var _0x4e317b = 56;
  var _0x4458d2 = 6;
  var _0x28cfa3 = 7;
  var _0xe2d954 = _0x56e0b8.__ssOomConfig954 = _0x56e0b8.__ssOomConfig948 = _0x56e0b8.__ssOomConfig886 = _0x56e0b8.__ssOomConfig876 = Object.assign({
    enableGuardA: true,
    enableGuardB: true,
    enableGuardC_ClearMemory: true,
    enableGuardC_ClampCameraNoise: true,
    enableGuardC_AdditiveInFlightUnload: true,
    enableGuardD_PreSaveRelease: true,
    cameraNoisePlaceholderSize: 4
  }, _0x56e0b8.__ssOomConfig954 || _0x56e0b8.__ssOomConfig948 || _0x56e0b8.__ssOomConfig886 || _0x56e0b8.__ssOomConfig876 || {});
  var _0x710a3e = {
    version: _0x9ddb44,
    installed: false,
    installing: false,
    rollbackFailed: false,
    installTimestamp: 0,
    gmPtr: 0,
    rmPtr: 0,
    activeSceneLoadPtr: 0,
    pendingOutgoingSceneLoad: 0,
    currentTransitionActivated: true,
    preFetchReleasesDeferred: 0,
    destroyedAdditivePruned: 0,
    knownAdditiveScenes: Object.create(null),
    pendingAdditiveCleanup: [],
    orphanScenesUnloaded: [],
    salcOnDisableCalls: 0,
    salcLoadRoutineCalls: 0,
    salcLateOrphanSweeps: 0,
    gamepadPlatformScopeHits: 0,
    optionalHooksInstalled: [],
    unloadSceneCalls: 0,
    onSceneUnloadedCalls: 0,
    beginRoutineMoveNextCalls: 0,
    beginSceneTransitionMoveNextCalls: 0,
    activationCompleteCalls: 0,
    returnToMainMenuCalls: 0,
    setLoadedGameDataCalls: 0,
    timePassesCheckCalls: 0,
    recordEndTimeCalls: 0,
    isClearMemoryCalls: 0,
    cameraNoiseClampedCount: 0,
    saveGameCalls: 0,
    additiveUnloadCalls: 0,
    additiveInFlightUnloadedCount: 0,
    getRmCalls: 0,
    trackedReleaseCalls: 0,
    abiReleases: 0,
    c64Releases: 0,
    releasedCount: 0,
    releaseFailedCount: 0,
    quitReleaseCount: 0,
    transitionReleaseCount: 0,
    preSaveReleaseCount: 0,
    gateSaveBridges: {
      count: 0,
      lastBridgedScene: "",
      lastBridgedGate: "",
      lastBridgedAt: "",
      lastLayout: ""
    },
    gateSaveReads: [],
    skippedNullCount: 0,
    skippedSameHandleCount: 0,
    typeErrors: 0,
    errors: [],
    releaseLog: [],
    originals: {},
    wrappedSlots: {},
    hookedSlots: [],
    synthSkipped: [33851, 52726, 111457, 120931],
    oqm851Installed: false,
    oqm851InstallResult: null,
    loaderStats: {
      wasmBinaryCleared: false,
      gzipWorkersTerminated: 0,
      uwrPayloadsCleared: 0
    }
  };
  function _0x4ec63f(_0x2b15e3) {
    if (_0x710a3e.errors.length >= 200) {
      _0x710a3e.errors.splice(0, _0x710a3e.errors.length - 199);
    }
    _0x710a3e.errors.push(String(_0x2b15e3));
  }
  function _0x370725() {
    try {
      if (_0x56e0b8.OomQuit2ReleaseHarness851 && typeof _0x56e0b8.OomQuit2ReleaseHarness851.wrapJsAsWasmTableFunction851 === "function") {
        return _0x56e0b8.OomQuit2ReleaseHarness851.wrapJsAsWasmTableFunction851;
      }
    } catch (_0x1519dc) {}
    return _0x194540;
  }
  var _0x18b5cf = {
    i32: 127,
    i64: 126,
    f32: 125,
    f64: 124
  };
  function _0x9f9f63(_0x2207eb) {
    var _0x589add = [];
    _0x2207eb >>>= 0;
    do {
      var _0x56afdf = _0x2207eb & 127;
      _0x2207eb >>>= 7;
      if (_0x2207eb !== 0) {
        _0x56afdf |= 128;
      }
      _0x589add.push(_0x56afdf);
    } while (_0x2207eb !== 0);
    return _0x589add;
  }
  function _0x194540(_0x3b2e06, _0x25a7c2, _0x8efdb1) {
    _0x25a7c2 = _0x25a7c2 || [];
    _0x8efdb1 = _0x8efdb1 || [];
    if (typeof WebAssembly === "object" && typeof WebAssembly.Function === "function") {
      try {
        return new WebAssembly.Function({
          parameters: _0x25a7c2,
          results: _0x8efdb1
        }, _0x3b2e06);
      } catch (_0x5522be) {}
    }
    if (typeof WebAssembly !== "object" || typeof WebAssembly.Module !== "function") {
      return _0x3b2e06;
    }
    var _0x540ae4 = _0x25a7c2.map(function (_0x3c5998) {
      return _0x18b5cf[_0x3c5998] || 127;
    });
    var _0x47f380 = _0x8efdb1.map(function (_0x3a051d) {
      return _0x18b5cf[_0x3a051d] || 127;
    });
    var _0x921a44 = [1, 96].concat(_0x9f9f63(_0x540ae4.length), _0x540ae4, _0x9f9f63(_0x47f380.length), _0x47f380);
    var _0x21dadf = [1, 1, 101, 1, 102, 0, 0];
    var _0x33e295 = [1, 0];
    var _0x413783 = [1, 1, 119, 0, 1];
    var _0x1e9ad1 = [0];
    for (var _0x216700 = 0; _0x216700 < _0x540ae4.length; _0x216700++) {
      _0x1e9ad1 = _0x1e9ad1.concat([32], _0x9f9f63(_0x216700));
    }
    _0x1e9ad1.push(16, 0, 11);
    var _0x3aa3bb = [1].concat(_0x9f9f63(_0x1e9ad1.length), _0x1e9ad1);
    function _0x397916(_0x283bd8, _0x3a771c) {
      return [_0x283bd8].concat(_0x9f9f63(_0x3a771c.length), _0x3a771c);
    }
    var _0x3774e1 = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0].concat(_0x397916(1, _0x921a44), _0x397916(2, _0x21dadf), _0x397916(3, _0x33e295), _0x397916(7, _0x413783), _0x397916(10, _0x3aa3bb)));
    return new WebAssembly.Instance(new WebAssembly.Module(_0x3774e1), {
      e: {
        f: _0x3b2e06
      }
    }).exports.w;
  }
  function _0x5227cd(_0x574e9e) {
    var _0x4d8ae2 = _0x3fda0a[String(_0x574e9e)];
    if (_0x4d8ae2) {
      return {
        params: _0x4d8ae2.params.slice(),
        results: _0x4d8ae2.results.slice()
      };
    } else {
      return null;
    }
  }
  function _0x400432(_0x1540d8) {
    if (!_0x1540d8) {
      return null;
    }
    if (_0x1540d8.wasmTable && typeof _0x1540d8.wasmTable.get === "function") {
      return _0x1540d8.wasmTable;
    }
    if (_0x1540d8.asm && _0x1540d8.asm.kl && typeof _0x1540d8.asm.kl.get === "function") {
      return _0x1540d8.asm.kl;
    }
    return null;
  }
  function _0x23019d(_0x2cce17, _0x3a8994) {
    return typeof WebAssembly !== "undefined" && !!WebAssembly.Table && !!(_0x3a8994 instanceof WebAssembly.Table) || !!_0x2cce17 && !!_0x2cce17.asm && typeof _0x2cce17.asm.dl === "function" && typeof _0x2cce17.asm.fl === "function" && typeof _0x2cce17.asm.el === "function";
  }
  var _0x17d9a9 = null;
  var _0x3c3cd2 = null;
  function _0x5bf535(_0x42bcf3) {
    if (!_0x42bcf3) {
      return null;
    }
    var _0x37c903 = [_0x42bcf3.asm && _0x42bcf3.asm.Kk, _0x42bcf3.asm && _0x42bcf3.asm.il, _0x42bcf3.wasmMemory, _0x42bcf3.HEAPU8, _0x42bcf3.HEAPU32, _0x42bcf3.HEAP32];
    for (var _0x2a0701 = 0; _0x2a0701 < _0x37c903.length; _0x2a0701++) {
      var _0x3f0b2a = _0x37c903[_0x2a0701];
      if (_0x3f0b2a && _0x3f0b2a.buffer && !_0x3f0b2a.buffer.detached && _0x3f0b2a.buffer.byteLength > 0) {
        return _0x3f0b2a.buffer;
      }
    }
    return null;
  }
  function _0x5dadd4(_0x5ae350) {
    if (_0x17d9a9 !== _0x5ae350) {
      _0x17d9a9 = _0x5ae350;
      _0x3c3cd2 = new Uint32Array(_0x5ae350);
    }
    return _0x3c3cd2;
  }
  function _0x34fd06(_0x4ff1f8, _0x3307bf, _0x39338a) {
    if (!_0x4ff1f8 || _0x4ff1f8.detached) {
      return false;
    }
    var _0x358f58 = _0x3307bf >>> 0;
    var _0x2dee0e = _0x39338a == null ? 88 : _0x39338a;
    return _0x358f58 >= 1024 && (_0x358f58 & 3) === 0 && Number.isFinite(_0x2dee0e) && _0x2dee0e >= 0 && _0x358f58 + _0x2dee0e <= _0x4ff1f8.byteLength;
  }
  function _0x56d871(_0x5d4b8b, _0x46fc12) {
    return _0x5dadd4(_0x5d4b8b)[_0x46fc12 >>> 0 >>> 2] >>> 0;
  }
  function _0x5ccbb0(_0x5bc75e, _0x59af5c, _0x30aff2) {
    _0x5dadd4(_0x5bc75e)[_0x59af5c >>> 0 >>> 2] = _0x30aff2 >>> 0;
  }
  function _0xf72c2f(_0x4c9d5d, _0x1b9b90) {
    return _0x56d871(_0x4c9d5d, _0x1b9b90) !== 0 || _0x56d871(_0x4c9d5d, _0x1b9b90 + 4) !== 0 || _0x56d871(_0x4c9d5d, _0x1b9b90 + 8) !== 0;
  }
  function _0x204e56(_0x4b4d36, _0x165c94, _0x10eb8c, _0x14778a, _0xb76612) {
    return _0x56d871(_0x4b4d36, _0x165c94) === _0x10eb8c && _0x56d871(_0x4b4d36, _0x165c94 + 4) === _0x14778a && _0x56d871(_0x4b4d36, _0x165c94 + 8) === _0xb76612;
  }
  function _0x2ef5e6(_0x5e0c14, _0x3d7175) {
    return _0x34fd06(_0x5e0c14, _0x3d7175, 24) && _0xf72c2f(_0x5e0c14, (_0x3d7175 >>> 0) + _0x5ac184);
  }
  function _0x1b60b7(_0xaf6f1e, _0x1c67da, _0x589624, _0x5d6c8b) {
    if (_0x23019d(_0x589624, _0x5d6c8b)) {
      return false;
    }
    return _0x34fd06(_0xaf6f1e, _0x1c67da, _0x343e43 + 16) && _0xf72c2f(_0xaf6f1e, (_0x1c67da >>> 0) + _0x5df9b8);
  }
  function _0x23f0ae(_0x1bef40, _0xab932c, _0x531db8) {
    var _0x942e01 = _0x5bf535(_0x1bef40);
    var _0x2abc50 = _0x531db8 >>> 0;
    if (!_0x34fd06(_0x942e01, _0x2abc50, 24) || _0x2ef5e6(_0x942e01, _0x2abc50)) {
      return false;
    }
    if (_0x23019d(_0x1bef40, _0xab932c)) {
      return true;
    }
    if (!_0x34fd06(_0x942e01, _0x2abc50, _0x343e43 + 16)) {
      return false;
    }
    return !_0x1b60b7(_0x942e01, _0x2abc50, _0x1bef40, _0xab932c);
  }
  function _0x2562ad(_0x1858bf, _0x3cfaaa, _0x53264f, _0x5009ab) {
    if (_0x34fd06(_0x53264f, _0x5009ab, _0x154d5a + 4)) {
      return _0x56d871(_0x53264f, (_0x5009ab >>> 0) + _0x154d5a);
    }
    return 0;
  }
  function _0x4aedf1(_0x5192fe, _0x46cc06) {
    if (_0x34fd06(_0x5192fe, _0x46cc06, _0x5c5746 + 4)) {
      return _0x56d871(_0x5192fe, (_0x46cc06 >>> 0) + _0x5c5746);
    } else {
      return 0;
    }
  }
  function _0x1f73c1(_0x4cd83c, _0x45d8cc, _0xda99e8, _0x531133, _0xcac464, _0x54e48b) {
    if (!_0x4cd83c || _0x45d8cc < 0) {
      return false;
    }
    try {
      if (typeof _0x4cd83c.length === "number" && _0x45d8cc >= _0x4cd83c.length) {
        return false;
      }
      var _0x5731ac = _0x4cd83c.get(_0x45d8cc);
      if (typeof _0x5731ac !== "function") {
        return false;
      }
      var _0x35ddee = _0x531133 && _0xcac464 ? {
        params: _0x531133,
        results: _0xcac464
      } : _0x5227cd(_0x45d8cc);
      if (!_0x35ddee) {
        return false;
      }
      var _0x599f5f = _0xda99e8(_0x5731ac);
      var _0x51b29d = _0x599f5f;
      if (typeof WebAssembly !== "undefined") {
        _0x51b29d = _0x370725()(_0x599f5f, _0x35ddee.params, _0x35ddee.results);
      }
      try {
        _0x51b29d.__ssWrapped886 = true;
        _0x51b29d.__ssWrapped876 = true;
        _0x51b29d.__ssOrig886 = _0x5731ac;
        _0x51b29d.__ssOrig876 = _0x5731ac;
        _0x599f5f.__ssWrapped886 = true;
        _0x599f5f.__ssWrapped876 = true;
        _0x599f5f.__ssOrig886 = _0x5731ac;
      } catch (_0x68d5df) {}
      _0x54e48b.push({
        slot: _0x45d8cc,
        before: _0x5731ac,
        after: _0x51b29d
      });
      return true;
    } catch (_0x31e0fc) {
      if (_0x31e0fc && _0x31e0fc.name === "TypeError") {
        _0x710a3e.typeErrors++;
      }
      _0x4ec63f("wrapSlot886(" + _0x45d8cc + "): " + (_0x31e0fc && _0x31e0fc.message ? _0x31e0fc.message : String(_0x31e0fc)));
      return false;
    }
  }
  var _0x4e68a3 = null;
  var _0x565635 = null;
  function _0x404014(_0x5c1640) {
    var _0x54c3f4 = _0x5bf535(_0x5c1640);
    if (!(_0x54c3f4 instanceof ArrayBuffer)) {
      return null;
    }
    if (_0x4e68a3 !== _0x54c3f4) {
      _0x4e68a3 = _0x54c3f4;
      try {
        _0x565635 = new DataView(_0x54c3f4);
      } catch (_0x28d9de) {
        return null;
      }
    }
    return _0x565635;
  }
  function _0x5d38f0(_0x2ebede) {
    if (_0x710a3e.rmPtr !== 0) {
      return _0x710a3e.rmPtr;
    }
    try {
      var _0x49277b = _0x2ebede.get(_0x20baf0);
      if (typeof _0x49277b === "function") {
        var _0xcf8ea4 = _0x49277b(0) >>> 0;
        if (_0xcf8ea4 !== 0) {
          _0x710a3e.rmPtr = _0xcf8ea4;
        }
      }
    } catch (_0x4c5212) {}
    return _0x710a3e.rmPtr;
  }
  var _0x2962fb = false;
  var _0x3fd0fa = new Map();
  function _0x4a5aee(_0x59209d) {
    _0x3fd0fa.set(_0x59209d, true);
    while (_0x3fd0fa.size > 512) {
      _0x3fd0fa.delete(_0x3fd0fa.keys().next().value);
    }
  }
  function _0x29fc68(_0xb3c664, _0x56a7a4, _0x2739b7, _0x497e66, _0x23cc2c) {
    _0x2739b7 >>>= 0;
    var _0x585d92 = _0x5bf535(_0xb3c664);
    if (!_0x34fd06(_0x585d92, _0x2739b7, _0x497e66 + 12)) {
      _0x710a3e.skippedNullCount++;
      return false;
    }
    if (_0x497e66 === _0x5df9b8 && _0x23019d(_0xb3c664, _0x56a7a4)) {
      return false;
    }
    var _0x372e28 = _0x2739b7 + _0x497e66;
    var _0x525054 = _0x56d871(_0x585d92, _0x372e28);
    var _0x11b807 = _0x56d871(_0x585d92, _0x372e28 + 4);
    var _0x301b03 = _0x56d871(_0x585d92, _0x372e28 + 8);
    if (_0x525054 === 0 && _0x11b807 === 0 && _0x301b03 === 0) {
      _0x710a3e.skippedNullCount++;
      return false;
    }
    var _0x2fc2f9 = _0x525054 + ":" + _0x11b807 + ":" + _0x301b03;
    if (_0x2962fb) {
      _0x710a3e.skippedSameHandleCount++;
      return false;
    }
    var _0x58dab2 = _0x497e66 === _0x5ac184 && _0x23019d(_0xb3c664, _0x56a7a4) && _0xb3c664 && _0xb3c664.asm && typeof _0xb3c664.asm.Kk === "object";
    if (_0x3fd0fa.has(_0x2fc2f9)) {
      _0x710a3e.skippedSameHandleCount++;
      if (_0x58dab2 && _0x204e56(_0x585d92, _0x372e28, _0x525054, _0x11b807, _0x301b03)) {
        _0x5ccbb0(_0x585d92, _0x372e28, 0);
        _0x5ccbb0(_0x585d92, _0x372e28 + 4, 0);
        _0x5ccbb0(_0x585d92, _0x372e28 + 8, 0);
        return true;
      }
      return false;
    }
    if (_0x58dab2 && _0x34fd06(_0x585d92, _0x525054, 40)) {
      var _0x3628f5 = _0x56d871(_0x585d92, _0x525054 + 20) | 0;
      var _0xae1d27 = _0x56d871(_0x585d92, _0x525054 + 36) | 0;
      if (_0x3628f5 <= 0 || _0xae1d27 !== (_0x11b807 | 0)) {
        _0x4a5aee(_0x2fc2f9);
        if (_0x204e56(_0x585d92, _0x372e28, _0x525054, _0x11b807, _0x301b03)) {
          _0x5ccbb0(_0x585d92, _0x372e28, 0);
          _0x5ccbb0(_0x585d92, _0x372e28 + 4, 0);
          _0x5ccbb0(_0x585d92, _0x372e28 + 8, 0);
        }
        _0x710a3e.skippedSameHandleCount++;
        return true;
      }
    }
    _0x2962fb = true;
    try {
      var _0x2beaa8 = !!_0xb3c664 && !!_0xb3c664.asm && typeof _0xb3c664.asm.fl === "function";
      var _0x49f0cc = !!_0xb3c664 && !!_0xb3c664.asm && typeof _0xb3c664.asm.dl === "function" && typeof _0xb3c664.asm.fl === "function" && typeof _0xb3c664.asm.el === "function";
      var _0x20ee6e = 0;
      var _0x36a6b6 = 0;
      var _0x82cf7d = false;
      var _0x1e0765 = false;
      var _0x3c73c9 = 0;
      var _0x32169e = 0;
      var _0xfaea88 = 0;
      var _0x47de9f = false;
      try {
        if (_0x49f0cc) {
          _0x20ee6e = _0xb3c664.asm.dl() >>> 0;
          _0x82cf7d = true;
          _0x36a6b6 = _0xb3c664.asm.fl(16) >>> 0;
          _0x585d92 = _0x5bf535(_0xb3c664);
          if (!_0x34fd06(_0x585d92, _0x36a6b6, 16)) {
            throw new Error("invalid C shadow-stack handle scratch");
          }
          _0x5ccbb0(_0x585d92, _0x36a6b6, _0x525054);
          _0x5ccbb0(_0x585d92, _0x36a6b6 + 4, _0x11b807);
          _0x5ccbb0(_0x585d92, _0x36a6b6 + 8, _0x301b03);
          _0x5ccbb0(_0x585d92, _0x36a6b6 + 12, _0x2739b7);
        } else {
          if (_0x2beaa8 || _0x23019d(_0xb3c664, _0x56a7a4)) {
            throw new Error("C shadow-stack exports unavailable for live release");
          }
          _0x585d92 = _0x5bf535(_0xb3c664);
          if (!_0x34fd06(_0x585d92, _0x2739b7, _0x343e43 + 16)) {
            throw new Error("invalid synthetic handle scratch");
          }
          _0x36a6b6 = _0x2739b7 + _0x343e43;
          _0x3c73c9 = _0x56d871(_0x585d92, _0x36a6b6);
          _0x32169e = _0x56d871(_0x585d92, _0x36a6b6 + 4);
          _0xfaea88 = _0x56d871(_0x585d92, _0x36a6b6 + 8);
          _0x1e0765 = true;
          _0x5ccbb0(_0x585d92, _0x36a6b6, _0x525054);
          _0x5ccbb0(_0x585d92, _0x36a6b6 + 4, _0x11b807);
          _0x5ccbb0(_0x585d92, _0x36a6b6 + 8, _0x301b03);
        }
        var _0x3bbab3 = _0x5d38f0(_0x56a7a4);
        var _0x16e2db = null;
        if (_0x3bbab3 !== 0) {
          try {
            _0x16e2db = _0x56a7a4.get(_0x31695e);
          } catch (_0x27edb5) {}
        }
        if (_0x3bbab3 !== 0 && typeof _0x16e2db === "function") {
          _0x4a5aee(_0x2fc2f9);
          _0x16e2db(_0x3bbab3, _0x36a6b6, 0);
          _0x47de9f = true;
        } else {
          var _0x58909c = null;
          try {
            _0x58909c = _0x56a7a4.get(_0x2d1cd);
          } catch (_0x55b210) {}
          if (typeof _0x58909c === "function") {
            _0x4a5aee(_0x2fc2f9);
            _0x58909c(_0x36a6b6, 0);
            _0x47de9f = true;
          }
        }
      } catch (_0x3a17e7) {
        _0x4ec63f("release(" + _0x23cc2c + "@" + _0x497e66 + "): " + (_0x3a17e7 && _0x3a17e7.message ? _0x3a17e7.message : String(_0x3a17e7)));
      } finally {
        if (_0x82cf7d) {
          try {
            _0xb3c664.asm.el(_0x20ee6e);
          } catch (_0x2e5277) {
            _0x4ec63f("stackRestore(" + _0x23cc2c + "): " + (_0x2e5277 && _0x2e5277.message ? _0x2e5277.message : String(_0x2e5277)));
          }
        } else if (_0x1e0765) {
          try {
            _0x585d92 = _0x5bf535(_0xb3c664);
            if (!_0x34fd06(_0x585d92, _0x36a6b6, 12)) {
              throw new Error("memory unavailable");
            }
            _0x5ccbb0(_0x585d92, _0x36a6b6, _0x3c73c9);
            _0x5ccbb0(_0x585d92, _0x36a6b6 + 4, _0x32169e);
            _0x5ccbb0(_0x585d92, _0x36a6b6 + 8, _0xfaea88);
          } catch (_0x3866f7) {
            _0x4ec63f("scratchRestore(" + _0x23cc2c + "): " + (_0x3866f7 && _0x3866f7.message ? _0x3866f7.message : String(_0x3866f7)));
          }
        }
      }
      if (!_0x47de9f) {
        _0x710a3e.releaseFailedCount++;
        return false;
      }
      _0x585d92 = _0x5bf535(_0xb3c664);
      if (!_0x34fd06(_0x585d92, _0x2739b7, _0x497e66 + 12)) {
        _0x710a3e.releaseFailedCount++;
        _0x4ec63f("release(" + _0x23cc2c + "@" + _0x497e66 + "): source unavailable after release");
        return false;
      }
      if (_0x204e56(_0x585d92, _0x372e28, _0x525054, _0x11b807, _0x301b03)) {
        _0x5ccbb0(_0x585d92, _0x372e28, 0);
        _0x5ccbb0(_0x585d92, _0x372e28 + 4, 0);
        _0x5ccbb0(_0x585d92, _0x372e28 + 8, 0);
      }
      _0x710a3e.releasedCount++;
      if (_0x497e66 === _0x5ac184) {
        _0x710a3e.abiReleases++;
      } else {
        _0x710a3e.c64Releases++;
      }
      var _0x5e9398 = String(_0x23cc2c);
      if (_0x5e9398.indexOf("quit") === 0 || _0x5e9398.indexOf("ReturnToMainMenu") >= 0) {
        _0x710a3e.quitReleaseCount++;
      } else if (_0x5e9398.indexOf("presave") === 0) {
        _0x710a3e.preSaveReleaseCount++;
      } else {
        _0x710a3e.transitionReleaseCount++;
      }
      if (_0x710a3e.releaseLog.length < 64) {
        _0x710a3e.releaseLog.push({
          reason: _0x23cc2c,
          sceneLoadPtr: _0x2739b7,
          internalOp: _0x525054,
          version: _0x11b807,
          srcOff: _0x497e66
        });
      }
      return true;
    } finally {
      _0x2962fb = false;
    }
  }
  function _0x13a3e4(_0x4a7bee, _0x12dd4d, _0x177a0d, _0x272876) {
    var _0x336f41 = _0x177a0d >>> 0;
    var _0x1c47cf = _0x5bf535(_0x4a7bee);
    if (!_0x34fd06(_0x1c47cf, _0x336f41, 24)) {
      _0x710a3e.skippedNullCount++;
      return false;
    }
    var _0x4d725b = _0x2ef5e6(_0x1c47cf, _0x336f41);
    var _0x433031 = _0x1b60b7(_0x1c47cf, _0x336f41, _0x4a7bee, _0x12dd4d);
    if (!_0x4d725b && !_0x433031) {
      _0x710a3e.skippedNullCount++;
      return false;
    }
    if (_0x4d725b && _0x433031 && !_0x23019d(_0x4a7bee, _0x12dd4d)) {
      var _0x149bc8 = _0x336f41 + _0x5ac184;
      var _0x545497 = _0x336f41 + _0x5df9b8;
      var _0x5485fd = _0x56d871(_0x1c47cf, _0x149bc8);
      var _0x2e3b12 = _0x56d871(_0x1c47cf, _0x149bc8 + 4);
      var _0x3bae58 = _0x56d871(_0x1c47cf, _0x149bc8 + 8);
      if (_0x204e56(_0x1c47cf, _0x545497, _0x5485fd, _0x2e3b12, _0x3bae58)) {
        _0x710a3e.skippedSameHandleCount++;
        if (!_0x29fc68(_0x4a7bee, _0x12dd4d, _0x336f41, _0x5ac184, _0x272876)) {
          return false;
        }
        _0x1c47cf = _0x5bf535(_0x4a7bee);
        if (!_0x23019d(_0x4a7bee, _0x12dd4d) && _0x34fd06(_0x1c47cf, _0x336f41, _0x5df9b8 + 12) && _0x204e56(_0x1c47cf, _0x545497, _0x5485fd, _0x2e3b12, _0x3bae58)) {
          _0x5ccbb0(_0x1c47cf, _0x545497, 0);
          _0x5ccbb0(_0x1c47cf, _0x545497 + 4, 0);
          _0x5ccbb0(_0x1c47cf, _0x545497 + 8, 0);
        }
        return _0x23f0ae(_0x4a7bee, _0x12dd4d, _0x336f41);
      }
    }
    if (_0x4d725b && !_0x29fc68(_0x4a7bee, _0x12dd4d, _0x336f41, _0x5ac184, _0x272876)) {
      return false;
    }
    if (_0x433031 && !_0x23019d(_0x4a7bee, _0x12dd4d) && !_0x29fc68(_0x4a7bee, _0x12dd4d, _0x336f41, _0x5df9b8, _0x272876)) {
      return false;
    }
    return _0x23f0ae(_0x4a7bee, _0x12dd4d, _0x336f41);
  }
  var _0x43531b = ["left", "right", "top", "bot", "door"];
  function _0x3cd20b(_0x335675) {
    if (!_0x335675 || typeof _0x335675 !== "string") {
      return false;
    }
    for (var _0x3199a7 = 0; _0x3199a7 < _0x43531b.length; _0x3199a7++) {
      var _0x3676e8 = _0x43531b[_0x3199a7];
      if (_0x335675.length > _0x3676e8.length && _0x335675.indexOf(_0x3676e8) === 0) {
        return true;
      }
    }
    return false;
  }
  function _0x43651f(_0x18ae79, _0xdbb4dc, _0x34855d) {
    var _0x54629b = _0x34855d >>> 0;
    if (_0x54629b < 1024 || (_0x54629b & 3) !== 0 || _0x54629b + 12 > _0x18ae79.byteLength) {
      return "";
    }
    var _0x9af75c;
    try {
      _0x9af75c = _0xdbb4dc.getUint32(_0x54629b + 8, true) | 0;
    } catch (_0x26e8de) {
      return "";
    }
    if (_0x9af75c <= 0 || _0x9af75c > 64 || _0x54629b + 12 + _0x9af75c * 2 > _0x18ae79.byteLength) {
      return "";
    }
    var _0x557bb0 = "";
    try {
      for (var _0x2518c1 = 0; _0x2518c1 < _0x9af75c; _0x2518c1++) {
        _0x557bb0 += String.fromCharCode(_0xdbb4dc.getUint16(_0x54629b + 12 + _0x2518c1 * 2, true));
      }
    } catch (_0xc5f084) {
      return "";
    }
    return _0x557bb0;
  }
  function _0x44ea81(_0x451d8d) {
    if (_0x710a3e.gateSaveReads.length < 24) {
      _0x710a3e.gateSaveReads.push(_0x451d8d);
    }
  }
  function _0x587718(_0xe3e43e, _0x493389, _0x26913f, _0x59d1d4, _0x3b046d, _0x537e66, _0x3b4961, _0x38143a, _0x513fda, _0x3be32e, _0x3fb10f, _0x3b59e4) {
    try {
      _0x26913f >>>= 0;
      _0x3be32e >>>= 0;
      if (!_0xe3e43e || _0xe3e43e.detached || _0x3be32e < 1024 || _0x3be32e + 381 > _0xe3e43e.byteLength || _0x26913f < 1024 || _0x26913f + 40 > _0xe3e43e.byteLength) {
        return false;
      }
      _0x493389.setUint32(_0x26913f + _0x59d1d4, _0x537e66 >>> 0, true);
      _0x493389.setUint32(_0x26913f + _0x3b046d, _0x3b4961 >>> 0, true);
      if (_0x3b59e4) {
        _0x493389.setUint32(_0x26913f + _0x3b59e4, 0, true);
      }
      var _0x2839e1 = new Uint8Array(_0xe3e43e);
      _0x2839e1[_0x3be32e + 380] = 0;
      _0x2839e1[_0x3be32e + 145] = 0;
    } catch (_0x479d99) {
      return false;
    }
    _0x710a3e.gateSaveBridges.count++;
    _0x710a3e.gateSaveBridges.lastBridgedScene = _0x38143a;
    _0x710a3e.gateSaveBridges.lastBridgedGate = _0x513fda;
    _0x710a3e.gateSaveBridges.lastBridgedAt = new Date().toISOString();
    _0x710a3e.gateSaveBridges.lastLayout = _0x3fb10f;
    if (_0x710a3e.releaseLog.length < 64) {
      _0x710a3e.releaseLog.push({
        reason: "gateSaveBridge:" + _0x3fb10f,
        sceneLoadPtr: 0,
        internalOp: 0,
        version: 0,
        srcOff: -1,
        scene: _0x38143a,
        gate: _0x513fda
      });
    }
    return true;
  }
  function _0xe891ce(_0x235a64, _0x2b5fe1) {
    var _0x13e6ad = _0x5bf535(_0x235a64);
    var _0x2da085 = _0x2b5fe1 >>> 0;
    if (!(_0x13e6ad instanceof ArrayBuffer) || !_0x34fd06(_0x13e6ad, _0x2da085, 24)) {
      return false;
    }
    var _0x419cef;
    try {
      _0x419cef = new DataView(_0x13e6ad);
    } catch (_0x1a3dc7) {
      return false;
    }
    function _0x482b6c(_0x3d8ef0, _0x347967) {
      _0x3d8ef0 >>>= 0;
      return _0x3d8ef0 >= 1024 && _0x3d8ef0 + _0x347967 <= _0x13e6ad.byteLength;
    }
    var _0x8f404d = 0;
    var _0x12a16d = 0;
    try {
      _0x8f404d = _0x419cef.getUint32(_0x2da085 + 16, true) >>> 0;
      _0x12a16d = _0x419cef.getUint32(_0x2da085 + 20, true) >>> 0;
    } catch (_0x250c69) {
      return false;
    }
    if (_0x482b6c(_0x8f404d, 384) && _0x482b6c(_0x12a16d, 40)) {
      var _0x528270 = new Uint8Array(_0x13e6ad)[_0x12a16d + 8] | 0;
      if (_0x528270 === 1) {
        var _0x4cb1eb = _0x43651f(_0x13e6ad, _0x419cef, _0x419cef.getUint32(_0x12a16d + 12, true));
        var _0xcf6476 = _0x43651f(_0x13e6ad, _0x419cef, _0x419cef.getUint32(_0x12a16d + 32, true));
        var _0x31cd8c = _0x419cef.getUint32(_0x8f404d + 108, true) >>> 0;
        if (_0x482b6c(_0x31cd8c, 192)) {
          var _0x103089 = _0x419cef.getUint32(_0x31cd8c + 136, true) >>> 0;
          var _0x11a16b = _0x419cef.getUint32(_0x31cd8c + 148, true) >>> 0;
          var _0x31c8dc = _0x419cef.getUint32(_0x31cd8c + 156, true) >>> 0;
          var _0x45075d = _0x43651f(_0x13e6ad, _0x419cef, _0x103089);
          var _0x516ffe = _0x43651f(_0x13e6ad, _0x419cef, _0x11a16b);
          var _0x46ea98 = _0x43651f(_0x13e6ad, _0x419cef, _0x31c8dc);
          _0x44ea81({
            layout: "P",
            scene: _0x4cb1eb,
            gate: _0xcf6476,
            rs: _0x45075d,
            rm: _0x516ffe
          });
          var _0x472e51 = _0x4cb1eb === "Tut_01" && (_0xcf6476 === "Death Respawn Marker Init" || _0xcf6476 === "") && _0x46ea98 === "";
          if (_0x472e51 && _0x45075d !== "" && _0x45075d !== "Tut_01" && _0x3cd20b(_0x516ffe) && _0x103089 > 1024 && _0x11a16b > 1024) {
            return _0x587718(_0x13e6ad, _0x419cef, _0x12a16d, 12, 32, _0x103089, _0x11a16b, _0x45075d, _0x516ffe, _0x8f404d, "P-tut01", 0);
          }
          if (_0x4cb1eb !== "" && _0x45075d !== "") {
            return false;
          }
          return _0x307eb0(_0x13e6ad, _0x419cef, _0x8f404d, _0x12a16d);
        }
        _0x44ea81({
          layout: "P",
          scene: _0x4cb1eb,
          gate: _0xcf6476,
          rs: "",
          rm: "",
          note: "pd-invalid"
        });
      }
    }
    return _0x307eb0(_0x13e6ad, _0x419cef, _0x8f404d, _0x12a16d);
  }
  function _0x307eb0(_0x4927a5, _0x243df0, _0x2aadec, _0xf44225) {
    function _0x3c6409(_0x1e6a12, _0x564cf5) {
      _0x1e6a12 >>>= 0;
      return _0x1e6a12 >= 1024 && _0x1e6a12 + _0x564cf5 <= _0x4927a5.byteLength;
    }
    if (!_0x3c6409(_0xf44225, 384) || !_0x3c6409(_0x2aadec, 40)) {
      return false;
    }
    if ((new Uint8Array(_0x4927a5)[_0x2aadec + 8] | 0) !== 1) {
      return false;
    }
    var _0x3d9c13 = _0x43651f(_0x4927a5, _0x243df0, _0x243df0.getUint32(_0x2aadec + 16, true));
    var _0x32d625 = _0x43651f(_0x4927a5, _0x243df0, _0x243df0.getUint32(_0x2aadec + 20, true));
    var _0x515d8e = _0x243df0.getUint32(_0xf44225 + 116, true) >>> 0;
    if (!_0x3c6409(_0x515d8e, 192)) {
      _0x44ea81({
        layout: "T",
        scene: _0x3d9c13,
        gate: _0x32d625,
        rs: "",
        rm: "",
        note: "pd-invalid"
      });
      return false;
    }
    var _0x3919b4 = _0x243df0.getUint32(_0x515d8e + 136, true) >>> 0;
    var _0x37e191 = _0x243df0.getUint32(_0x515d8e + 148, true) >>> 0;
    var _0x122ddf = _0x243df0.getUint32(_0x515d8e + 156, true) >>> 0;
    var _0x5ba98d = _0x43651f(_0x4927a5, _0x243df0, _0x3919b4);
    var _0x18aeff = _0x43651f(_0x4927a5, _0x243df0, _0x37e191);
    var _0x46ae1e = _0x43651f(_0x4927a5, _0x243df0, _0x122ddf);
    _0x44ea81({
      layout: "T",
      scene: _0x3d9c13,
      gate: _0x32d625,
      rs: _0x5ba98d,
      rm: _0x18aeff
    });
    var _0x16db9a = _0x3d9c13 === "Tut_01" && (_0x32d625 === "Death Respawn Marker Init" || _0x32d625 === "") && _0x46ae1e === "";
    if (_0x16db9a && _0x5ba98d !== "" && _0x5ba98d !== "Tut_01" && _0x3cd20b(_0x18aeff) && _0x3919b4 > 1024 && _0x37e191 > 1024) {
      return _0x587718(_0x4927a5, _0x243df0, _0x2aadec, 16, 20, _0x3919b4, _0x37e191, _0x5ba98d, _0x18aeff, _0xf44225, "T-tut01", 32);
    }
    return false;
  }
  function _0x26595a(_0x3dea51, _0x40a71b, _0x3b4a14, _0x2cb081, _0x45df5a) {
    if (!_0xe2d954.enableGuardA) {
      return;
    }
    var _0x7f6c11 = _0x3b4a14 >>> 0;
    var _0x3028c7 = _0x5bf535(_0x3dea51);
    if (!_0x34fd06(_0x3028c7, _0x7f6c11, 24)) {
      return;
    }
    if (_0x710a3e.pendingOutgoingSceneLoad !== 0 && _0x710a3e.pendingOutgoingSceneLoad !== _0x7f6c11 && !_0x2962fb) {
      var _0x3f3e92 = _0x710a3e.pendingOutgoingSceneLoad >>> 0;
      _0x710a3e.pendingOutgoingSceneLoad = 0;
      _0x13a3e4(_0x3dea51, _0x40a71b, _0x3f3e92, _0x45df5a + ":pendingOutgoing");
      _0x3028c7 = _0x5bf535(_0x3dea51);
    }
    var _0x492c50 = _0x2562ad(_0x3dea51, _0x40a71b, _0x3028c7, _0x710a3e.gmPtr);
    if (_0x492c50 !== 0 && _0x492c50 !== _0x7f6c11) {
      if (_0x2ef5e6(_0x3028c7, _0x492c50) || _0x1b60b7(_0x3028c7, _0x492c50, _0x3dea51, _0x40a71b)) {
        _0x13a3e4(_0x3dea51, _0x40a71b, _0x492c50, _0x45df5a + ":outgoingGmLast");
        _0x3028c7 = _0x5bf535(_0x3dea51);
      }
      if (!_0x23019d(_0x3dea51, _0x40a71b) && _0x34fd06(_0x3028c7, _0x710a3e.gmPtr, _0x154d5a + 4)) {
        _0x5ccbb0(_0x3028c7, _0x710a3e.gmPtr + _0x154d5a, _0x7f6c11);
      }
    }
    if (_0x710a3e.activeSceneLoadPtr !== 0 && _0x710a3e.activeSceneLoadPtr !== _0x7f6c11) {
      var _0x1e16cb = _0x710a3e.activeSceneLoadPtr >>> 0;
      _0x710a3e.activeSceneLoadPtr = _0x7f6c11;
      if (_0x2ef5e6(_0x3028c7, _0x1e16cb) || _0x1b60b7(_0x3028c7, _0x1e16cb, _0x3dea51, _0x40a71b)) {
        _0x13a3e4(_0x3dea51, _0x40a71b, _0x1e16cb, _0x45df5a + ":prevActive");
      }
      return;
    }
    _0x710a3e.activeSceneLoadPtr = _0x7f6c11;
  }
  function _0x3d4ba3(_0x325a6c, _0x20be9a, _0x25b1ae, _0x2088f3, _0x154314) {
    _0x154314 = _0x154314 !== false;
    if (!_0xe2d954.enableGuardB) {
      return;
    }
    var _0x1465d6 = _0x5bf535(_0x325a6c);
    if (!_0x1465d6) {
      return;
    }
    var _0x357706 = _0x25b1ae >>> 0 || _0x710a3e.gmPtr >>> 0;
    var _0x4bb07d = 0;
    var _0x27c53c = 0;
    var _0x4f90bc = 0;
    var _0x19e9fe = Object.create(null);
    function _0x543c0e(_0x5890dc, _0x2b1101) {
      _0x5890dc >>>= 0;
      if (!_0x5890dc || _0x5890dc === _0x4f90bc) {
        return false;
      }
      var _0x4bfc07 = String(_0x5890dc);
      if (Object.prototype.hasOwnProperty.call(_0x19e9fe, _0x4bfc07)) {
        return _0x19e9fe[_0x4bfc07];
      }
      _0x19e9fe[_0x4bfc07] = false;
      var _0x120feb = _0x23f0ae(_0x325a6c, _0x20be9a, _0x5890dc) || _0x13a3e4(_0x325a6c, _0x20be9a, _0x5890dc, _0x2b1101);
      _0x19e9fe[_0x4bfc07] = !!_0x120feb && !!_0x23f0ae(_0x325a6c, _0x20be9a, _0x5890dc);
      return _0x19e9fe[_0x4bfc07];
    }
    if (_0x34fd06(_0x1465d6, _0x357706, _0x5c5746 + 4)) {
      _0x710a3e.gmPtr = _0x357706;
      _0x4bb07d = _0x2562ad(_0x325a6c, _0x20be9a, _0x1465d6, _0x357706);
      _0x27c53c = _0x4aedf1(_0x1465d6, _0x357706);
      if (!_0x154314 && _0x27c53c !== 0) {
        _0x4f90bc = _0x27c53c;
      }
      if (_0x4bb07d !== 0 && _0x543c0e(_0x4bb07d, _0x2088f3)) {
        _0x1465d6 = _0x5bf535(_0x325a6c);
        if (!_0x23019d(_0x325a6c, _0x20be9a) && _0x34fd06(_0x1465d6, _0x357706, _0x154d5a + 4) && _0x56d871(_0x1465d6, _0x357706 + _0x154d5a) === _0x4bb07d) {
          _0x5ccbb0(_0x1465d6, _0x357706 + _0x154d5a, 0);
        }
      }
      if (_0x154314 && _0x27c53c !== 0 && _0x543c0e(_0x27c53c, _0x2088f3 + ":next")) {
        _0x1465d6 = _0x5bf535(_0x325a6c);
        if (_0x34fd06(_0x1465d6, _0x357706, _0x5c5746 + 4) && _0x56d871(_0x1465d6, _0x357706 + _0x5c5746) === _0x27c53c) {
          _0x5ccbb0(_0x1465d6, _0x357706 + _0x5c5746, 0);
        }
      }
    }
    var _0xb24d4d = _0x710a3e.activeSceneLoadPtr >>> 0;
    if (_0xb24d4d && _0x543c0e(_0xb24d4d, _0x2088f3 + ":active") && _0x710a3e.activeSceneLoadPtr === _0xb24d4d) {
      _0x710a3e.activeSceneLoadPtr = 0;
    }
    var _0x5d4820 = _0x710a3e.pendingOutgoingSceneLoad >>> 0;
    if (_0x5d4820 && _0x543c0e(_0x5d4820, _0x2088f3 + ":pending") && _0x710a3e.pendingOutgoingSceneLoad === _0x5d4820) {
      _0x710a3e.pendingOutgoingSceneLoad = 0;
    }
    if (typeof _0x710a3e._sweepOrphans === "function") {
      try {
        _0x710a3e._sweepOrphans("QuitToMenu:" + _0x2088f3);
      } catch (_0x58b38c) {}
    }
  }
  function _0x544029(_0xfae72d, _0x3995f7) {
    if (_0x710a3e.oqm851Installed && _0x710a3e.oqm851) {
      return true;
    }
    try {
      var _0x34cd25 = _0x56e0b8.__ssOom851;
      if (_0x34cd25 && _0x34cd25 !== _0x23cc56 && typeof _0x34cd25.getReport === "function") {
        var _0x1fe7dd = _0x34cd25.getReport();
        if (_0x1fe7dd && _0x1fe7dd.installed) {
          if (typeof _0x34cd25.setGuardAEnabled === "function") {
            _0x34cd25.setGuardAEnabled(false);
          }
          _0x710a3e.oqm851 = _0x34cd25;
          _0x710a3e.oqm851InstallResult = {
            installed: true,
            reused: true
          };
          return true;
        }
      }
      var _0x55f7e0 = _0x56e0b8.createOomQuit2ReleaseHarness851;
      if (typeof _0x55f7e0 !== "function") {
        return false;
      }
      var _0x4a882e = _0x55f7e0({
        mode: "repair",
        enableGuardA: false,
        enableGuardB: true,
        getDataView: function () {
          return _0x404014(_0x3995f7);
        },
        getTable: function () {
          return _0xfae72d;
        }
      });
      if (!_0x4a882e || typeof _0x4a882e.install !== "function") {
        return false;
      }
      var _0x40e740 = _0x4a882e.install();
      _0x710a3e.oqm851 = _0x4a882e;
      _0x710a3e.oqm851InstallResult = _0x40e740 || null;
      if (!_0x56e0b8.__ssOom851) {
        _0x56e0b8.__ssOom851 = _0x4a882e;
      }
      return !!_0x40e740 && !!_0x40e740.installed;
    } catch (_0x2e1beb) {
      _0x4ec63f("ensure851: " + (_0x2e1beb && _0x2e1beb.message ? _0x2e1beb.message : String(_0x2e1beb)));
      return false;
    }
  }
  var _0x9170d6 = [52716, 30929, 30920, 62658, 53071, 52971, 53156, 52916, 61519, 52891, 38927, 52931, 30934, 138294, 162441, 162445, 162895, 138328, 162698, 162700, 162706, 162683, 162684, 162685, 162831, 138586, 138209, 59350, 52884, 62467, 30931];
  function _0x1ab5d8(_0x52a4bc) {
    var _0x292deb = _0x52a4bc && _0x52a4bc.Module ? _0x52a4bc.Module : _0x52a4bc;
    var _0x36acce = _0x400432(_0x292deb);
    var _0x57d73d = _0x5bf535(_0x292deb);
    if (!_0x36acce || !_0x57d73d || _0x710a3e.installing || _0x710a3e.rollbackFailed) {
      return false;
    }
    if (_0x710a3e.installed && _0x710a3e.lastTable === _0x36acce) {
      return true;
    }
    try {
      for (var _0x3af4da = 0; _0x3af4da < _0x9170d6.length; _0x3af4da++) {
        var _0x72ca16 = _0x9170d6[_0x3af4da];
        if (typeof _0x36acce.length === "number" && _0x72ca16 >= _0x36acce.length || typeof _0x36acce.get(_0x72ca16) !== "function") {
          return false;
        }
      }
    } catch (_0x48389d) {
      return false;
    }
    _0x710a3e.installing = true;
    try {
      _0x710a3e.oqm851Installed = Boolean(_0x544029(_0x36acce, _0x292deb));
      var _0x27f74d = [];
      var _0x2c94cb = 0;
      var _0x4b71ab = true;
      function _0x43fb51(_0x237bb5, _0x243577) {
        _0x2c94cb++;
        var _0x333c72 = _0x1f73c1(_0x36acce, _0x237bb5, _0x243577, null, null, _0x27f74d);
        _0x4b71ab = _0x333c72 && _0x4b71ab;
      }
      var _0x46f683 = _0x56e0b8.__ssStage1005 = _0x56e0b8.__ssStage1005 || {
        scenePreloaderInstalled: false,
        scenePreloaderShortCircuits: 0,
        physics2dGuardInstalled: false,
        physics2dPauses: 0,
        physics2dRestores: 0,
        physics2dFailsafeRestores: 0,
        physics2dRestoreReasons: [],
        errors: []
      };
      var _0x4dc0dd = {
        paused: false,
        savedMode: 0,
        activationComplete: false,
        preActivateScenes: Object.create(null),
        trackedOutgoingScenes: Object.create(null),
        trackedCount: 0,
        timer: null
      };
      function _0x5867a7(_0x5ec36e) {
        if (!_0x5ec36e || typeof _0x5ec36e !== "string") {
          return "";
        }
        var _0x35ac41 = _0x5ec36e.lastIndexOf("/");
        var _0x1699f1 = _0x35ac41 >= 0 ? _0x5ec36e.slice(_0x35ac41 + 1) : _0x5ec36e;
        if (_0x1699f1.length > 6 && _0x1699f1.slice(-6).toLowerCase() === ".unity") {
          _0x1699f1 = _0x1699f1.slice(0, -6);
        }
        return _0x1699f1;
      }
      function _0x2aea72(_0x208b19, _0x4c0aef) {
        if (_0x46f683.errors.length < 32) {
          _0x46f683.errors.push(_0x208b19 + ": " + (_0x4c0aef && _0x4c0aef.message ? _0x4c0aef.message : String(_0x4c0aef)));
        }
      }
      function _0xb29f99() {
        if (_0x4dc0dd.timer !== null) {
          try {
            clearTimeout(_0x4dc0dd.timer);
          } catch (_0x1025ed) {}
          _0x4dc0dd.timer = null;
        }
      }
      function _0x1583aa(_0x252a7c) {
        var _0x5646fb = Object.create(null);
        var _0x1a9069 = 0;
        try {
          var _0xbbfff0 = _0x36acce.get(118913);
          var _0x411076 = _0x36acce.get(118917);
          var _0x2b1e4a = _0x36acce.get(118878);
          var _0x49cb8c = _0x36acce.get(118879);
          if (typeof _0xbbfff0 !== "function" || typeof _0x411076 !== "function" || typeof _0x2b1e4a !== "function" || typeof _0x49cb8c !== "function") {
            return {
              found: _0x5646fb,
              count: 0
            };
          }
          var _0x2f114f = _0xbbfff0(0) | 0;
          for (var _0x4babe9 = 0; _0x4babe9 < _0x2f114f && _0x4babe9 < 32; _0x4babe9++) {
            var _0x25503b = _0x411076(_0x4babe9, 0) >>> 0;
            if (!_0x25503b) {
              continue;
            }
            if (_0x252a7c && (_0x49cb8c(_0x25503b | 0, 0) | 0) !== 0) {
              continue;
            }
            var _0x128091 = _0x2b1e4a(_0x25503b | 0, 0) >>> 0;
            var _0x29aa13 = _0x5bf535(_0x292deb);
            var _0x2185f3 = _0x29aa13 && _0x128091 ? _0x5867a7(_0x43651f(_0x29aa13, new DataView(_0x29aa13), _0x128091)) : "";
            var _0x2b61ec = _0x2185f3 || "#" + _0x25503b;
            if (!_0x5646fb[_0x2b61ec]) {
              _0x5646fb[_0x2b61ec] = true;
              _0x1a9069++;
            }
          }
        } catch (_0x1f3f19) {
          _0x2aea72("scanScenes1005", _0x1f3f19);
        }
        return {
          found: _0x5646fb,
          count: _0x1a9069
        };
      }
      function _0x2ccde7(_0xf40370) {
        _0xb29f99();
        _0x4dc0dd.activationComplete = false;
        _0x4dc0dd.preActivateScenes = Object.create(null);
        _0x4dc0dd.trackedOutgoingScenes = Object.create(null);
        _0x4dc0dd.trackedCount = 0;
        if (!_0x4dc0dd.paused) {
          return;
        }
        try {
          var _0x16b082 = _0x36acce.get(122647);
          if (typeof _0x16b082 === "function") {
            _0x16b082(_0x4dc0dd.savedMode | 0, 0);
            _0x4dc0dd.paused = false;
            _0x46f683.physics2dRestores++;
            if (_0xf40370 === "failsafe_1500ms") {
              _0x46f683.physics2dFailsafeRestores++;
            }
            if (_0x46f683.physics2dRestoreReasons.length < 64) {
              _0x46f683.physics2dRestoreReasons.push(_0xf40370);
            }
          }
        } catch (_0x21c4d9) {
          _0x2aea72("restorePhysics2d(" + _0xf40370 + ")", _0x21c4d9);
        }
      }
      function _0x4c8fef(_0x314c33) {
        if (!_0x23019d(_0x292deb, _0x36acce)) {
          return;
        }
        try {
          var _0x458dd6 = _0x36acce.get(122646);
          var _0x34092a = _0x36acce.get(122647);
          if (typeof _0x458dd6 !== "function" || typeof _0x34092a !== "function") {
            return;
          }
          _0x4dc0dd.activationComplete = false;
          _0x4dc0dd.preActivateScenes = _0x1583aa(false).found;
          _0x4dc0dd.trackedOutgoingScenes = Object.create(null);
          _0x4dc0dd.trackedCount = 0;
          if (!_0x4dc0dd.paused) {
            var _0x54a6cf = _0x458dd6(0) | 0;
            if (_0x54a6cf === 2) {
              return;
            }
            _0x4dc0dd.savedMode = _0x54a6cf;
            _0x34092a(2, 0);
            _0x4dc0dd.paused = true;
            _0x46f683.physics2dPauses++;
          }
          _0xb29f99();
          _0x4dc0dd.timer = setTimeout(function () {
            _0x4dc0dd.timer = null;
            _0x2ccde7("failsafe_1500ms");
          }, 1500);
        } catch (_0x17959a) {
          _0x2aea72("pausePhysics2d(" + _0x314c33 + ")", _0x17959a);
        }
      }
      function _0x18237e(_0x434b55) {
        if (!_0x4dc0dd.paused || !_0x4dc0dd.activationComplete) {
          return;
        }
        try {
          var _0x1044b = "";
          var _0x58d6d6 = _0x36acce.get(118878);
          if (typeof _0x58d6d6 === "function" && _0x434b55) {
            var _0x552289 = _0x58d6d6(_0x434b55 | 0, 0) >>> 0;
            var _0x285695 = _0x5bf535(_0x292deb);
            if (_0x285695 && _0x552289) {
              _0x1044b = _0x5867a7(_0x43651f(_0x285695, new DataView(_0x285695), _0x552289));
            }
          }
          var _0x5486ae = Object.keys(_0x4dc0dd.trackedOutgoingScenes);
          for (var _0x341966 = 0; _0x341966 < _0x5486ae.length; _0x341966++) {
            var _0x11918d = _0x5486ae[_0x341966];
            if (_0x1044b && _0x1044b === _0x11918d || _0x11918d === "#" + _0x434b55) {
              delete _0x4dc0dd.trackedOutgoingScenes[_0x11918d];
              _0x4dc0dd.trackedCount--;
            }
          }
          var _0x350c28 = Object.keys(_0x4dc0dd.trackedOutgoingScenes);
          if (_0x350c28.length > 0) {
            var _0x3e59db = _0x1583aa(false).found;
            for (var _0x1073c8 = 0; _0x1073c8 < _0x350c28.length; _0x1073c8++) {
              if (!_0x3e59db[_0x350c28[_0x1073c8]]) {
                delete _0x4dc0dd.trackedOutgoingScenes[_0x350c28[_0x1073c8]];
                _0x4dc0dd.trackedCount--;
              }
            }
          }
          if (_0x4dc0dd.trackedCount <= 0) {
            _0x2ccde7("OnSceneUnloaded:" + (_0x1044b || "done"));
          }
        } catch (_0x5b90cb) {
          _0x2aea72("checkSceneUnloaded", _0x5b90cb);
        }
      }
      _0x43fb51(_0x4e29fe, function (_0x1a44db) {
        return function (_0x5f49f2, _0x9e1b2e, _0x4bdbd5, _0x1246db) {
          _0x710a3e.unloadSceneCalls++;
          var _0xe5c24f = _0x5f49f2 >>> 0;
          var _0x437820 = _0x5bf535(_0x292deb);
          if (_0x4dc0dd.paused && _0x437820) {
            try {
              var _0x18efbd = _0x5867a7(_0x43651f(_0x437820, new DataView(_0x437820), _0x9e1b2e >>> 0));
              if (_0x18efbd && !_0x4dc0dd.trackedOutgoingScenes[_0x18efbd]) {
                _0x4dc0dd.trackedOutgoingScenes[_0x18efbd] = true;
                _0x4dc0dd.trackedCount++;
              }
            } catch (_0x499ac3) {}
          }
          if (_0x34fd06(_0x437820, _0xe5c24f, _0x5c5746 + 4)) {
            _0x710a3e.gmPtr = _0xe5c24f;
            var _0x52d8cc = _0x2562ad(_0x292deb, _0x36acce, _0x437820, _0xe5c24f);
            if (_0x52d8cc && (_0x2ef5e6(_0x437820, _0x52d8cc) || _0x1b60b7(_0x437820, _0x52d8cc, _0x292deb, _0x36acce))) {
              _0x710a3e.pendingOutgoingSceneLoad = _0x52d8cc;
            }
          }
          return _0x1a44db(_0x5f49f2, _0x9e1b2e, _0x4bdbd5, _0x1246db);
        };
      });
      _0x43fb51(_0x3a7aa3, function (_0x403ab2) {
        return function (_0x458884, _0x114bee, _0x4a48b4) {
          _0x710a3e.recordEndTimeCalls++;
          var _0x49288c = _0x403ab2(_0x458884, _0x114bee, _0x4a48b4);
          var _0x49366c = _0x114bee | 0;
          if (_0x49366c >= 4) {
            _0x710a3e.currentTransitionActivated = true;
          }
          if (_0x49366c === _0x28cfa3 || _0x49366c === _0x4458d2) {
            _0x26595a(_0x292deb, _0x36acce, _0x458884 >>> 0, _0x49366c, "RecordEndTime_30929");
          }
          return _0x49288c;
        };
      });
      _0x43fb51(_0x499567, function (_0x1631f1) {
        return function (_0x4598ca) {
          _0x710a3e.isClearMemoryCalls++;
          var _0x5403b3 = _0x5bf535(_0x292deb);
          var _0x3f0af7 = false;
          var _0x33c5b4 = _0x23019d(_0x292deb, _0x36acce);
          var _0x37192a = false;
          if (_0xe2d954.enableGuardA && _0x5403b3) {
            var _0x29ed20 = 0;
            if (_0x710a3e.gmPtr !== 0 && _0x34fd06(_0x5403b3, _0x710a3e.gmPtr, _0x5c5746 + 4)) {
              var _0xcaa700 = _0x2562ad(_0x292deb, _0x36acce, _0x5403b3, _0x710a3e.gmPtr);
              var _0x3f4933 = _0x4aedf1(_0x5403b3, _0x710a3e.gmPtr);
              _0x29ed20 = (_0x33c5b4 ? _0x3f4933 || _0xcaa700 : _0xcaa700 || _0x3f4933) >>> 0;
              var _0xc13386 = !_0x33c5b4 || _0x710a3e.currentTransitionActivated;
              if (!_0xc13386) {
                _0x37192a = true;
                _0x710a3e.preFetchReleasesDeferred++;
              } else {
                var _0x5a01e0 = _0x710a3e.pendingOutgoingSceneLoad >>> 0;
                if (_0x5a01e0 !== 0 && _0x5a01e0 !== _0x29ed20 && !_0x2962fb) {
                  _0x710a3e.pendingOutgoingSceneLoad = 0;
                  if (_0x13a3e4(_0x292deb, _0x36acce, _0x5a01e0, "IsClearMemoryRequired:outgoing_30920")) {
                    _0x3f0af7 = true;
                  }
                  _0x5403b3 = _0x5bf535(_0x292deb);
                }
                if (_0x710a3e.activeSceneLoadPtr !== 0 && _0x710a3e.activeSceneLoadPtr !== _0x29ed20) {
                  var _0x21a398 = _0x710a3e.activeSceneLoadPtr >>> 0;
                  _0x710a3e.activeSceneLoadPtr = _0x29ed20;
                  if (_0x21a398 !== _0x5a01e0 && (_0x2ef5e6(_0x5403b3, _0x21a398) || _0x1b60b7(_0x5403b3, _0x21a398, _0x292deb, _0x36acce))) {
                    if (_0x13a3e4(_0x292deb, _0x36acce, _0x21a398, "IsClearMemoryRequired:prevActive_30920")) {
                      _0x3f0af7 = true;
                    }
                    _0x5403b3 = _0x5bf535(_0x292deb);
                  }
                } else if (_0x29ed20 !== 0) {
                  _0x710a3e.activeSceneLoadPtr = _0x29ed20;
                }
              }
            } else if (!_0x33c5b4) {
              var _0x50df6f = _0x4598ca >>> 0;
              _0x29ed20 = _0x34fd06(_0x5403b3, _0x50df6f, 24) ? _0x50df6f : 0;
              if (_0x29ed20 !== 0) {
                var _0x313764 = _0x710a3e.releasedCount;
                _0x26595a(_0x292deb, _0x36acce, _0x29ed20, _0x4458d2, "IsClearMemoryRequired_30920");
                if (_0x710a3e.releasedCount > _0x313764) {
                  _0x3f0af7 = true;
                }
                _0x5403b3 = _0x5bf535(_0x292deb);
              }
            }
          }
          var _0x52eff4 = _0x1631f1(_0x4598ca);
          _0x5403b3 = _0x5bf535(_0x292deb);
          if (_0xe2d954.enableGuardC_ClearMemory && !_0x37192a && (_0x3f0af7 || _0x710a3e.transitionReleaseCount > 0 || _0x710a3e.gmPtr === 0 || _0x5403b3 && _0x5403b3.byteLength >= 1879048192)) {
            return 1;
          }
          return _0x52eff4;
        };
      });
      var _0x19bb07 = 8631756;
      var _0x4458b4 = {
        "": true,
        DontDestroyOnLoad: true,
        Menu_Title: true,
        Quit_To_Menu: true,
        Pre_Menu_Intro: true,
        Opening_Sequence: true,
        Opening_Sequence_Act3: true
      };
      var _0x343ca5 = ["Aqueduct_05_caravan", "Aqueduct_05_festival", "Aqueduct_05_pre", "Belltown_cutscene", "Bellway_01_boss", "Bellway_02_boss", "Bellway_03_boss", "Bellway_04_boss", "Bellway_Centipede_additive", "Bone_05_bellway", "Bone_05_boss", "Bone_East_08_boss_beastfly", "Bone_East_08_boss_golem", "Bone_East_08_boss_golem_rest", "Bonetown_boss", "City_Lace_cutscene", "Cog_Dancers_boss", "Greymoor_05_boss", "Greymoor_08_boss", "Greymoor_08_caravan", "Greymoor_08_mapper", "Hang_04_boss", "Ward_02_boss"];
      for (var _0x581040 = 0; _0x581040 < _0x343ca5.length; _0x581040++) {
        _0x710a3e.knownAdditiveScenes[_0x343ca5[_0x581040]] = true;
      }
      var _0x26886f = ["_boss_defeated", "_boss", "_preload", "_bellway", "_mapper", "_boss_golem", "_boss_golem_rest", "_boss_beastfly", "_additive", "_pre", "_caravan", "_festival"];
      function _0x22f737(_0x3f1894) {
        if (!_0x3f1894) {
          return false;
        }
        if (_0x710a3e.knownAdditiveScenes[_0x3f1894]) {
          return true;
        }
        var _0x3874f1 = _0x3f1894.toLowerCase();
        for (var _0xf9d1df = 0; _0xf9d1df < _0x26886f.length; _0xf9d1df++) {
          var _0x3e6035 = _0x26886f[_0xf9d1df];
          if (_0x3874f1.length > _0x3e6035.length && _0x3874f1.slice(-_0x3e6035.length) === _0x3e6035) {
            return true;
          }
        }
        return false;
      }
      function _0x1e20a6(_0x1501f9) {
        if (!_0x34fd06(_0x1501f9, _0x19bb07, 4)) {
          return null;
        }
        var _0x4fe893 = _0x56d871(_0x1501f9, _0x19bb07);
        if (!_0x34fd06(_0x1501f9, _0x4fe893, 96)) {
          return null;
        }
        var _0x32c7ca = _0x56d871(_0x1501f9, _0x4fe893 + 92);
        if (!_0x34fd06(_0x1501f9, _0x32c7ca, 8)) {
          return null;
        }
        var _0x18a4df = _0x56d871(_0x1501f9, _0x32c7ca);
        if (!_0x34fd06(_0x1501f9, _0x18a4df, 20)) {
          return null;
        }
        var _0x1b4dc2 = _0x56d871(_0x1501f9, _0x18a4df + 8);
        var _0x474b61 = _0x56d871(_0x1501f9, _0x18a4df + 12) | 0;
        if (_0x474b61 < 0 || _0x474b61 > 256 || !_0x34fd06(_0x1501f9, _0x1b4dc2, 16 + _0x474b61 * 4)) {
          return null;
        }
        return {
          lp: _0x18a4df,
          arr: _0x1b4dc2,
          cnt: _0x474b61
        };
      }
      function _0x4e72db(_0x48b34b, _0x3277e9) {
        if (!_0x34fd06(_0x48b34b, _0x3277e9, 56)) {
          return "";
        }
        var _0x102486 = new DataView(_0x48b34b);
        var _0x43bc06 = _0x43651f(_0x48b34b, _0x102486, _0x56d871(_0x48b34b, _0x3277e9 + 16));
        var _0x5c57c1 = _0x43651f(_0x48b34b, _0x102486, _0x56d871(_0x48b34b, _0x3277e9 + 20));
        if (_0x43bc06) {
          _0x710a3e.knownAdditiveScenes[_0x43bc06] = true;
        }
        if (_0x5c57c1) {
          _0x710a3e.knownAdditiveScenes[_0x5c57c1] = true;
        }
        var _0x24d9d5 = new Uint8Array(_0x48b34b)[_0x3277e9 + 50] | 0;
        if (_0x24d9d5) {
          return _0x5c57c1;
        } else {
          return _0x43bc06;
        }
      }
      function _0x4c1242(_0x5b1088) {
        try {
          var _0x370f25 = _0x36acce.get(28128);
          var _0x30d40c = _0x36acce.get(118200);
          if (typeof _0x370f25 !== "function" || typeof _0x30d40c !== "function") {
            return 0;
          }
          var _0x4d4b13 = _0x370f25(_0x5b1088, 0) >>> 0;
          var _0x1161a0 = _0x5bf535(_0x292deb);
          if (!_0x4d4b13 || !_0x34fd06(_0x1161a0, _0x4d4b13, 12) || _0x56d871(_0x1161a0, _0x4d4b13 + 8) === 0) {
            return 0;
          }
          return _0x30d40c(_0x4d4b13, 0) >>> 0;
        } catch (_0x797056) {
          return 0;
        }
      }
      function _0x25d576(_0x4cd19a) {
        if (!_0x23019d(_0x292deb, _0x36acce)) {
          return;
        }
        try {
          var _0x29a04f = _0x36acce.get(118913);
          var _0x333050 = _0x36acce.get(118915);
          var _0x276793 = _0x36acce.get(118917);
          var _0x1123c8 = _0x36acce.get(118878);
          var _0x5f3c5d = _0x36acce.get(118879);
          var _0x5e164c = _0x36acce.get(118920);
          if (typeof _0x29a04f !== "function" || typeof _0x333050 !== "function" || typeof _0x276793 !== "function" || typeof _0x1123c8 !== "function" || typeof _0x5f3c5d !== "function" || typeof _0x5e164c !== "function") {
            return;
          }
          var _0x3ad0ab = _0x29a04f(0) | 0;
          if (_0x3ad0ab <= 1 || _0x3ad0ab > 32) {
            return;
          }
          var _0x59dd1f = _0x333050(0) >>> 0;
          if (!_0x59dd1f) {
            return;
          }
          var _0x3fea64 = _0x1123c8(_0x59dd1f, 0) >>> 0;
          var _0xd7e503 = _0x5bf535(_0x292deb);
          if (!_0xd7e503) {
            return;
          }
          var _0x4c61c0 = _0x43651f(_0xd7e503, new DataView(_0xd7e503), _0x3fea64);
          if (!_0x4c61c0) {
            return;
          }
          var _0x58dbe7 = Object.create(null);
          _0x58dbe7[_0x4c61c0] = true;
          var _0x587036 = _0x1e20a6(_0xd7e503);
          if (_0x587036) {
            for (var _0x38ce7a = 0; _0x38ce7a < _0x587036.cnt; _0x38ce7a++) {
              _0xd7e503 = _0x5bf535(_0x292deb);
              if (!_0xd7e503) {
                break;
              }
              var _0x4d71da = _0x56d871(_0xd7e503, _0x587036.arr + 16 + _0x38ce7a * 4);
              if (!_0x34fd06(_0xd7e503, _0x4d71da, 72)) {
                continue;
              }
              _0x4e72db(_0xd7e503, _0x4d71da);
              if (_0x56d871(_0xd7e503, _0x4d71da + 8) === 0) {
                continue;
              }
              var _0x183dfc = _0x4c1242(_0x4d71da);
              _0xd7e503 = _0x5bf535(_0x292deb);
              if (!_0xd7e503) {
                break;
              }
              if (_0x183dfc === _0x59dd1f) {
                var _0x39bf02 = new DataView(_0xd7e503);
                var _0x1a1721 = _0x43651f(_0xd7e503, _0x39bf02, _0x56d871(_0xd7e503, _0x4d71da + 16));
                var _0x35f94d = _0x43651f(_0xd7e503, _0x39bf02, _0x56d871(_0xd7e503, _0x4d71da + 20));
                if (_0x1a1721) {
                  _0x58dbe7[_0x1a1721] = true;
                }
                if (_0x35f94d) {
                  _0x58dbe7[_0x35f94d] = true;
                }
              }
            }
          }
          for (var _0x1849dc = _0x3ad0ab - 1; _0x1849dc >= 0; _0x1849dc--) {
            var _0x862756 = _0x276793(_0x1849dc, 0) >>> 0;
            if (!_0x862756 || _0x862756 === _0x59dd1f) {
              continue;
            }
            if ((_0x5f3c5d(_0x862756, 0) | 0) === 0) {
              continue;
            }
            var _0x3c04ec = _0x1123c8(_0x862756, 0) >>> 0;
            _0xd7e503 = _0x5bf535(_0x292deb);
            if (!_0xd7e503) {
              break;
            }
            var _0x28a8b5 = _0x43651f(_0xd7e503, new DataView(_0xd7e503), _0x3c04ec);
            if (!_0x28a8b5 || _0x4458b4[_0x28a8b5] || _0x58dbe7[_0x28a8b5]) {
              continue;
            }
            if (!_0x22f737(_0x28a8b5)) {
              continue;
            }
            _0x5e164c(_0x862756, 0, 0);
            if (_0x710a3e.orphanScenesUnloaded.length < 32) {
              _0x710a3e.orphanScenesUnloaded.push({
                reason: _0x4cd19a,
                active: _0x4c61c0,
                unloaded: _0x28a8b5,
                handle: _0x862756,
                at: Date.now()
              });
            }
          }
        } catch (_0x51a01b) {
          _0x4ec63f("orphanSweep(" + _0x4cd19a + "): " + (_0x51a01b && _0x51a01b.message ? _0x51a01b.message : String(_0x51a01b)));
        }
      }
      _0x43fb51(_0x3a35ff, function (_0x2c21f6) {
        return function (_0x272277, _0x218c6e) {
          _0x710a3e.beginRoutineMoveNextCalls++;
          var _0x3a666b = _0x272277 >>> 0;
          var _0x358819 = _0x5bf535(_0x292deb);
          if (_0x34fd06(_0x358819, _0x3a666b, 24) && (_0x56d871(_0x358819, _0x3a666b + 8) | 0) === 0) {
            _0x710a3e.currentTransitionActivated = false;
          }
          var _0x18c91d = _0x34fd06(_0x358819, _0x3a666b, 24) ? _0x56d871(_0x358819, _0x3a666b + 16) : 0;
          var _0x408f64 = _0x2c21f6(_0x272277, _0x218c6e);
          if (_0x408f64 === 0) {
            _0x2ccde7("BeginRoutine_Complete");
            _0x710a3e.currentTransitionActivated = true;
            _0x358819 = _0x5bf535(_0x292deb);
            if (_0x34fd06(_0x358819, _0x3a666b, 24)) {
              if (!_0x18c91d) {
                _0x18c91d = _0x56d871(_0x358819, _0x3a666b + 16);
              }
              if (_0x34fd06(_0x358819, _0x18c91d, 24)) {
                _0x26595a(_0x292deb, _0x36acce, _0x18c91d, _0x28cfa3, "BeginRoutine_MoveNext_62658");
              }
            }
            _0x25d576("BeginRoutine_Complete");
            if (_0x710a3e.pendingAdditiveCleanup.length > 0) {
              _0x710a3e.pendingAdditiveCleanup.length = 0;
              setTimeout(function () {
                _0x25d576("Delayed_500ms");
              }, 500);
              setTimeout(function () {
                _0x25d576("Delayed_1500ms");
              }, 1500);
            }
          }
          return _0x408f64;
        };
      });
      _0x43fb51(_0x14f49b, function (_0x457f19) {
        return function (_0x219ad9, _0x515369) {
          _0x710a3e.beginSceneTransitionMoveNextCalls++;
          var _0x3d3978 = _0x219ad9 >>> 0;
          var _0x4461a1 = _0x5bf535(_0x292deb);
          if (_0x34fd06(_0x4461a1, _0x3d3978, 32)) {
            var _0x22b18f = _0x56d871(_0x4461a1, _0x3d3978 + 8) | 0;
            var _0x3ec426 = _0x56d871(_0x4461a1, _0x3d3978 + 16);
            if (_0x34fd06(_0x4461a1, _0x3ec426, _0x5c5746 + 4)) {
              _0x710a3e.gmPtr = _0x3ec426;
              if (_0x22b18f === 0) {
                _0x710a3e.currentTransitionActivated = false;
                var _0xf62cd0 = _0x2562ad(_0x292deb, _0x36acce, _0x4461a1, _0x3ec426);
                if (_0xf62cd0 && (_0x2ef5e6(_0x4461a1, _0xf62cd0) || _0x1b60b7(_0x4461a1, _0xf62cd0, _0x292deb, _0x36acce))) {
                  _0x710a3e.pendingOutgoingSceneLoad = _0xf62cd0;
                  if (!_0x710a3e.activeSceneLoadPtr) {
                    _0x710a3e.activeSceneLoadPtr = _0xf62cd0;
                  }
                }
              }
            }
            if (_0x22b18f === 0) {
              try {
                _0xe891ce(_0x292deb, _0x3d3978);
              } catch (_0x52a14d) {}
            }
          }
          return _0x457f19(_0x219ad9, _0x515369);
        };
      });
      _0x43fb51(_0x49faac, function (_0x28b89f) {
        return function (_0x3040d1, _0x526606) {
          _0x710a3e.activationCompleteCalls++;
          _0x710a3e.currentTransitionActivated = true;
          var _0x4aa54b = _0x3040d1 >>> 0;
          var _0x150b05 = _0x5bf535(_0x292deb);
          if (_0x34fd06(_0x150b05, _0x4aa54b, 28)) {
            var _0x998ab7 = _0x56d871(_0x150b05, _0x4aa54b + 16);
            var _0x5e1b9d = _0x56d871(_0x150b05, _0x4aa54b + 24);
            if (_0x34fd06(_0x150b05, _0x5e1b9d, _0x5c5746 + 4)) {
              _0x710a3e.gmPtr = _0x5e1b9d;
            }
            if (_0x998ab7 && (_0x2ef5e6(_0x150b05, _0x998ab7) || _0x1b60b7(_0x150b05, _0x998ab7, _0x292deb, _0x36acce))) {
              _0x710a3e.pendingOutgoingSceneLoad = _0x998ab7;
            }
          }
          var _0x198ee2 = _0x28b89f(_0x3040d1, _0x526606);
          if (_0x4dc0dd.paused) {
            var _0x1fc8da = _0x1583aa(true);
            var _0x7729ec = Object.keys(_0x1fc8da.found);
            for (var _0x39d172 = 0; _0x39d172 < _0x7729ec.length; _0x39d172++) {
              if (_0x4dc0dd.preActivateScenes[_0x7729ec[_0x39d172]] && !_0x4dc0dd.trackedOutgoingScenes[_0x7729ec[_0x39d172]]) {
                _0x4dc0dd.trackedOutgoingScenes[_0x7729ec[_0x39d172]] = true;
                _0x4dc0dd.trackedCount++;
              }
            }
            _0x4dc0dd.activationComplete = true;
            if (_0x4dc0dd.trackedCount <= 0) {
              _0x2ccde7("ActivationComplete_noUnload");
            }
          }
          return _0x198ee2;
        };
      });
      _0x43fb51(_0x2c3d70, function (_0x3008e8) {
        return function (_0x395439, _0x32f68d) {
          _0x710a3e.returnToMainMenuCalls++;
          var _0x10e22e = _0x5bf535(_0x292deb);
          var _0x3145b8 = _0x710a3e.gmPtr >>> 0;
          if (_0x34fd06(_0x10e22e, _0x395439 >>> 0, 24)) {
            var _0x222165 = _0x56d871(_0x10e22e, (_0x395439 >>> 0) + 16);
            if (_0x34fd06(_0x10e22e, _0x222165, _0x5c5746 + 4)) {
              _0x3145b8 = _0x222165;
              _0x710a3e.gmPtr = _0x222165;
            }
          }
          var _0x338387 = _0x3008e8(_0x395439, _0x32f68d);
          if ((_0x338387 | 0) === 0) {
            _0x2ccde7("ReturnToMainMenu_53156");
            _0x3d4ba3(_0x292deb, _0x36acce, _0x3145b8, "quit:ReturnToMainMenu_MoveNext_53156", false);
          }
          return _0x338387;
        };
      });
      _0x43fb51(_0x501133, function (_0x257670) {
        return function (_0x548292, _0x1aecae, _0x12eb7f, _0x48c98a, _0xcf5936, _0x1e42fc) {
          _0x710a3e.returnToMainMenuCalls++;
          var _0x2d3738 = _0x548292 >>> 0;
          var _0x3130ae = _0x5bf535(_0x292deb);
          if (_0x34fd06(_0x3130ae, _0x2d3738, _0x5c5746 + 4)) {
            _0x710a3e.gmPtr = _0x2d3738;
          }
          return _0x257670(_0x548292, _0x1aecae, _0x12eb7f, _0x48c98a, _0xcf5936, _0x1e42fc);
        };
      });
      _0x43fb51(_0x231896, function (_0x668a6d) {
        return function (_0x1ea0bd, _0x35675f) {
          var _0x14042e = _0x668a6d(_0x1ea0bd, _0x35675f);
          if ((_0x14042e | 0) === 0) {
            _0x2ccde7("QuitToMenu_61519");
            _0x3d4ba3(_0x292deb, _0x36acce, _0x710a3e.gmPtr, "quit:QuitToMenu_61519", true);
          }
          return _0x14042e;
        };
      });
      function _0x3916c7(_0x1c1a98) {
        return function (_0x597996) {
          return function (_0x355466, _0x4d1a21, _0x308b66, _0x1dbf15) {
            _0x710a3e.setLoadedGameDataCalls++;
            var _0x56a378 = _0x355466 >>> 0;
            var _0x32ea25 = _0x5bf535(_0x292deb);
            if (_0x34fd06(_0x32ea25, _0x56a378, _0x5c5746 + 4)) {
              _0x710a3e.gmPtr = _0x56a378;
              _0x3d4ba3(_0x292deb, _0x36acce, _0x56a378, "quit:SetLoadedGameData_" + _0x1c1a98, true);
            }
            return _0x597996(_0x355466, _0x4d1a21, _0x308b66, _0x1dbf15);
          };
        };
      }
      _0x43fb51(_0x4bb518, _0x3916c7("52891"));
      _0x43fb51(_0x31565f, _0x3916c7("38927"));
      _0x43fb51(_0x5b6ecd, function (_0xf74077) {
        return function (_0xbbc4b3, _0x55d267) {
          _0x710a3e.timePassesCheckCalls++;
          return _0xf74077(_0xbbc4b3, _0x55d267);
        };
      });
      _0x43fb51(_0x2bab4c, function (_0xb565a6) {
        return function (_0x303954, _0xa3f794, _0x4e2fb7, _0x3f24c8) {
          _0x710a3e.trackedReleaseCalls++;
          return _0xb565a6(_0x303954, _0xa3f794, _0x4e2fb7, _0x3f24c8);
        };
      });
      _0x43fb51(_0x449e08, function (_0x89d22a) {
        return function (_0x178359, _0x3595ca, _0x13b6d7) {
          _0x710a3e.trackedReleaseCalls++;
          _0x710a3e.onSceneUnloadedCalls++;
          if (_0xe2d954.enableGuardA && _0x710a3e.activeSceneLoadPtr !== 0 && _0x710a3e.pendingOutgoingSceneLoad === 0) {
            var _0x36c7b8 = _0x5bf535(_0x292deb);
            var _0x528e61 = _0x23019d(_0x292deb, _0x36acce) ? _0x4aedf1(_0x36c7b8, _0x710a3e.gmPtr) : 0;
            var _0xbe870d = _0x2562ad(_0x292deb, _0x36acce, _0x36c7b8, _0x710a3e.gmPtr);
            if (_0x710a3e.activeSceneLoadPtr !== _0x528e61 && _0x710a3e.activeSceneLoadPtr !== _0xbe870d) {
              _0x710a3e.pendingOutgoingSceneLoad = _0x710a3e.activeSceneLoadPtr;
            }
          }
          var _0x7dd5a6 = _0x89d22a(_0x178359, _0x3595ca, _0x13b6d7);
          _0x18237e(_0x3595ca >>> 0);
          return _0x7dd5a6;
        };
      });
      function _0x39d60d(_0x164086) {
        return function () {
          _0x710a3e.trackedReleaseCalls++;
          return _0x164086.apply(null, arguments);
        };
      }
      [_0x279878, _0x31695e, _0x2d1cd, _0x5e5319, _0x17decc, _0x2f8078, _0x44a673, _0x2d7b0e, _0x543ef2, _0x44bc0a, _0x9df9f7, _0x15e9b7].forEach(function (_0x2c0b54) {
        _0x43fb51(_0x2c0b54, _0x39d60d);
      });
      _0x43fb51(_0x20baf0, function (_0x532306) {
        return function (_0x563b39) {
          _0x710a3e.getRmCalls++;
          return _0x532306(_0x563b39);
        };
      });
      _0x43fb51(_0x4c92da, function (_0x527e5e) {
        return function (_0x17a908, _0x3b8342) {
          if (_0xe2d954.enableGuardC_ClampCameraNoise) {
            var _0x5b22a8 = _0x17a908 >>> 0;
            var _0x9fd2d4 = _0x5bf535(_0x292deb);
            if (_0x34fd06(_0x9fd2d4, _0x5b22a8, 88)) {
              var _0x4a9b71 = _0x56d871(_0x9fd2d4, _0x5b22a8 + _0x393f5d);
              var _0x2abde3 = _0x56d871(_0x9fd2d4, _0x5b22a8 + _0x2bd684);
              var _0x5714ee = (_0xe2d954.cameraNoisePlaceholderSize || 4) >>> 0;
              if (_0x4a9b71 > 16 || _0x2abde3 > 16) {
                _0x5ccbb0(_0x9fd2d4, _0x5b22a8 + _0x393f5d, _0x5714ee);
                _0x5ccbb0(_0x9fd2d4, _0x5b22a8 + _0x2bd684, _0x5714ee);
                _0x710a3e.cameraNoiseClampedCount++;
              }
            }
          }
          return _0x527e5e(_0x17a908, _0x3b8342);
        };
      });
      _0x43fb51(_0x83b34b, function (_0x43ab41) {
        return function (_0x8a8012, _0x534e1d, _0x3018b7, _0x2ed205, _0x2cf148, _0x2ae27c) {
          _0x710a3e.saveGameCalls++;
          if (_0xe2d954.enableGuardD_PreSaveRelease && _0x710a3e.pendingOutgoingSceneLoad !== 0) {
            var _0x388055 = _0x8a8012 >>> 0;
            var _0x47780b = _0x5bf535(_0x292deb);
            if (_0x34fd06(_0x47780b, _0x388055, _0x5c5746 + 4)) {
              _0x710a3e.gmPtr = _0x388055;
            }
            var _0x5cf978 = _0x23019d(_0x292deb, _0x36acce);
            var _0x2602bf = _0x5cf978 ? _0x4aedf1(_0x47780b, _0x710a3e.gmPtr) : 0;
            var _0xb8af32 = _0x2562ad(_0x292deb, _0x36acce, _0x47780b, _0x710a3e.gmPtr);
            var _0x51eb67 = (!_0x5cf978 || _0x710a3e.currentTransitionActivated) && _0x710a3e.pendingOutgoingSceneLoad !== _0x2602bf && _0x710a3e.pendingOutgoingSceneLoad !== _0xb8af32;
            if (_0x51eb67 && !_0x2962fb) {
              var _0x3420b2 = _0x710a3e.pendingOutgoingSceneLoad >>> 0;
              _0x710a3e.pendingOutgoingSceneLoad = 0;
              _0x13a3e4(_0x292deb, _0x36acce, _0x3420b2, "presave:pendingOutgoing_52884");
            }
          }
          return _0x43ab41(_0x8a8012, _0x534e1d, _0x3018b7, _0x2ed205, _0x2cf148, _0x2ae27c);
        };
      });
      function _0x53f32f(_0x28593e, _0x1f8bed) {
        if (!_0x34fd06(_0x28593e, _0x1f8bed, 72)) {
          return false;
        }
        if (_0x56d871(_0x28593e, _0x1f8bed + 8) === 0) {
          return false;
        }
        var _0x3caa4b = _0x4e72db(_0x28593e, _0x1f8bed);
        var _0x40ae50 = new Uint8Array(_0x28593e);
        var _0x4026d2 = _0x40ae50[_0x1f8bed + _0x189591] | 0;
        var _0x214648 = _0x40ae50[_0x1f8bed + _0x253be7] | 0;
        var _0x4751fe = _0x56d871(_0x28593e, _0x1f8bed + _0x4e317b);
        if (_0x4026d2 === 0 && _0x214648 !== 0 && _0x4751fe !== 0) {
          _0x40ae50[_0x1f8bed + _0x189591] = 1;
          _0x710a3e.additiveInFlightUnloadedCount++;
          if (_0x3caa4b && _0x710a3e.pendingAdditiveCleanup.length < 16) {
            _0x710a3e.pendingAdditiveCleanup.push(_0x3caa4b);
          }
          return true;
        }
        return false;
      }
      _0x43fb51(_0x4fec74, function (_0x19ca7a) {
        return function (_0xc451a1, _0x172e81, _0x42ab68) {
          _0x710a3e.additiveUnloadCalls++;
          if (_0xe2d954.enableGuardC_AdditiveInFlightUnload !== false) {
            var _0x454226 = _0x5bf535(_0x292deb);
            if (_0x454226) {
              _0x53f32f(_0x454226, _0x172e81 >>> 0);
            }
          }
          return _0x19ca7a(_0xc451a1, _0x172e81, _0x42ab68);
        };
      });
      _0x43fb51(_0x50cff3, function (_0x5a5e76) {
        return function (_0x3d1980, _0xd306a5, _0x213a17) {
          _0x710a3e.additiveUnloadCalls++;
          if (_0xe2d954.enableGuardC_AdditiveInFlightUnload !== false && _0x23019d(_0x292deb, _0x36acce)) {
            try {
              var _0x6247a2 = _0x3d1980 >>> 0;
              var _0x22875b = _0x5bf535(_0x292deb);
              var _0x497385 = _0x22875b ? _0x1e20a6(_0x22875b) : null;
              if (_0x497385 && _0x497385.cnt > 0) {
                var _0x55e2cc = 0;
                for (var _0x3eb264 = 0; _0x3eb264 < _0x497385.cnt; _0x3eb264++) {
                  _0x22875b = _0x5bf535(_0x292deb);
                  if (!_0x22875b) {
                    break;
                  }
                  var _0x2095bc = _0x56d871(_0x22875b, _0x497385.arr + 16 + _0x3eb264 * 4);
                  if (_0x34fd06(_0x22875b, _0x2095bc, 72)) {
                    _0x4e72db(_0x22875b, _0x2095bc);
                  }
                  if (!_0x34fd06(_0x22875b, _0x2095bc, 72) || _0x56d871(_0x22875b, _0x2095bc + 8) === 0) {
                    _0x710a3e.destroyedAdditivePruned++;
                    continue;
                  }
                  if (_0x55e2cc !== _0x3eb264) {
                    _0x5ccbb0(_0x22875b, _0x497385.arr + 16 + _0x55e2cc * 4, _0x2095bc);
                  }
                  _0x55e2cc++;
                  var _0x54c108 = _0x4c1242(_0x2095bc);
                  _0x22875b = _0x5bf535(_0x292deb);
                  if (_0x22875b && (_0x54c108 === _0x6247a2 || _0x54c108 === 0)) {
                    _0x53f32f(_0x22875b, _0x2095bc);
                  }
                }
                _0x22875b = _0x5bf535(_0x292deb);
                if (_0x22875b && _0x55e2cc !== _0x497385.cnt) {
                  for (var _0x42e561 = _0x55e2cc; _0x42e561 < _0x497385.cnt; _0x42e561++) {
                    _0x5ccbb0(_0x22875b, _0x497385.arr + 16 + _0x42e561 * 4, 0);
                  }
                  _0x5ccbb0(_0x22875b, _0x497385.lp + 12, _0x55e2cc);
                  _0x5ccbb0(_0x22875b, _0x497385.lp + 16, _0x56d871(_0x22875b, _0x497385.lp + 16) + 1 >>> 0);
                }
              }
            } catch (_0x503f10) {
              _0x4ec63f("additiveStatic30931: " + (_0x503f10 && _0x503f10.message ? _0x503f10.message : String(_0x503f10)));
            }
          }
          return _0x5a5e76(_0x3d1980, _0xd306a5, _0x213a17);
        };
      });
      if (!_0x4b71ab || _0x2c94cb !== 31 || _0x27f74d.length !== 31) {
        _0x4ec63f("install: all 31 hooks were not prepared");
        return false;
      }
      var _0x2581c4 = [];
      try {
        for (var _0x12d874 = 0; _0x12d874 < _0x27f74d.length; _0x12d874++) {
          if (_0x36acce.get(_0x27f74d[_0x12d874].slot) !== _0x27f74d[_0x12d874].before) {
            throw new Error("slot changed during preparation: " + _0x27f74d[_0x12d874].slot);
          }
        }
        for (var _0x57ddac = 0; _0x57ddac < _0x27f74d.length; _0x57ddac++) {
          _0x2581c4.push(_0x27f74d[_0x57ddac]);
          _0x36acce.set(_0x27f74d[_0x57ddac].slot, _0x27f74d[_0x57ddac].after);
          if (_0x36acce.get(_0x27f74d[_0x57ddac].slot) !== _0x27f74d[_0x57ddac].after) {
            throw new Error("table.set did not retain slot " + _0x27f74d[_0x57ddac].slot);
          }
        }
      } catch (_0x52c59f) {
        _0x4ec63f("install commit: " + (_0x52c59f && _0x52c59f.message ? _0x52c59f.message : String(_0x52c59f)));
        var _0x2711de = true;
        for (var _0x5534a5 = _0x2581c4.length - 1; _0x5534a5 >= 0; _0x5534a5--) {
          try {
            _0x36acce.set(_0x2581c4[_0x5534a5].slot, _0x2581c4[_0x5534a5].before);
            if (_0x36acce.get(_0x2581c4[_0x5534a5].slot) !== _0x2581c4[_0x5534a5].before) {
              _0x2711de = false;
            }
          } catch (_0x4f836f) {
            _0x2711de = false;
            _0x4ec63f("install rollback(" + _0x2581c4[_0x5534a5].slot + "): " + (_0x4f836f && _0x4f836f.message ? _0x4f836f.message : String(_0x4f836f)));
          }
        }
        if (!_0x2711de) {
          _0x710a3e.rollbackFailed = true;
        }
        return false;
      }
      _0x710a3e.originals = {};
      _0x710a3e.wrappedSlots = {};
      _0x710a3e.hookedSlots = [];
      for (var _0x34942b = 0; _0x34942b < _0x27f74d.length; _0x34942b++) {
        _0x710a3e.originals[_0x27f74d[_0x34942b].slot] = _0x27f74d[_0x34942b].before;
        _0x710a3e.wrappedSlots[_0x27f74d[_0x34942b].slot] = true;
        _0x710a3e.hookedSlots.push(_0x27f74d[_0x34942b].slot);
      }
      _0x710a3e.lastTable = _0x36acce;
      _0x710a3e.lastModule = _0x292deb;
      _0x710a3e._sweepOrphans = _0x25d576;
      _0x710a3e.installed = _0x710a3e.hookedSlots.length === 31;
      if (_0x710a3e.installed) {
        _0x710a3e.installTimestamp = Date.now();
        if (_0x23019d(_0x292deb, _0x36acce)) {
          (function _0x340785() {
            var _0x543992 = [];
            function _0x2ddf45(_0xae070a, _0x51123d) {
              try {
                if (typeof _0x36acce.length === "number" && _0xae070a >= _0x36acce.length || typeof _0x36acce.get(_0xae070a) !== "function") {
                  return;
                }
                if (_0x1f73c1(_0x36acce, _0xae070a, _0x51123d, null, null, _0x543992)) {
                  var _0x17f439 = _0x543992[_0x543992.length - 1];
                  _0x36acce.set(_0x17f439.slot, _0x17f439.after);
                  if (_0x36acce.get(_0x17f439.slot) === _0x17f439.after) {
                    _0x710a3e.optionalHooksInstalled.push(_0x17f439.slot);
                    return true;
                  }
                }
              } catch (_0x571b6d) {
                _0x4ec63f("optHook(" + _0xae070a + "): " + (_0x571b6d && _0x571b6d.message ? _0x571b6d.message : String(_0x571b6d)));
              }
              return false;
            }
            function _0x33de8e(_0x1922e7, _0x2790ff) {
              var _0x4fc47c = _0x1e20a6(_0x1922e7);
              if (!_0x4fc47c || _0x4fc47c.cnt <= 0) {
                return false;
              }
              for (var _0x3f1fba = 0; _0x3f1fba < _0x4fc47c.cnt; _0x3f1fba++) {
                if (_0x56d871(_0x1922e7, _0x4fc47c.arr + 16 + _0x3f1fba * 4) === _0x2790ff) {
                  return true;
                }
              }
              return false;
            }
            _0x2ddf45(62466, function (_0x379d19) {
              return function (_0x3d81c1, _0x425779) {
                _0x710a3e.salcOnDisableCalls++;
                if (_0xe2d954.enableGuardC_AdditiveInFlightUnload !== false) {
                  var _0x2af1f8 = _0x5bf535(_0x292deb);
                  var _0x4d17dc = _0x3d81c1 >>> 0;
                  if (_0x2af1f8) {
                    if (_0x34fd06(_0x2af1f8, _0x4d17dc, 72)) {
                      _0x4e72db(_0x2af1f8, _0x4d17dc);
                    }
                    if (_0x33de8e(_0x2af1f8, _0x4d17dc)) {
                      _0x53f32f(_0x2af1f8, _0x4d17dc);
                    }
                  }
                }
                return _0x379d19(_0x3d81c1, _0x425779);
              };
            });
            _0x2ddf45(62482, function (_0x3255a4) {
              return function (_0x2aee8d, _0x490850) {
                _0x710a3e.salcLoadRoutineCalls++;
                var _0x57f046 = _0x2aee8d >>> 0;
                var _0x11138c = _0x5bf535(_0x292deb);
                var _0x428dc1 = _0x34fd06(_0x11138c, _0x57f046, 20) ? _0x56d871(_0x11138c, _0x57f046 + 16) : 0;
                if (_0x428dc1 && _0x34fd06(_0x11138c, _0x428dc1, 72)) {
                  _0x4e72db(_0x11138c, _0x428dc1);
                }
                var _0x5086a9 = _0x3255a4(_0x2aee8d, _0x490850);
                if ((_0x5086a9 | 0) === 0 && _0x428dc1) {
                  _0x11138c = _0x5bf535(_0x292deb);
                  var _0x47a861 = !_0x34fd06(_0x11138c, _0x428dc1, 72) || _0x56d871(_0x11138c, _0x428dc1 + 8) === 0;
                  var _0x279bbe = _0x47a861;
                  if (!_0x279bbe) {
                    try {
                      var _0x21dba3 = _0x36acce.get(118915);
                      var _0x3b42db = typeof _0x21dba3 === "function" ? _0x21dba3(0) >>> 0 : 0;
                      var _0x583340 = _0x4c1242(_0x428dc1);
                      if (_0x3b42db && _0x583340 && _0x583340 !== _0x3b42db) {
                        _0x279bbe = true;
                      }
                    } catch (_0x187352) {}
                  }
                  if (_0x279bbe && !_0x4dc0dd.paused) {
                    _0x710a3e.salcLateOrphanSweeps++;
                    _0x25d576("LoadRoutine_LateComplete");
                  }
                }
                return _0x5086a9;
              };
            });
            var _0x48109c = 11032780;
            var _0x14bb3f = false;
            var _0x48e418 = 0;
            function _0x30ad61() {
              if (_0x14bb3f) {
                return true;
              }
              try {
                var _0xe8289c = _0x5bf535(_0x292deb);
                if (!_0x34fd06(_0xe8289c, _0x48109c, 4)) {
                  return false;
                }
                var _0x514fa7 = _0x56d871(_0xe8289c, _0x48109c);
                if (!_0x514fa7) {
                  var _0x4bcfd3 = _0x36acce.get(114900);
                  if (typeof _0x4bcfd3 === "function") {
                    _0x4bcfd3(0);
                  }
                  _0xe8289c = _0x5bf535(_0x292deb);
                  _0x514fa7 = _0x34fd06(_0xe8289c, _0x48109c, 4) ? _0x56d871(_0xe8289c, _0x48109c) : 0;
                }
                if (!_0x514fa7 || typeof _0x36acce.length === "number" && _0x514fa7 >= _0x36acce.length) {
                  return false;
                }
                var _0x1b6d16 = _0x36acce.get(_0x514fa7);
                if (typeof _0x1b6d16 !== "function") {
                  return false;
                }
                var _0x427af3 = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 127, 2, 7, 1, 1, 101, 1, 102, 0, 0, 3, 2, 1, 0, 7, 5, 1, 1, 116, 0, 1, 10, 6, 1, 4, 0, 16, 0, 11]);
                var _0x2429f8 = new WebAssembly.Instance(new WebAssembly.Module(_0x427af3), {
                  e: {
                    f: function () {
                      var _0x246795 = _0x1b6d16() | 0;
                      if (_0x48e418 > 0 && _0x246795 === 17) {
                        _0x710a3e.gamepadPlatformScopeHits++;
                        return 2;
                      }
                      return _0x246795;
                    }
                  }
                }).exports.t;
                _0x36acce.set(_0x514fa7, _0x2429f8);
                if (_0x36acce.get(_0x514fa7) === _0x2429f8) {
                  _0x14bb3f = true;
                  _0x710a3e.optionalHooksInstalled.push(_0x514fa7);
                  return true;
                }
              } catch (_0x164962) {
                _0x4ec63f("platformIcall: " + (_0x164962 && _0x164962.message ? _0x164962.message : String(_0x164962)));
              }
              return false;
            }
            function _0xd72806(_0x521a82) {
              return function (_0x3f2077, _0x266bc5, _0x2a7eee) {
                _0x30ad61();
                _0x48e418++;
                try {
                  return _0x521a82(_0x3f2077, _0x266bc5, _0x2a7eee);
                } finally {
                  _0x48e418--;
                }
              };
            }
            function _0x47f1fa(_0x345dcd) {
              return function (_0x23965f, _0x416fb4) {
                _0x30ad61();
                _0x48e418++;
                try {
                  return _0x345dcd(_0x23965f, _0x416fb4);
                } finally {
                  _0x48e418--;
                }
              };
            }
            _0x2ddf45(56207, _0xd72806);
            _0x2ddf45(56208, _0xd72806);
            _0x2ddf45(56195, _0x47f1fa);
            _0x2ddf45(66302, _0x47f1fa);
            var _0x277006 = _0x56e0b8.__ssTk2dMeshLeakFix1004 = _0x56e0b8.__ssTk2dMeshLeakFix1004 || {
              installed: false,
              hookedSlots: [],
              awakePreDestroyed: 0,
              hideFlagsCleared: 0,
              errors: []
            };
            function _0x1ba8c6(_0xe097d6) {
              var _0x1a4fbf = _0xe097d6 >>> 0;
              if (!_0x1a4fbf) {
                return;
              }
              var _0x216915 = _0x5bf535(_0x292deb);
              if (!_0x34fd06(_0x216915, _0x1a4fbf, 12)) {
                return;
              }
              if (_0x56d871(_0x216915, _0x1a4fbf + 8 >>> 0) === 0) {
                return;
              }
              var _0x2f76f1 = _0x36acce.get(118390);
              if (typeof _0x2f76f1 === "function") {
                _0x2f76f1(_0x1a4fbf | 0, 20, 0);
                _0x277006.hideFlagsCleared++;
              }
            }
            function _0x5f0191(_0x46115e) {
              return function (_0x42a6dd, _0x29ff9b) {
                var _0x2db6aa = _0x42a6dd >>> 0;
                var _0x3ca2d6 = 0;
                try {
                  var _0x403377 = _0x5bf535(_0x292deb);
                  if (_0x2db6aa && _0x34fd06(_0x403377, _0x2db6aa + 96 >>> 0, 4)) {
                    _0x3ca2d6 = _0x56d871(_0x403377, _0x2db6aa + 96 >>> 0);
                  }
                } catch (_0x348cde) {
                  if (_0x277006.errors.length < 32) {
                    _0x277006.errors.push("awakePre: " + String(_0x348cde));
                  }
                }
                _0x46115e(_0x42a6dd, _0x29ff9b);
                try {
                  var _0x4267ef = _0x5bf535(_0x292deb);
                  if (_0x2db6aa && _0x34fd06(_0x4267ef, _0x2db6aa + 96 >>> 0, 4)) {
                    var _0x32da67 = _0x56d871(_0x4267ef, _0x2db6aa + 96 >>> 0);
                    if (_0x3ca2d6 && _0x3ca2d6 !== _0x32da67 && _0x34fd06(_0x4267ef, _0x3ca2d6, 12) && _0x56d871(_0x4267ef, _0x3ca2d6 + 8 >>> 0) !== 0) {
                      var _0x490523 = _0x36acce.get(29784);
                      if (typeof _0x490523 === "function") {
                        _0x490523(_0x3ca2d6 | 0, 0);
                        _0x277006.awakePreDestroyed++;
                      }
                    }
                    _0x1ba8c6(_0x32da67);
                  }
                } catch (_0x1e822a) {
                  if (_0x277006.errors.length < 32) {
                    _0x277006.errors.push("awakePost: " + String(_0x1e822a));
                  }
                }
              };
            }
            function _0x5e5b9d(_0x169663) {
              return function (_0x55982a, _0x17f771) {
                var _0xb2bd23 = _0x55982a >>> 0;
                var _0x44b095 = 0;
                try {
                  var _0x427178 = _0x5bf535(_0x292deb);
                  if (_0xb2bd23 && _0x34fd06(_0x427178, _0xb2bd23 + 96 >>> 0, 4)) {
                    _0x44b095 = _0x56d871(_0x427178, _0xb2bd23 + 96 >>> 0);
                  }
                } catch (_0x5a6358) {}
                _0x169663(_0x55982a, _0x17f771);
                try {
                  var _0x3643da = _0x5bf535(_0x292deb);
                  if (_0xb2bd23 && _0x34fd06(_0x3643da, _0xb2bd23 + 96 >>> 0, 4)) {
                    var _0x516f3f = _0x56d871(_0x3643da, _0xb2bd23 + 96 >>> 0);
                    if (_0x516f3f && _0x516f3f !== _0x44b095) {
                      _0x1ba8c6(_0x516f3f);
                    }
                  }
                } catch (_0x4bd1b2) {
                  if (_0x277006.errors.length < 32) {
                    _0x277006.errors.push("buildPost: " + String(_0x4bd1b2));
                  }
                }
              };
            }
            var _0xb32b4 = [112389, 112334, 112368, 112667];
            var _0xc03a51 = [112394, 112338, 112375, 112670];
            for (var _0x489729 = 0; _0x489729 < _0xb32b4.length; _0x489729++) {
              if (_0x2ddf45(_0xb32b4[_0x489729], _0x5f0191)) {
                _0x277006.hookedSlots.push(_0xb32b4[_0x489729]);
              }
            }
            for (var _0x316d7f = 0; _0x316d7f < _0xc03a51.length; _0x316d7f++) {
              if (_0x2ddf45(_0xc03a51[_0x316d7f], _0x5e5b9d)) {
                _0x277006.hookedSlots.push(_0xc03a51[_0x316d7f]);
              }
            }
            _0x277006.installed = _0x277006.hookedSlots.length === 8;
            var _0x1763e2 = _0x56e0b8.__ssCrestSwitchGuard1004 = _0x56e0b8.__ssCrestSwitchGuard1004 || {
              installed: false,
              paneEndCalls: 0,
              teardownsApplied: 0,
              coroutinesStopped: 0,
              crestsReverted: 0,
              errors: []
            };
            if (_0x2ddf45(57380, function (_0x12904b) {
              return function (_0x75124, _0x4a7498) {
                var _0x36650d = _0x75124 >>> 0;
                var _0x594de7 = false;
                _0x1763e2.paneEndCalls++;
                try {
                  var _0x339b3c = _0x5bf535(_0x292deb);
                  if (_0x36650d && _0x34fd06(_0x339b3c, _0x36650d, 296)) {
                    var _0x35e557 = new Uint8Array(_0x339b3c);
                    var _0x495267 = _0x35e557[_0x36650d + 284 >>> 0] !== 0;
                    var _0x391df1 = _0x56d871(_0x339b3c, _0x36650d + 232 >>> 0);
                    var _0x1c240a = _0x56d871(_0x339b3c, _0x36650d + 228 >>> 0);
                    var _0x2e03db = _0x56d871(_0x339b3c, _0x36650d + 236 >>> 0);
                    var _0x1d37c7 = _0x56d871(_0x339b3c, _0x36650d + 280 >>> 0);
                    var _0x3d96b5 = _0x56d871(_0x339b3c, _0x36650d + 264 >>> 0);
                    var _0x48c850 = _0x495267 || _0x391df1 !== 0 || _0x1c240a !== 0 || _0x2e03db !== 0 || _0x1d37c7 !== 0;
                    _0x594de7 = true;
                    _0x12904b(_0x75124, _0x4a7498);
                    if (_0x48c850) {
                      _0x1763e2.teardownsApplied++;
                      var _0x3e5206 = _0x36acce.get(30371);
                      var _0x6d4e1a = [232, 228, 236];
                      for (var _0x2634d8 = 0; _0x2634d8 < _0x6d4e1a.length; _0x2634d8++) {
                        var _0x34fded = _0x5bf535(_0x292deb);
                        var _0x386591 = _0x56d871(_0x34fded, _0x36650d + _0x6d4e1a[_0x2634d8] >>> 0);
                        if (_0x386591) {
                          if (typeof _0x3e5206 === "function") {
                            _0x3e5206(_0x36650d | 0, _0x386591 | 0, 0);
                            _0x1763e2.coroutinesStopped++;
                          }
                          _0x5ccbb0(_0x5bf535(_0x292deb), _0x36650d + _0x6d4e1a[_0x2634d8] >>> 0, 0);
                        }
                      }
                      var _0x13bd88 = _0x5bf535(_0x292deb);
                      var _0x33fba6 = new Uint8Array(_0x13bd88);
                      _0x5ccbb0(_0x13bd88, _0x36650d + 240 >>> 0, 0);
                      _0x5ccbb0(_0x13bd88, _0x36650d + 280 >>> 0, 0);
                      _0x33fba6[_0x36650d + 284 >>> 0] = 0;
                      _0x33fba6[_0x36650d + 272 >>> 0] = 0;
                      _0x33fba6[_0x36650d + 273 >>> 0] = 0;
                      if (_0x495267 && _0x1d37c7 && _0x34fd06(_0x13bd88, _0x1d37c7, 12) && _0x56d871(_0x13bd88, _0x1d37c7 + 8 >>> 0) !== 0) {
                        var _0x2687c7 = _0x36acce.get(57365);
                        if (typeof _0x2687c7 === "function") {
                          _0x2687c7(_0x36650d | 0, _0x1d37c7 | 0, 0, 1, 0);
                          _0x1763e2.crestsReverted++;
                        }
                      }
                      var _0x435ef2 = _0x36acce.get(57367);
                      if (typeof _0x435ef2 === "function") {
                        _0x435ef2(_0x36650d | 0, 0, 0);
                      }
                      var _0x27e230 = _0x5bf535(_0x292deb);
                      if (_0x3d96b5 && _0x34fd06(_0x27e230, _0x3d96b5, 12) && _0x56d871(_0x27e230, _0x3d96b5 + 8 >>> 0) !== 0) {
                        var _0x403f77 = _0x36acce.get(56944);
                        if (typeof _0x403f77 === "function") {
                          _0x403f77(_0x3d96b5 | 0, 0, 0);
                        }
                      }
                    }
                    return;
                  }
                } catch (_0x7a6fc5) {
                  if (_0x1763e2.errors.length < 32) {
                    _0x1763e2.errors.push(String(_0x7a6fc5));
                  }
                }
                if (!_0x594de7) {
                  _0x12904b(_0x75124, _0x4a7498);
                }
              };
            })) {
              _0x1763e2.installed = true;
            }
            if (_0x2ddf45(62714, function () {
              return function () {
                _0x46f683.scenePreloaderShortCircuits++;
                return 0;
              };
            })) {
              _0x46f683.scenePreloaderInstalled = true;
            }
            var _0x39299c = _0x2ddf45(52974, function (_0x39d2f7) {
              return function (_0x340264, _0x110608) {
                _0x2ccde7("FinishAction");
                return _0x39d2f7(_0x340264, _0x110608);
              };
            });
            var _0x43754d = _0x39299c ? _0x2ddf45(52976, function (_0xe3557d) {
              return function (_0x59ca3d, _0x3a53e8) {
                _0x4c8fef("WillActivate");
                return _0xe3557d(_0x59ca3d, _0x3a53e8);
              };
            }) : false;
            _0x46f683.physics2dGuardInstalled = Boolean(_0x43754d && _0x39299c);
          })();
        }
      }
      return _0x710a3e.installed;
    } catch (_0x2a5718) {
      _0x4ec63f("install: " + (_0x2a5718 && _0x2a5718.message ? _0x2a5718.message : String(_0x2a5718)));
      return false;
    } finally {
      _0x710a3e.installing = false;
    }
  }
  function _0x1f7a29() {
    var _0x49b48d = null;
    try {
      if (_0x710a3e.oqm851 && typeof _0x710a3e.oqm851.getReport === "function") {
        _0x49b48d = _0x710a3e.oqm851.getReport();
      }
    } catch (_0x2ca248) {}
    return {
      version: _0x710a3e.version,
      installed: _0x710a3e.installed,
      oqm851Installed: _0x710a3e.oqm851Installed,
      oqm851: _0x49b48d,
      hookedSlots: _0x710a3e.hookedSlots.slice(),
      wrappedSlots: Object.keys(_0x710a3e.wrappedSlots).map(Number),
      synthSkipped: _0x710a3e.synthSkipped.slice(),
      gmPtr: _0x710a3e.gmPtr,
      rmPtr: _0x710a3e.rmPtr,
      activeSceneLoadPtr: _0x710a3e.activeSceneLoadPtr,
      pendingOutgoingSceneLoad: _0x710a3e.pendingOutgoingSceneLoad,
      releasedCount: _0x710a3e.releasedCount,
      releaseFailedCount: _0x710a3e.releaseFailedCount,
      gateSaveBridges: Object.assign({}, _0x710a3e.gateSaveBridges),
      gateSaveReads: _0x710a3e.gateSaveReads.slice(),
      abiReleases: _0x710a3e.abiReleases,
      c64Releases: _0x710a3e.c64Releases,
      transitionReleaseCount: _0x710a3e.transitionReleaseCount,
      quitReleaseCount: _0x710a3e.quitReleaseCount,
      preSaveReleaseCount: _0x710a3e.preSaveReleaseCount,
      cameraNoiseClampedCount: _0x710a3e.cameraNoiseClampedCount,
      unloadSceneCalls: _0x710a3e.unloadSceneCalls,
      onSceneUnloadedCalls: _0x710a3e.onSceneUnloadedCalls,
      beginRoutineMoveNextCalls: _0x710a3e.beginRoutineMoveNextCalls,
      beginSceneTransitionMoveNextCalls: _0x710a3e.beginSceneTransitionMoveNextCalls,
      activationCompleteCalls: _0x710a3e.activationCompleteCalls,
      recordEndTimeCalls: _0x710a3e.recordEndTimeCalls,
      isClearMemoryCalls: _0x710a3e.isClearMemoryCalls,
      returnToMainMenuCalls: _0x710a3e.returnToMainMenuCalls,
      setLoadedGameDataCalls: _0x710a3e.setLoadedGameDataCalls,
      timePassesCheckCalls: _0x710a3e.timePassesCheckCalls,
      saveGameCalls: _0x710a3e.saveGameCalls,
      additiveUnloadCalls: _0x710a3e.additiveUnloadCalls,
      additiveInFlightUnloadedCount: _0x710a3e.additiveInFlightUnloadedCount,
      currentTransitionActivated: _0x710a3e.currentTransitionActivated,
      preFetchReleasesDeferred: _0x710a3e.preFetchReleasesDeferred,
      destroyedAdditivePruned: _0x710a3e.destroyedAdditivePruned,
      orphanScenesUnloaded: _0x710a3e.orphanScenesUnloaded.slice(),
      salcOnDisableCalls: _0x710a3e.salcOnDisableCalls,
      salcLoadRoutineCalls: _0x710a3e.salcLoadRoutineCalls,
      salcLateOrphanSweeps: _0x710a3e.salcLateOrphanSweeps,
      gamepadPlatformScopeHits: _0x710a3e.gamepadPlatformScopeHits,
      optionalHooksInstalled: _0x710a3e.optionalHooksInstalled.slice(),
      getRmCalls: _0x710a3e.getRmCalls,
      trackedReleaseCalls: _0x710a3e.trackedReleaseCalls,
      skippedNullCount: _0x710a3e.skippedNullCount,
      skippedSameHandleCount: _0x710a3e.skippedSameHandleCount,
      typeErrors: _0x710a3e.typeErrors,
      loaderStats: _0x710a3e.loaderStats,
      rollbackFailed: _0x710a3e.rollbackFailed,
      errors: _0x710a3e.errors.slice(),
      releaseLog: _0x710a3e.releaseLog.slice()
    };
  }
  var _0x23cc56 = {
    version: _0x9ddb44,
    config: _0xe2d954,
    state: _0x710a3e,
    sigMap: _0x3fda0a,
    install: _0x1ab5d8,
    releaseSceneLoadHandle: _0x13a3e4,
    handleTransitionComplete: _0x26595a,
    handleQuitToMenu: _0x3d4ba3,
    getReport: _0x1f7a29,
    getStatus: function () {
      var _0x255326 = _0x1f7a29();
      return {
        version: _0x255326.version,
        installed: _0x255326.installed,
        gmPtr: _0x255326.gmPtr,
        rmPtr: _0x255326.rmPtr,
        activeSceneLoadPtr: _0x255326.activeSceneLoadPtr,
        pendingOutgoingSceneLoad: _0x255326.pendingOutgoingSceneLoad,
        releasedCount: _0x255326.releasedCount,
        releaseFailedCount: _0x255326.releaseFailedCount,
        gateSaveBridges: _0x255326.gateSaveBridges,
        gateSaveReads: _0x255326.gateSaveReads,
        abiReleases: _0x255326.abiReleases,
        c64Releases: _0x255326.c64Releases,
        transitionReleaseCount: _0x255326.transitionReleaseCount,
        quitReleaseCount: _0x255326.quitReleaseCount,
        preSaveReleaseCount: _0x255326.preSaveReleaseCount,
        cameraNoiseClampedCount: _0x255326.cameraNoiseClampedCount,
        unloadSceneCalls: _0x255326.unloadSceneCalls,
        onSceneUnloadedCalls: _0x255326.onSceneUnloadedCalls,
        beginRoutineMoveNextCalls: _0x255326.beginRoutineMoveNextCalls,
        beginSceneTransitionMoveNextCalls: _0x255326.beginSceneTransitionMoveNextCalls,
        activationCompleteCalls: _0x255326.activationCompleteCalls,
        recordEndTimeCalls: _0x255326.recordEndTimeCalls,
        isClearMemoryCalls: _0x255326.isClearMemoryCalls,
        returnToMainMenuCalls: _0x255326.returnToMainMenuCalls,
        saveGameCalls: _0x255326.saveGameCalls,
        additiveUnloadCalls: _0x255326.additiveUnloadCalls,
        additiveInFlightUnloadedCount: _0x255326.additiveInFlightUnloadedCount,
        typeErrors: _0x255326.typeErrors,
        loaderStats: _0x255326.loaderStats,
        errors: _0x255326.errors,
        rollbackFailed: _0x255326.rollbackFailed
      };
    }
  };
  _0x23cc56.hardenedVersion = _0x9ddb44;
  _0x56e0b8.__ssOomHarness886 = _0x23cc56;
  _0x56e0b8.__ssOomHarness876 = _0x23cc56;
  _0x56e0b8.__ssOomHarness933 = _0x23cc56;
  _0x56e0b8.__ssOomHarness948 = _0x23cc56;
  _0x56e0b8.__ssOomHarness954 = _0x23cc56;
  _0x56e0b8.__ssOom851 = _0x23cc56;
  _0x56e0b8.__ssOomPatch954 = _0x56e0b8.__ssOomPatch948 = _0x56e0b8.__ssOomPatch933 = _0x56e0b8.__ssOomPatch886 = {
    version: _0x9ddb44,
    hardenedVersion: _0x9ddb44,
    config: _0xe2d954,
    stats: _0x710a3e,
    install: _0x1ab5d8,
    getStatus: function () {
      return _0x23cc56.getStatus();
    }
  };
  _0x56e0b8.__ssOomStatus886 = _0x56e0b8.__ssOomStatus876 = _0x56e0b8.__ssOomStatus933 = _0x56e0b8.__ssOomStatus948 = _0x56e0b8.__ssOomStatus954 = function () {
    return _0x23cc56.getStatus();
  };
  function _0x647242() {
    try {
      if (typeof createUnityInstance !== "function" || createUnityInstance.__ssWrapped886) {
        return false;
      }
      var _0xeaa96d = createUnityInstance;
      function _0x27a9a1(_0x56db24, _0x37c3a9, _0x4cddea) {
        var _0x5b1af3 = _0xeaa96d.call(this, _0x56db24, _0x37c3a9, _0x4cddea);
        if (_0x5b1af3 && typeof _0x5b1af3.then === "function") {
          return _0x5b1af3.then(function (_0x107f8e) {
            try {
              if (_0x37c3a9 && _0x37c3a9.wasmBinary) {
                _0x37c3a9.wasmBinary = null;
              }
              if (_0x107f8e && _0x107f8e.Module) {
                if (_0x107f8e.Module.wasmBinary) {
                  _0x107f8e.Module.wasmBinary = null;
                }
                _0x710a3e.loaderStats.wasmBinaryCleared = true;
                _0x1ab5d8(_0x107f8e.Module);
              }
            } catch (_0x4facb5) {}
            return _0x107f8e;
          });
        }
        return _0x5b1af3;
      }
      _0x27a9a1.__ssWrapped886 = true;
      _0x27a9a1.__ssWrapped876 = true;
      _0x27a9a1.__ssWrapped919 = true;
      createUnityInstance = _0x27a9a1;
      return true;
    } catch (_0x43d77a) {
      return false;
    }
  }
  try {
    _0x647242();
  } catch (_0x5e7d05) {}
  try {
    if (typeof window === "undefined" && (_0x56e0b8.Module || _0x56e0b8.unityInstance && _0x56e0b8.unityInstance.Module)) {
      try {
        _0x1ab5d8(_0x56e0b8.unityInstance && _0x56e0b8.unityInstance.Module || _0x56e0b8.Module);
      } catch (_0x616fff) {}
    }
    var _0x3d9e1a = 0;
    var _0x44806a = typeof window === "undefined" ? null : setInterval(function () {
      _0x3d9e1a++;
      try {
        if (!_0x710a3e.installed && !_0x710a3e.rollbackFailed) {
          _0x647242();
          var _0x5e1552 = _0x56e0b8.unityInstance || null;
          var _0x33b2fe = _0x5e1552 && _0x5e1552.Module ? _0x5e1552.Module : _0x56e0b8.Module || null;
          if (_0x33b2fe) {
            _0x1ab5d8(_0x33b2fe);
          }
        }
      } catch (_0x5deaaa) {}
      if (_0x710a3e.installed || _0x710a3e.rollbackFailed || _0x3d9e1a > 600) {
        try {
          clearInterval(_0x44806a);
        } catch (_0x1a83d8) {}
      }
    }, 500);
  } catch (_0x2e1020) {}
})(typeof window !== "undefined" ? window : typeof globalThis !== "undefined" ? globalThis : this);
(function (_0x1e19fa) {
  if (_0x1e19fa.__ssPostfx905Loaded || _0x1e19fa.__postfxRestored905 && typeof _0x1e19fa.__postfxRestored905.install === "function") {
    return;
  }
  _0x1e19fa.__ssPostfx905Loaded = true;
  (function () {
    'use strict';

    function _0x357abb(_0xc3e85c) {
      var _0x5f410f = 0;
      var _0x175011 = 0;
      var _0x22ff88 = 0;
      function _0x1408f0(_0x3d5091) {
        if (!_0x3d5091) {
          return {
            desc: _0x3d5091,
            n: 0
          };
        }
        var _0x1fe7c7 = _0x3d5091.entries;
        if (!_0x1fe7c7) {
          return {
            desc: _0x3d5091,
            n: 0
          };
        }
        var _0x5bcd70 = Array.from(_0x1fe7c7);
        var _0x37e849 = 0;
        var _0x45ebed = _0x5bcd70.map(function (_0x2660e7) {
          if (!_0x2660e7) {
            return _0x2660e7;
          }
          try {
            if (_0x2660e7.buffer || typeof _0x2660e7.visibility === "number") {
              var _0x4bbf89 = (_0x2660e7.visibility || 0) | 3;
              if (_0x4bbf89 !== _0x2660e7.visibility) {
                var _0x197b4c = Object.assign({}, _0x2660e7, {
                  visibility: _0x4bbf89
                });
                _0x37e849++;
                return _0x197b4c;
              }
            }
          } catch (_0x4bf68f) {}
          return _0x2660e7;
        });
        var _0x17bbad = _0x3d5091;
        _0x3d5091 = {};
        Reflect.ownKeys(Object(_0x17bbad)).forEach(function (_0x2ad23e) {
          if (_0x2ad23e === "entries") {
            return;
          }
          var _0x3c5eca = Object.getOwnPropertyDescriptor(_0x17bbad, _0x2ad23e);
          if (_0x3c5eca && _0x3c5eca.enumerable) {
            Object.defineProperty(_0x3d5091, _0x2ad23e, {
              configurable: true,
              enumerable: true,
              writable: true,
              value: _0x17bbad[_0x2ad23e]
            });
          }
        });
        if (!_0x37e849) {
          return {
            desc: Object.assign({}, _0x3d5091, {
              entries: _0x5bcd70
            }),
            n: 0
          };
        }
        return {
          desc: Object.assign({}, _0x3d5091, {
            entries: _0x45ebed
          }),
          n: _0x37e849
        };
      }
      function _0x161f00(_0x12bc4d) {
        return function (_0x386844) {
          _0x22ff88++;
          try {
            var _0x1e4979 = _0x1408f0(_0x386844);
            if (_0x1e4979.n > 0) {
              _0x5f410f++;
              _0x175011 += _0x1e4979.n;
            }
            _0x386844 = _0x1e4979.desc;
          } finally {
            try {
              _0xc3e85c.bglCalls = _0x22ff88;
              _0xc3e85c.bglPatchedCount = _0x5f410f;
              _0xc3e85c.bglEntriesWidened = _0x175011;
            } catch (_0x4fa61b) {}
          }
          return _0x12bc4d.call(this, _0x386844);
        };
      }
      var _0x3a209f = false;
      try {
        if (typeof GPUDevice !== "undefined" && GPUDevice.prototype && GPUDevice.prototype.createBindGroupLayout) {
          if (!GPUDevice.prototype.__bglVis905) {
            GPUDevice.prototype.createBindGroupLayout = _0x161f00(GPUDevice.prototype.createBindGroupLayout);
            GPUDevice.prototype.__bglVis905 = true;
          }
          _0x3a209f = true;
        }
      } catch (_0x478975) {}
      try {
        if (typeof GPUAdapter !== "undefined" && GPUAdapter.prototype && GPUAdapter.prototype.requestDevice && !GPUAdapter.prototype.__bglVis905RD) {
          var _0x3820ea = GPUAdapter.prototype.requestDevice;
          GPUAdapter.prototype.requestDevice = function () {
            return Promise.resolve(_0x3820ea.apply(this, arguments)).then(function (_0x44131c) {
              try {
                if (_0x44131c && !_0x44131c.__bglVis905Inst && _0x44131c.createBindGroupLayout) {
                  _0x44131c.createBindGroupLayout = _0x161f00(_0x44131c.createBindGroupLayout.bind(_0x44131c));
                  _0x44131c.__bglVis905Inst = true;
                }
              } catch (_0x381944) {}
              return _0x44131c;
            });
          };
          GPUAdapter.prototype.__bglVis905RD = true;
          _0x3a209f = true;
        }
      } catch (_0x22ba66) {}
      try {
        if (typeof navigator !== "undefined" && navigator.gpu && !navigator.gpu.__bglVis905RA && navigator.gpu.requestAdapter) {
          var _0x100f0b = navigator.gpu.requestAdapter.bind(navigator.gpu);
          navigator.gpu.requestAdapter = function () {
            return Promise.resolve(_0x100f0b.apply(null, arguments)).then(function (_0x23837c) {
              return _0x23837c;
            });
          };
          navigator.gpu.__bglVis905RA = true;
        }
      } catch (_0x27202d) {}
      try {
        window.__bglVisibilityPatched905 = window.__bglVisibilityPatched905 || _0x3a209f;
      } catch (_0x51bafc) {}
      return _0x3a209f;
    }
    var _0x4e5545 = typeof window !== "undefined" ? window : globalThis;
    if (_0x4e5545.__postfxRestored905 && _0x4e5545.__postfxRestored905.installed) {
      return;
    }
    var _0x54d61e = false;
    try {
      _0x54d61e = !!_0x4e5545.location && !!/[?&]postfx905=off(?:&|$)/.test(_0x4e5545.location.search);
    } catch (_0x35e486) {}
    var _0x1d69ca = _0x4e5545.__postfxRestored905 = _0x4e5545.__postfxRestored933 = _0x4e5545.__postfxRestored948 = _0x4e5545.__postfxRestored954 = {
      version: "954",
      installed: false,
      mode: "pending",
      counts: {},
      cccSet: [],
      brightSet: [],
      kwCCC: 0,
      kwBR: 0,
      bloomIDs: null,
      vecBuf: 0,
      uberLiveArr: null,
      errs: [],
      bglPatchedCount: 0,
      bglEntriesWidened: 0,
      bglCalls: 0,
      uberBlitCalls: 0,
      uberFallbackCalls: 0,
      bloomBlitCalls: 0,
      bloomFallbackCalls: 0,
      fastNoisePassthruCalls: 0,
      bloomByInst: {},
      lastError: null,
      bloomCooldown: 0,
      lastBloomW: 0,
      lastBloomH: 0,
      lastBloomFmt: -1,
      lastBloomStable: 0,
      lastUiState: -2,
      rollbackFailed: false
    };
    var _0x45c246 = _0x4e5545.__postfxDiag905 = _0x4e5545.__postfxDiag933 = _0x4e5545.__postfxDiag948 = _0x4e5545.__postfxDiag954 = {
      firstUber: null,
      firstBloom: null,
      blitPaths: {},
      notes: []
    };
    if (_0x54d61e) {
      _0x1d69ca.mode = "off";
    }
    if (!_0x54d61e) {
      _0x357abb(_0x1d69ca);
    }
    function _0x1535e9(_0x259bb9) {
      try {
        if (_0x45c246.notes.length < 20) {
          _0x45c246.notes.push(String(_0x259bb9).slice(0, 180));
        }
      } catch (_0x2d226f) {}
    }
    function _0xcd79d7(_0x2bc940) {
      try {
        if (_0x1d69ca.errs.length < 10) {
          _0x1d69ca.errs.push(String(_0x2bc940).slice(0, 160));
        }
        _0x1d69ca.lastError = String(_0x2bc940).slice(0, 200);
      } catch (_0x2352cb) {}
    }
    function _0x21a6b6(_0x88f32e) {
      try {
        _0x1d69ca.counts[_0x88f32e] = (_0x1d69ca.counts[_0x88f32e] || 0) + 1;
      } catch (_0x49c3a4) {}
    }
    function _0x1e86de(_0x508c24) {
      try {
        _0x45c246.blitPaths[_0x508c24] = (_0x45c246.blitPaths[_0x508c24] || 0) + 1;
      } catch (_0x1c03ee) {}
    }
    var _0x1068e3 = {
      i32: 127,
      i64: 126,
      f32: 125,
      f64: 124
    };
    function _0x15f0a0(_0x3cdd7f) {
      var _0x35155f = [];
      var _0x25ff59 = _0x3cdd7f >>> 0;
      do {
        var _0x2abc30 = _0x25ff59 & 127;
        _0x25ff59 >>>= 7;
        if (_0x25ff59 !== 0) {
          _0x2abc30 |= 128;
        }
        _0x35155f.push(_0x2abc30);
      } while (_0x25ff59 !== 0);
      return _0x35155f;
    }
    function _0x36b6ea(_0x29ff01, _0x4f99c5, _0xdad991) {
      if (typeof WebAssembly !== "object" || typeof WebAssembly.Module !== "function") {
        return _0x29ff01;
      }
      if (typeof WebAssembly.Function === "function") {
        try {
          return new WebAssembly.Function({
            parameters: _0x4f99c5,
            results: _0xdad991
          }, _0x29ff01);
        } catch (_0x317d03) {}
      }
      var _0x30e62f = _0x4f99c5.map(function (_0x2dd2e6) {
        return _0x1068e3[_0x2dd2e6] || 127;
      });
      var _0x282822 = _0xdad991.map(function (_0x5c21d8) {
        return _0x1068e3[_0x5c21d8] || 127;
      });
      var _0x88598c = [1, 96].concat(_0x15f0a0(_0x30e62f.length), _0x30e62f, _0x15f0a0(_0x282822.length), _0x282822);
      var _0x2f9685 = [1, 1, 101, 1, 102, 0, 0];
      var _0x2158f2 = [1, 0];
      var _0x55c63f = [1, 1, 119, 0, 1];
      var _0x20f4f6 = [0];
      for (var _0x493aba = 0; _0x493aba < _0x30e62f.length; _0x493aba++) {
        _0x20f4f6 = _0x20f4f6.concat([32], _0x15f0a0(_0x493aba));
      }
      _0x20f4f6.push(16, 0, 11);
      var _0x229414 = [1].concat(_0x15f0a0(_0x20f4f6.length), _0x20f4f6);
      function _0x5924d5(_0x21ef2d, _0x2ebbef) {
        return [_0x21ef2d].concat(_0x15f0a0(_0x2ebbef.length), _0x2ebbef);
      }
      var _0x5cc855 = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0].concat(_0x5924d5(1, _0x88598c), _0x5924d5(2, _0x2f9685), _0x5924d5(3, _0x2158f2), _0x5924d5(7, _0x55c63f), _0x5924d5(10, _0x229414)));
      return new WebAssembly.Instance(new WebAssembly.Module(_0x5cc855), {
        e: {
          f: _0x29ff01
        }
      }).exports.w;
    }
    var _0x16c981 = null;
    var _0x536c99 = null;
    function _0x3483b7() {
      return _0x4e5545.unityInstance && _0x4e5545.unityInstance.Module || _0x4e5545.Module || null;
    }
    function _0x3a7909() {
      var _0x17772c = _0x3483b7();
      if (!_0x17772c) {
        return null;
      }
      var _0x21389f = [_0x17772c.asm && _0x17772c.asm.Kk, _0x17772c.asm && _0x17772c.asm.il, _0x17772c.wasmMemory, _0x17772c.HEAPU8];
      for (var _0x51e33e = 0; _0x51e33e < _0x21389f.length; _0x51e33e++) {
        var _0x49a5cc = _0x21389f[_0x51e33e];
        if (_0x49a5cc && _0x49a5cc.buffer && !_0x49a5cc.buffer.detached && _0x49a5cc.buffer.byteLength > 0) {
          return _0x49a5cc;
        }
      }
      return null;
    }
    function _0x4ef635() {
      var _0x31eed8 = _0x3a7909();
      if (!_0x31eed8 || !(_0x31eed8.buffer instanceof ArrayBuffer) || _0x31eed8.buffer.detached) {
        return null;
      }
      if (_0x16c981 !== _0x31eed8.buffer) {
        _0x16c981 = _0x31eed8.buffer;
        _0x536c99 = new DataView(_0x31eed8.buffer);
      }
      return _0x536c99;
    }
    function _0xc856ac(_0xd24972, _0x1aae88) {
      var _0x4a1ceb = _0x4ef635();
      var _0x2d9c2f = _0xd24972 >>> 0;
      return !!_0x4a1ceb && !!(_0x2d9c2f >= 1024) && (_0x2d9c2f & 3) === 0 && !!Number.isFinite(_0x1aae88) && !!(_0x1aae88 >= 0) && !!(_0x2d9c2f + _0x1aae88 <= _0x4a1ceb.byteLength);
    }
    function _0x206691(_0x2cd2e2) {
      var _0x48c4b0 = _0x4ef635();
      var _0x5a7572 = _0x2cd2e2 >>> 0;
      if (!_0x48c4b0 || _0x5a7572 < 1024 || _0x5a7572 + 4 > _0x48c4b0.byteLength) {
        return 0;
      }
      return _0x48c4b0.getUint32(_0x5a7572, true) >>> 0;
    }
    function _0x2e9766(_0x521aff) {
      var _0x4e881d = _0x4ef635();
      var _0x3ce74b = _0x521aff >>> 0;
      if (!_0x4e881d || _0x3ce74b < 1024 || _0x3ce74b + 4 > _0x4e881d.byteLength) {
        return 0;
      }
      return _0x4e881d.getFloat32(_0x3ce74b, true);
    }
    function _0x384d93(_0xccb8d9) {
      try {
        return "0x" + (_0xccb8d9 >>> 0).toString(16);
      } catch (_0xadaceb) {
        return "?";
      }
    }
    function _0x472c5a(_0x1a689f) {
      try {
        var _0x322116 = _0x4ef635();
        var _0x3e7548 = _0x1a689f >>> 0;
        if (!_0x322116 || _0x3e7548 < 1024 || _0x3e7548 + 16 > _0x322116.byteLength) {
          return null;
        }
        var _0x357c46 = [8, 12];
        for (var _0x5b73a9 = 0; _0x5b73a9 < _0x357c46.length; _0x5b73a9++) {
          try {
            var _0x40c5f3 = _0x322116.getUint32(_0x3e7548 + _0x357c46[_0x5b73a9], true);
            if (_0x40c5f3 > 0 && _0x40c5f3 <= 64 && _0x3e7548 + _0x357c46[_0x5b73a9] + 4 + _0x40c5f3 * 2 <= _0x322116.byteLength) {
              var _0x3a6e0a = "";
              for (var _0x308071 = 0; _0x308071 < _0x40c5f3; _0x308071++) {
                var _0x5c4529 = _0x322116.getUint16(_0x3e7548 + _0x357c46[_0x5b73a9] + 4 + _0x308071 * 2, true);
                if (_0x5c4529 === 0) {
                  break;
                }
                _0x3a6e0a += String.fromCharCode(_0x5c4529);
              }
              if (/^[ -~]+$/.test(_0x3a6e0a) && _0x3a6e0a.length >= 3) {
                return {
                  loff: _0x357c46[_0x5b73a9],
                  len: _0x40c5f3,
                  text: _0x3a6e0a
                };
              }
            }
          } catch (_0x634d4d) {}
        }
      } catch (_0x468b53) {}
      return null;
    }
    function _0xdff137() {
      try {
        var _0x5a781e = _0x4ef635();
        if (!_0x5a781e) {
          return -1;
        }
        function _0xb5e13f(_0x4582a2) {
          var _0x1f1e83 = _0x4582a2 >>> 0;
          if (_0x1f1e83 < 1024 || (_0x1f1e83 & 3) !== 0 || _0x1f1e83 + 4 > _0x5a781e.byteLength) {
            return 0;
          }
          return _0x5a781e.getUint32(_0x1f1e83, true) >>> 0;
        }
        var _0x389600 = _0xb5e13f(9032180);
        if (!_0x389600) {
          return -1;
        }
        var _0x255e80 = _0xb5e13f(_0x389600 + 92);
        if (!_0x255e80) {
          return -1;
        }
        var _0x453287 = _0xb5e13f(_0x255e80 + 12);
        if (!_0x453287 || !_0xb5e13f(_0x453287 + 8)) {
          return -1;
        }
        var _0x1dd6bd = _0x453287 + 52;
        if (_0x1dd6bd < 1024 || (_0x1dd6bd & 3) !== 0 || _0x1dd6bd + 4 > _0x5a781e.byteLength) {
          return -1;
        }
        return _0x5a781e.getInt32(_0x1dd6bd, true) | 0;
      } catch (_0x184a97) {
        return -1;
      }
    }
    var _0x383e0d = null;
    var _0xc7e463 = {};
    var _0x580718 = false;
    var _0x49c201 = null;
    var _0x4d0ccf = null;
    function _0x145e78(_0x1f5e4e) {
      return _0xc7e463[String(_0x1f5e4e)];
    }
    function _0xfdf13a(_0x392f89) {
      return !!_0x392f89 && !!_0x392f89.asm && typeof _0x392f89.asm.dl === "function" && typeof _0x392f89.asm.el === "function" && typeof _0x392f89.asm.fl === "function";
    }
    function _0x36101f(_0x59c4d6) {
      return !!_0x59c4d6 && (_0x59c4d6.name === "RuntimeError" || _0x59c4d6.name === "RangeError");
    }
    function _0x235969(_0x34be44, _0x5b2016) {
      if (!_0x45c246.firstNativeError) {
        _0x45c246.firstNativeError = {
          phase: _0x34be44,
          name: String(_0x5b2016 && _0x5b2016.name || typeof _0x5b2016).slice(0, 80),
          message: String(_0x5b2016 && _0x5b2016.message || _0x5b2016).slice(0, 240),
          stack: String(_0x5b2016 && _0x5b2016.stack || "").slice(0, 1200)
        };
      }
      _0xcd79d7(_0x34be44 + ": " + String(_0x5b2016 && _0x5b2016.message || _0x5b2016));
    }
    function _0x2fb957(_0x27ea86, _0x5d6602, _0x3aab0d, _0x35c42d, _0x20176) {
      var _0x77e604 = _0x3483b7();
      if (!_0xfdf13a(_0x77e604)) {
        throw new Error("PostFX native stack exports unavailable");
      }
      var _0x416ef5 = _0x77e604.asm;
      var _0x46a4ca = _0x416ef5.dl() >>> 0;
      try {
        var _0x2f381c = _0x416ef5.fl(48) >>> 0;
        var _0x18edba = _0x4ef635();
        if (!_0xc856ac(_0x2f381c, 48) || _0x2f381c + 48 > _0x46a4ca) {
          throw new RangeError("PostFX native stack frame");
        }
        _0x18edba.setUint32(_0x2f381c, _0x5d6602 >>> 0, true);
        _0x18edba.setUint32(_0x2f381c + 4, _0x3aab0d >>> 0, true);
        _0x18edba.setUint32(_0x2f381c + 8, _0x35c42d >>> 0, true);
        _0x18edba.setUint32(_0x2f381c + 12, _0x20176 >>> 0, true);
        for (var _0x4e1b27 = 16; _0x4e1b27 < 48; _0x4e1b27 += 4) {
          _0x18edba.setUint32(_0x2f381c + _0x4e1b27, 0, true);
        }
        return _0x27ea86(_0x5d6602, _0x3aab0d, _0x35c42d, _0x20176, _0x2f381c);
      } finally {
        _0x416ef5.el(_0x46a4ca);
      }
    }
    var _0x5c4105 = [{
      name: "ColorCorrectionCurves",
      namespace: "UnityStandardAssets.ImageEffects",
      keyword: 44368,
      update: 44378
    }, {
      name: "BrightnessEffect",
      namespace: "",
      keyword: 47275,
      update: 47281
    }, {
      name: "NewCameraNoise",
      namespace: "",
      keyword: 59348,
      update: 59358
    }];
    var _0x8481d7 = Object.create(null);
    var _0x172677 = 0;
    var _0x48c2d3 = [0, 0, 0];
    function _0x968a8(_0xd793c5) {
      if (!_0xc856ac(_0xd793c5, 12)) {
        return -1;
      }
      var _0x324141 = _0x206691(_0xd793c5);
      if (!_0xc856ac(_0x324141, 4)) {
        return -1;
      }
      var _0x1b7514 = _0x8481d7[_0x324141];
      if (_0x1b7514 !== undefined) {
        return _0x1b7514;
      }
      var _0x1311a2 = _0x145e78(173537)(_0xd793c5, 0) >>> 0;
      if (!_0xc856ac(_0x1311a2, 12)) {
        return -1;
      }
      var _0x57f086 = _0x472c5a(_0x145e78(173278)(_0x1311a2, 0) >>> 0);
      var _0x5f4c4f = _0x145e78(173279)(_0x1311a2, 0) >>> 0;
      var _0x387ed3 = _0x472c5a(_0x5f4c4f);
      var _0x53bcfd = _0x387ed3 ? _0x387ed3.text : _0x5f4c4f && _0x206691(_0x5f4c4f + 8) ? null : "";
      for (var _0x470ff2 = 0; _0x470ff2 < _0x5c4105.length; _0x470ff2++) {
        if (_0x57f086 && _0x57f086.text === _0x5c4105[_0x470ff2].name && _0x53bcfd === _0x5c4105[_0x470ff2].namespace) {
          _0x8481d7[_0x324141] = _0x470ff2;
          return _0x470ff2;
        }
      }
      return -1;
    }
    function _0x4a9bee(_0xcd28dd, _0x1f3e87, _0x58b4c1, _0x508148, _0x32ed90) {
      _0x21a6b6("uber_restored");
      function _0x5e879d() {
        _0x21a6b6("uber_fallback_blit2");
        _0x1e86de("uber_blit2");
        _0x1d69ca.uberFallbackCalls++;
        return _0x145e78(30805)(_0x1f3e87, _0x58b4c1, 0);
      }
      try {
        var _0x3224b4 = _0xcd28dd >>> 0;
        var _0x48500f = _0x206691(_0x3224b4 + 24);
        if (!_0x48500f) {
          return _0x5e879d();
        }
        _0x4ef635().setUint32(_0x32ed90 + 16, _0x48500f, true);
        var _0x330f62 = _0x206691(_0x3224b4 + 20);
        if (!_0xc856ac(_0x330f62, 20) || _0x206691(_0x330f62) !== _0x206691(8634816)) {
          return _0x5e879d();
        }
        var _0x1e5e75 = _0x206691(_0x330f62 + 8);
        var _0x43002f = _0x206691(_0x330f62 + 16);
        if (!_0xc856ac(_0x1e5e75, 16) || _0x206691(_0x1e5e75 + 8)) {
          return _0x5e879d();
        }
        if (!_0x172677) {
          var _0x517221 = _0x145e78(173537)(_0x1e5e75, 0) >>> 0;
          if (!_0xc856ac(_0x517221, 12)) {
            return _0x5e879d();
          }
          var _0x209b29 = _0x145e78(173200)(_0x517221, 0) >>> 0;
          if (!_0xc856ac(_0x209b29, 12)) {
            return _0x5e879d();
          }
          var _0x57b3b2 = _0x472c5a(_0x145e78(173278)(_0x209b29, 0) >>> 0);
          if (!_0x57b3b2 || _0x57b3b2.text !== "IPostprocessModule") {
            return _0x5e879d();
          }
          _0x172677 = _0x209b29;
        }
        _0x145e78(118076)(_0x3224b4, _0x172677, _0x330f62, 0);
        if (_0x206691(_0x3224b4 + 20) !== _0x330f62 || _0x206691(_0x330f62 + 16) === _0x43002f) {
          return _0x5e879d();
        }
        var _0x3d5c4a = _0x206691(_0x330f62 + 12);
        _0x1e5e75 = _0x206691(_0x330f62 + 8);
        if (_0x3d5c4a > 64 || !_0xc856ac(_0x1e5e75, 16 + _0x3d5c4a * 4) || _0x206691(_0x1e5e75 + 8) || _0x206691(_0x1e5e75 + 12) < _0x3d5c4a) {
          _0x21a6b6("uber_invalid_effect_list");
          return _0x5e879d();
        }
        var _0x8a7dc9 = 0;
        var _0x51c6a7 = _0x45c246.firstUber ? null : [];
        for (var _0x146d2d = 0; _0x146d2d < _0x3d5c4a; _0x146d2d++) {
          var _0x2269e7 = _0x206691(_0x1e5e75 + 16 + _0x146d2d * 4);
          var _0xb2783 = _0x968a8(_0x2269e7);
          if (_0xb2783 < 0) {
            _0x21a6b6("uber_unknown_effect");
            return _0x5e879d();
          }
          if (_0x51c6a7 && _0x51c6a7.length < 8) {
            _0x51c6a7.push(_0x384d93(_0x2269e7));
          }
          var _0x2e8592 = 1 << _0xb2783;
          var _0x465f5a = _0x5c4105[_0xb2783].update;
          _0x8a7dc9 &= ~_0x2e8592;
          try {
            if (_0x145e78(118049)(_0x2269e7, 0)) {
              _0x145e78(_0x465f5a)(_0x2269e7, _0x48500f, 0);
              _0x8a7dc9 |= _0x2e8592;
              _0x21a6b6("uber_upd_ok_" + _0x465f5a);
            }
          } catch (_0x4175b8) {
            _0x235969("uber.update." + _0x465f5a, _0x4175b8);
            if (_0x36101f(_0x4175b8)) {
              throw _0x4175b8;
            }
            _0x21a6b6("uber_upd_err_" + _0x465f5a);
          }
        }
        for (var _0x20b16f = 0; _0x20b16f < _0x5c4105.length; _0x20b16f++) {
          if (!_0x48c2d3[_0x20b16f]) {
            _0x48c2d3[_0x20b16f] = _0x145e78(_0x5c4105[_0x20b16f].keyword)(0, 0) >>> 0;
          }
          if (!_0x48c2d3[_0x20b16f]) {
            return _0x5e879d();
          }
          _0x145e78(_0x8a7dc9 & 1 << _0x20b16f ? 35707 : 30269)(_0x48500f, _0x48c2d3[_0x20b16f], 0);
        }
        _0x1d69ca.kwCCC = _0x48c2d3[0];
        _0x1d69ca.kwBR = _0x48c2d3[1];
        if (_0x51c6a7) {
          var _0xfac14f = {
            n: _0x3d5c4a,
            els: _0x51c6a7
          };
          _0x45c246.firstUber = {
            thisPtr: _0x384d93(_0x3224b4),
            mat: _0x384d93(_0x48500f),
            effectsArr: _0xfac14f
          };
          _0x1d69ca.uberLiveArr = _0xfac14f;
        }
        try {
          _0x21a6b6("uber_matblit");
          _0x1e86de("uber_explicit_p0");
          _0x1d69ca.uberBlitCalls++;
          _0x145e78(115668)(_0x1f3e87, _0x58b4c1, _0x48500f, 0, 0);
        } catch (_0x748e28) {
          _0x235969("uber.blit", _0x748e28);
          if (_0x36101f(_0x748e28)) {
            throw _0x748e28;
          }
          _0x1535e9("explicit-p0-throw " + String(_0x748e28).slice(0, 120));
          try {
            _0x1e86de("uber_3arg_fallback");
            _0x1d69ca.uberBlitCalls++;
            _0x145e78(115669)(_0x1f3e87, _0x58b4c1, _0x48500f, 0);
          } catch (_0x2e1139) {
            _0x235969("uber.blit3", _0x2e1139);
            if (_0x36101f(_0x2e1139)) {
              throw _0x2e1139;
            }
            return _0x5e879d();
          }
        }
        try {
          var _0x6b8448 = _0x206691(8627180);
          var _0x1e0f51 = _0xc856ac(_0x6b8448, 96) ? _0x206691(_0x6b8448 + 92) : 0;
          var _0x44b5a2 = _0xc856ac(_0x1e0f51, 4) ? _0x206691(_0x1e0f51) : 0;
          if (_0xc856ac(_0x44b5a2, 12) && _0x206691(_0x44b5a2) === _0x6b8448 && _0x145e78(118370)(_0x44b5a2, 0)) {
            _0x145e78(52545)(_0x44b5a2, _0x1f3e87, _0x48500f, 0);
          }
        } catch (_0x435098) {
          _0x235969("uber.preview", _0x435098);
          if (_0x36101f(_0x435098)) {
            throw _0x435098;
          }
          _0x21a6b6("uber_preview_err");
        }
        return undefined;
      } catch (_0x2ef5ae) {
        _0x235969("uber.render", _0x2ef5ae);
        if (_0x36101f(_0x2ef5ae)) {
          throw _0x2ef5ae;
        }
        return _0x5e879d();
      }
    }
    function _0x265319(_0x3496de, _0x2cbd26, _0x401ebc, _0x2144bd, _0x49a816) {
      _0x21a6b6("bloom_restored");
      var _0x21f537 = "bloom.entry";
      function _0x5c3ac8() {
        _0x21f537 = "bloom.blit2";
        _0x21a6b6("bloom_passthru");
        _0x1e86de("bloom_blit2");
        _0x1d69ca.bloomFallbackCalls++;
        return _0x145e78(30805)(_0x2cbd26, _0x401ebc, 0);
      }
      var _0x4b8c8d = 0;
      var _0x32b1a0 = 0;
      function _0x5aabdb() {
        var _0x102000 = _0x4b8c8d;
        var _0x37e1c6 = _0x32b1a0;
        _0x4b8c8d = 0;
        _0x32b1a0 = 0;
        var _0x4aaaef = null;
        try {
          if (_0x102000) {
            _0x145e78(117353)(_0x102000, 0);
          }
        } catch (_0x4722f6) {
          _0x235969("bloom.releaseA", _0x4722f6);
          _0x4aaaef = _0x4722f6;
        }
        try {
          if (_0x37e1c6 && _0x37e1c6 !== _0x102000) {
            _0x145e78(117353)(_0x37e1c6, 0);
          }
        } catch (_0x4819a2) {
          _0x235969("bloom.releaseB", _0x4819a2);
          if (!_0x4aaaef || _0x36101f(_0x4819a2) && !_0x36101f(_0x4aaaef)) {
            _0x4aaaef = _0x4819a2;
          }
        }
        if (_0x4aaaef) {
          throw _0x4aaaef;
        }
      }
      var _0x361bb0 = _0x2cbd26 >>> 0;
      var _0x5aa804 = _0x401ebc >>> 0;
      if (!_0x361bb0 || _0x5aa804 !== 0 && _0x361bb0 === _0x5aa804) {
        _0x21a6b6("bloom_srcdst_skip");
        _0x1e86de("bloom_srcdst_skip");
        return _0x5c3ac8();
      }
      if (_0x1d69ca.bloomCooldown > 0) {
        _0x1d69ca.bloomCooldown--;
        _0x21a6b6("bloom_cooldown_skip");
        _0x1e86de("bloom_cooldown_skip");
        return _0x5c3ac8();
      }
      try {
        var _0x458d1f = _0x3496de >>> 0;
        var _0x539738 = 0;
        _0x21f537 = "bloom.checkResources";
        _0x539738 = _0x145e78(46314)(_0x458d1f, 0);
        var _0x24f96c = _0x2e9766(_0x458d1f + 64);
        if (!_0x539738 || !Number.isFinite(_0x24f96c) || !(_0x24f96c > 0.001)) {
          return _0x5c3ac8();
        }
        var _0x54854b = _0x206691(_0x458d1f + 80);
        if (!_0x54854b) {
          return _0x5c3ac8();
        }
        _0x4ef635().setUint32(_0x49a816 + 16, _0x54854b, true);
        var _0x210634 = _0x2e9766(_0x458d1f + 68);
        var _0x422ead = Math.fround(_0x2e9766(_0x458d1f + 72) * 0.5);
        var _0xa1d6b4 = _0x2e9766(_0x458d1f + 44);
        var _0x1f4c29 = _0x206691(_0x458d1f + 48);
        var _0x33dfd5 = _0x206691(_0x458d1f + 52);
        if (!Number.isFinite(_0x210634) || !Number.isFinite(_0x422ead) || !Number.isFinite(_0xa1d6b4) || _0x1f4c29 < 1 || _0x1f4c29 > 4 || _0x33dfd5 > 1) {
          return _0x5c3ac8();
        }
        var _0x90e20;
        var _0x50da03;
        var _0x149423;
        _0x21f537 = "bloom.source";
        _0x145e78(116990)(_0x2cbd26, 1, 0);
        _0x90e20 = _0x145e78(116981)(_0x2cbd26, 0);
        _0x50da03 = _0x145e78(116983)(_0x2cbd26, 0);
        _0x149423 = _0x145e78(117331)(_0x2cbd26, 0);
        if (!(_0x90e20 >= 64) || !(_0x90e20 <= 8192) || !(_0x50da03 >= 64) || !(_0x50da03 <= 8192)) {
          _0x21a6b6("bloom_dims_skip");
          _0x1e86de("bloom_dims_skip");
          return _0x5c3ac8();
        }
        var _0x58c959 = Math.max(1, _0x90e20 >> 2);
        var _0xf02e3e = Math.max(1, _0x50da03 >> 2);
        if (!(_0x58c959 >= 16) || !(_0xf02e3e >= 16)) {
          _0x21a6b6("bloom_dims_skip");
          _0x1e86de("bloom_dims_skip");
          return _0x5c3ac8();
        }
        var _0x35b8a4 = String(_0x458d1f);
        var _0x3eaf90 = _0x1d69ca.bloomByInst[_0x35b8a4];
        var _0x5d58f8 = _0x3eaf90 && _0x90e20 === _0x3eaf90.w && _0x50da03 === _0x3eaf90.h && _0x149423 === _0x3eaf90.fmt ? _0x3eaf90.stable + 1 : 0;
        _0x1d69ca.bloomByInst[_0x35b8a4] = {
          w: _0x90e20,
          h: _0x50da03,
          fmt: _0x149423,
          stable: _0x5d58f8
        };
        _0x1d69ca.lastBloomW = _0x90e20;
        _0x1d69ca.lastBloomH = _0x50da03;
        _0x1d69ca.lastBloomFmt = _0x149423;
        _0x1d69ca.lastBloomStable = _0x5d58f8;
        var _0x44081f = _0xdff137();
        _0x1d69ca.lastUiState = _0x44081f;
        if (_0x44081f >= 0 && _0x44081f !== 4 && _0x5d58f8 < 1) {
          _0x21a6b6("bloom_transient_skip");
          _0x1e86de("bloom_transient_skip");
          return _0x5c3ac8();
        }
        if (!_0x45c246.firstBloom) {
          _0x45c246.firstBloom = {
            thisPtr: _0x384d93(_0x458d1f),
            mat: _0x384d93(_0x54854b),
            inten: _0x24f96c,
            w: _0x90e20,
            h: _0x50da03,
            fmt: _0x149423 >>> 0,
            rtW: _0x58c959,
            rtH: _0xf02e3e
          };
        }
        _0x21f537 = "bloom.temporary";
        _0x4b8c8d = _0x145e78(117387)(_0x58c959, _0xf02e3e, 0, _0x149423, 0) >>> 0;
        _0x4ef635().setUint32(_0x49a816 + 20, _0x4b8c8d, true);
        _0x32b1a0 = _0x145e78(117387)(_0x58c959, _0xf02e3e, 0, _0x149423, 0) >>> 0;
        _0x4ef635().setUint32(_0x49a816 + 24, _0x32b1a0, true);
        if (!_0x4b8c8d || !_0x32b1a0) {
          _0x5aabdb();
          _0x1d69ca.bloomCooldown = 30;
          return _0x5c3ac8();
        }
        var _0x41daef = false;
        var _0x43a0a5 = 0;
        var _0x529ac1 = false;
        var _0x15b29e = false;
        var _0x23ee02 = null;
        try {
          var _0x32965a = _0x1d69ca.bloomIDs;
          if (!_0x32965a) {
            _0x32965a = {
              byName: {}
            };
            try {
              var _0x16a741 = _0x206691(8531568);
              var _0x3b7145 = _0x206691(_0x16a741 + 92);
              var _0x45fd3e = [9089156, 8531576, 8531572];
              var _0xf1c190 = [_0x206691(_0x3b7145), _0x206691(_0x3b7145 + 4), _0x206691(_0x3b7145 + 8)];
              for (var _0x543ae4 = 0; _0x543ae4 < 3; _0x543ae4++) {
                var _0x408fd9 = _0x472c5a(_0x206691(_0x45fd3e[_0x543ae4]));
                if (_0x408fd9 && _0x408fd9.text) {
                  _0x32965a.byName[_0x408fd9.text] = _0xf1c190[_0x543ae4];
                }
              }
            } catch (_0x2edd9e) {
              _0xcd79d7("bloomIDs " + _0x2edd9e);
            }
            if (_0x32965a.byName._Parameter && _0x32965a.byName._Bloom && _0x32965a.byName._TargetTexelSize) {
              _0x1d69ca.bloomIDs = _0x32965a;
            }
          }
          var _0x190477 = _0x32965a.byName._Parameter || 0;
          var _0x20dfcb = _0x32965a.byName._TargetTexelSize || 0;
          _0x43a0a5 = _0x32965a.byName._Bloom || 0;
          function _0x30b00b(_0x2d7206, _0x17e663, _0x347acb, _0x574c1c, _0x368354) {
            _0x21f537 = "bloom.setVector";
            var _0x203f81 = _0x4ef635();
            var _0x512636 = _0x49a816 + 32 >>> 0;
            if (!_0x203f81 || _0x512636 < 1024 || _0x512636 + 16 > _0x203f81.byteLength) {
              _0x21a6b6("bloom_setparam_oob");
              throw new RangeError("Bloom vector scratch buffer");
            }
            _0x203f81.setFloat32(_0x512636, _0x17e663, true);
            _0x203f81.setFloat32(_0x512636 + 4, _0x347acb, true);
            _0x203f81.setFloat32(_0x512636 + 8, _0x574c1c, true);
            _0x203f81.setFloat32(_0x512636 + 12, _0x368354, true);
            try {
              _0x145e78(116309)(_0x54854b, _0x2d7206, _0x512636, 0);
            } catch (_0xaeb738) {
              _0x21a6b6("bloom_setparam_err");
              throw _0xaeb738;
            }
          }
          if (!_0x190477 || !_0x20dfcb || !_0x43a0a5) {
            _0x41daef = true;
          } else {
            _0x30b00b(_0x190477, _0x422ead, 0, _0x210634, _0x24f96c);
            _0x21a6b6("bloom_setparam");
            _0x30b00b(_0x20dfcb, 1 / _0x58c959, 1 / _0xf02e3e, _0x58c959, _0xf02e3e);
            _0x21f537 = "bloom.prefilter";
            _0x145e78(115668)(_0x2cbd26, _0x4b8c8d, _0x54854b, 1, 0);
            _0x21a6b6("bloom_pass1");
            var _0x5475b1 = 2 + _0x33dfd5 * 2;
            for (var _0x30ce88 = 0; _0x30ce88 < _0x1f4c29; _0x30ce88++) {
              var _0x51cfe8 = Math.fround(_0x422ead + _0x30ce88);
              _0x30b00b(_0x190477, _0x51cfe8 * _0xa1d6b4, _0x51cfe8, _0x210634, _0x24f96c);
              _0x21f537 = "bloom.blur";
              _0x145e78(115668)(_0x4b8c8d, _0x32b1a0, _0x54854b, _0x5475b1, 0);
              _0x145e78(115668)(_0x32b1a0, _0x4b8c8d, _0x54854b, _0x5475b1 + 1, 0);
            }
            _0x21a6b6("bloom_blur");
            _0x529ac1 = true;
            _0x21f537 = "bloom.setTexture";
            try {
              _0x145e78(116261)(_0x54854b, _0x43a0a5, _0x4b8c8d, 0);
              _0x21a6b6("bloom_setbloom");
            } catch (_0x30a044) {
              _0x21a6b6("bloom_setbloom_err");
              throw _0x30a044;
            }
            _0x21f537 = "bloom.composite";
            _0x145e78(115668)(_0x2cbd26, _0x401ebc, _0x54854b, 0, 0);
            _0x21a6b6("bloom_matblit");
            _0x1d69ca.bloomBlitCalls++;
          }
        } catch (_0x5e2ce8) {
          _0x15b29e = true;
          _0x23ee02 = _0x5e2ce8;
          _0x235969(_0x21f537, _0x5e2ce8);
          throw _0x5e2ce8;
        } finally {
          var _0x1fd662 = null;
          if (_0x529ac1) {
            try {
              _0x145e78(116261)(_0x54854b, _0x43a0a5, 0, 0);
            } catch (_0x309b93) {
              _0x235969("bloom.clearTexture", _0x309b93);
              _0x1fd662 = _0x309b93;
              _0x21a6b6("bloom_clearbloom_err");
            }
          }
          try {
            _0x5aabdb();
          } catch (_0x54e32f) {
            if (!_0x1fd662 || _0x36101f(_0x54e32f) && !_0x36101f(_0x1fd662)) {
              _0x1fd662 = _0x54e32f;
            }
          }
          if (_0x1fd662 && (!_0x15b29e || _0x36101f(_0x1fd662) && !_0x36101f(_0x23ee02))) {
            throw _0x1fd662;
          }
        }
        if (_0x41daef) {
          return _0x5c3ac8();
        }
        return undefined;
      } catch (_0x9ad982) {
        _0x235969(_0x21f537, _0x9ad982);
        var _0x1fd662 = null;
        try {
          _0x5aabdb();
        } catch (_0x301e61) {
          _0x1fd662 = _0x301e61;
        }
        if (_0x36101f(_0x9ad982)) {
          throw _0x9ad982;
        }
        if (_0x36101f(_0x1fd662)) {
          throw _0x1fd662;
        }
        if (_0x21f537 === "bloom.temporary") {
          _0x1d69ca.bloomCooldown = 30;
        }
        return _0x5c3ac8();
      }
    }
    function _0x7acbbd(_0x41c9af) {
      var _0x100b35 = _0x41c9af >>> 0;
      if (!_0xc856ac(_0x100b35, 68) || _0x4ef635().getUint8(_0x100b35 + 64)) {
        return;
      }
      var _0x43daad = _0x206691(_0x100b35 + 36);
      var _0x19c8b9 = _0x206691(_0x100b35 + 40);
      if (!_0xc856ac(_0x43daad, 12) || !_0x206691(_0x43daad + 8) || !_0xc856ac(_0x19c8b9, 12) || !_0x206691(_0x19c8b9 + 8)) {
        return;
      }
      var _0x2851e2 = _0x145e78(118049)(_0x43daad, 0) ? 1 : 0;
      var _0x32d522 = _0x145e78(118049)(_0x19c8b9, 0) ? 1 : 0;
      if (_0x2851e2 !== _0x32d522) {
        _0x145e78(118050)(_0x19c8b9, _0x2851e2, 0);
        _0x21a6b6(_0x2851e2 ? "background_camera_resumed" : "background_camera_suspended");
      }
    }
    function _0x4bfaac(_0x20c4fb, _0x2bccd8, _0xc46adc, _0x485966) {
      _0x145e78(58119)(_0x20c4fb, _0x485966);
      _0x7acbbd(_0x20c4fb);
    }
    function _0x451b48(_0x5b0fad, _0x4ca6d9, _0x52ea4f, _0x483ace) {
      _0x145e78(58125)(_0x5b0fad, _0x483ace);
      _0x7acbbd(_0x5b0fad);
    }
    function _0x538748(_0x2db5f3, _0x18392e, _0x222d8d, _0x504705) {
      _0x145e78(50443)(_0x2db5f3, _0x504705);
      _0x21a6b6("darkness_awake");
      var _0x5633da = _0x2db5f3 >>> 0;
      if (!_0xc856ac(_0x5633da, 32)) {
        return;
      }
      var _0x3f8912 = _0x206691(_0x5633da + 16);
      var _0x2a4b6a = _0x206691(_0x5633da + 24);
      if (!_0xc856ac(_0x3f8912, 12) || !_0x206691(_0x3f8912 + 8) || !_0xc856ac(_0x2a4b6a, 12) || !_0x206691(_0x2a4b6a + 8)) {
        return;
      }
      _0x145e78(50447)(_0x5633da, 0);
      _0x21a6b6("darkness_target_prepared");
    }
    function _0x5e7a75(_0x498d47, _0x4ca8c9, _0x15dccb, _0xcdcc97) {
      _0x21a6b6("fastnoise_native_restored");
      return _0x145e78(67581)(_0x498d47, _0x4ca8c9, _0x15dccb, _0xcdcc97);
    }
    var _0x4015a4 = new Set();
    function _0xc47036(_0x55aeb2, _0x68e240) {
      var _0x135a45 = _0xc856ac(_0x55aeb2 >>> 0, 20) ? _0x206691((_0x55aeb2 >>> 0) + 16) : 0;
      var _0x31bc79;
      try {
        _0x31bc79 = _0x145e78(53853)(_0x55aeb2, _0x68e240);
      } finally {
        if (_0x135a45) {
          if (_0x31bc79 && _0x206691((_0x55aeb2 >>> 0) + 8) === 1) {
            _0x4015a4.add(_0x135a45);
            _0x21a6b6("grade_profile_wait");
          } else if (_0x4015a4.delete(_0x135a45)) {
            _0x21a6b6("grade_profile_ready");
          }
        }
      }
      return _0x31bc79;
    }
    function _0x1e78e2(_0xb17fc, _0x3d1c87) {
      if (_0x4015a4.has(_0xb17fc >>> 0)) {
        _0x21a6b6("grade_update_deferred");
        return;
      }
      return _0x145e78(53845)(_0xb17fc, _0x3d1c87);
    }
    function _0x6ebd09(_0x1163dd, _0x18041e) {
      _0x4015a4.delete(_0x1163dd >>> 0);
      return _0x145e78(53836)(_0x1163dd, _0x18041e);
    }
    var _0x3a3e5f = [66136, 46318, 30805, 115669, 115668, 35707, 30269, 44378, 47281, 44368, 47275, 55855, 46314, 116981, 116983, 117331, 117387, 117353, 116309, 116261, 177179, 44372, 44369, 47276, 116990, 118076, 173537, 173200, 173278, 173279, 118049, 59348, 59358, 118370, 52545, 50443, 50447, 58119, 58125, 118050, 53853, 53845, 53836];
    function _0x5331cd(_0x57debe) {
      return !!_0x57debe && typeof _0x57debe.get === "function" && typeof _0x57debe.set === "function" && typeof _0x57debe.length === "number";
    }
    function _0x322461() {
      if (_0x54d61e || _0x1d69ca.mode === "off" || _0x1d69ca.rollbackFailed || _0x580718) {
        return false;
      }
      if (_0x1d69ca.installed) {
        return true;
      }
      var _0x169da1 = _0x3483b7();
      if (!_0xfdf13a(_0x169da1)) {
        return false;
      }
      _0x580718 = true;
      try {
        var _0xf84d7a = [];
        var _0x12b9fb = [];
        var _0xc1d839 = [_0x169da1, _0x169da1.asm, _0x169da1.asmLibraryArg];
        for (var _0x52fa01 = 0; _0x52fa01 < _0xc1d839.length; _0x52fa01++) {
          var _0x4ff3bf = _0xc1d839[_0x52fa01];
          if (!_0x4ff3bf) {
            continue;
          }
          var _0x46f1d4;
          try {
            _0x46f1d4 = Object.keys(_0x4ff3bf);
          } catch (_0x8c20f2) {
            continue;
          }
          for (var _0x1f05c3 = 0; _0x1f05c3 < _0x46f1d4.length; _0x1f05c3++) {
            var _0x4b4e37;
            try {
              _0x4b4e37 = _0x4ff3bf[_0x46f1d4[_0x1f05c3]];
            } catch (_0x605637) {
              continue;
            }
            if (_0x5331cd(_0x4b4e37) && _0x12b9fb.indexOf(_0x4b4e37) < 0) {
              _0x12b9fb.push(_0x4b4e37);
              _0xf84d7a.push(_0x4b4e37);
            }
          }
        }
        _0xf84d7a.sort(function (_0x46115f, _0x29f6bc) {
          return _0x29f6bc.length - _0x46115f.length;
        });
        var _0x3770f5 = null;
        var _0x4b6e77 = null;
        for (var _0x181ed9 = 0; _0x181ed9 < _0xf84d7a.length; _0x181ed9++) {
          var _0x54328d = _0xf84d7a[_0x181ed9];
          var _0x151927 = {};
          var _0x4c82c3 = true;
          for (var _0x3d6d4d = 0; _0x3d6d4d < _0x3a3e5f.length; _0x3d6d4d++) {
            try {
              if (!(_0x3a3e5f[_0x3d6d4d] < _0x54328d.length) || typeof _0x54328d.get(_0x3a3e5f[_0x3d6d4d]) !== "function") {
                _0x4c82c3 = false;
                break;
              }
              _0x151927[_0x3a3e5f[_0x3d6d4d]] = _0x54328d.get(_0x3a3e5f[_0x3d6d4d]);
            } catch (_0x1f8b5a) {
              _0x4c82c3 = false;
              break;
            }
          }
          if (_0x4c82c3) {
            _0x3770f5 = _0x54328d;
            _0x4b6e77 = _0x151927;
            break;
          }
        }
        if (!_0x3770f5) {
          return false;
        }
        try {
          _0x357abb(_0x1d69ca);
        } catch (_0x45f3bc) {}
        var _0x12b485 = {
          30805: [["i32", "i32", "i32"], []],
          115669: [["i32", "i32", "i32", "i32"], []],
          115668: [["i32", "i32", "i32", "i32", "i32"], []],
          35707: [["i32", "i32", "i32"], []],
          30269: [["i32", "i32", "i32"], []],
          44378: [["i32", "i32", "i32"], []],
          47281: [["i32", "i32", "i32"], []],
          44368: [["i32", "i32"], ["i32"]],
          47275: [["i32", "i32"], ["i32"]],
          55855: [["i32", "i32"], ["i32"]],
          46314: [["i32", "i32"], ["i32"]],
          116981: [["i32", "i32"], ["i32"]],
          116983: [["i32", "i32"], ["i32"]],
          117331: [["i32", "i32"], ["i32"]],
          117387: [["i32", "i32", "i32", "i32", "i32"], ["i32"]],
          117353: [["i32", "i32"], []],
          116309: [["i32", "i32", "i32", "i32"], []],
          116261: [["i32", "i32", "i32", "i32"], []],
          177179: [["i32", "i32"], ["i32"]]
        };
        var _0x47f208 = [];
        Object.keys(_0x12b485).forEach(function (_0x52a0e7) {
          var _0x46a70f = Number(_0x52a0e7);
          var _0x12f165 = _0x4b6e77[_0x52a0e7];
          var _0x5a9a68 = _0x12b485[_0x52a0e7];
          _0x47f208.push({
            slot: _0x46a70f,
            before: _0x12f165,
            after: _0x36b6ea(function () {
              _0x21a6b6("n_" + _0x52a0e7);
              return _0x12f165.apply(null, arguments);
            }, _0x5a9a68[0], _0x5a9a68[1])
          });
        });
        function _0x1802b7(_0x376cfa, _0x5d3205) {
          var _0x1e75f6 = _0x4b6e77[_0x376cfa];
          function _0x5733c8() {
            _0x21a6b6("cap_" + _0x376cfa);
            try {
              var _0x49a51f = (arguments[0] | 0) >>> 0;
              if (_0x49a51f >= 1024) {
                var _0x47cd72 = _0x5d3205.indexOf(_0x49a51f);
                if (_0x47cd72 >= 0) {
                  _0x5d3205.splice(_0x47cd72, 1);
                } else if (_0x5d3205.length) {
                  _0x21a6b6("cap_replace_" + _0x376cfa);
                }
                if (_0x5d3205.length >= 16) {
                  _0x5d3205.shift();
                }
                _0x5d3205.push(_0x49a51f);
              }
            } catch (_0x503879) {}
            return _0x1e75f6.apply(null, arguments);
          }
          _0x47f208.push({
            slot: _0x376cfa,
            before: _0x1e75f6,
            after: _0x36b6ea(_0x5733c8, ["i32", "i32"], [])
          });
        }
        _0x1802b7(44372, _0x1d69ca.cccSet);
        _0x1802b7(44369, _0x1d69ca.cccSet);
        _0x1802b7(47276, _0x1d69ca.brightSet);
        var _0xf8bb8d = _0x36b6ea(function (_0x1805f1, _0x1cae9a, _0x1eabdc, _0x4ac040) {
          return _0x2fb957(_0x4a9bee, _0x1805f1, _0x1cae9a, _0x1eabdc, _0x4ac040);
        }, ["i32", "i32", "i32", "i32"], []);
        var _0x46b1f2 = _0x36b6ea(function (_0x2cb56d, _0x24ac51, _0x520823, _0x5f1f50) {
          return _0x2fb957(_0x265319, _0x2cb56d, _0x24ac51, _0x520823, _0x5f1f50);
        }, ["i32", "i32", "i32", "i32"], []);
        _0x47f208.push({
          slot: 50443,
          before: _0x4b6e77[50443],
          after: _0x36b6ea(function (_0x548660, _0x39e556) {
            return _0x2fb957(_0x538748, _0x548660, 0, 0, _0x39e556);
          }, ["i32", "i32"], [])
        });
        [[58119, _0x4bfaac], [58125, _0x451b48]].forEach(function (_0x2cf082) {
          var _0x10432e = _0x2cf082[0];
          var _0x53b4a8 = _0x2cf082[1];
          _0x47f208.push({
            slot: _0x10432e,
            before: _0x4b6e77[_0x10432e],
            after: _0x36b6ea(function (_0x5eee58, _0x2cd8cf) {
              return _0x2fb957(_0x53b4a8, _0x5eee58, 0, 0, _0x2cd8cf);
            }, ["i32", "i32"], [])
          });
        });
        _0x47f208.push({
          slot: 53853,
          before: _0x4b6e77[53853],
          after: _0x36b6ea(_0xc47036, ["i32", "i32"], ["i32"])
        });
        _0x47f208.push({
          slot: 53845,
          before: _0x4b6e77[53845],
          after: _0x36b6ea(_0x1e78e2, ["i32", "i32"], [])
        });
        _0x47f208.push({
          slot: 53836,
          before: _0x4b6e77[53836],
          after: _0x36b6ea(_0x6ebd09, ["i32", "i32"], [])
        });
        _0x47f208.push({
          slot: 66136,
          before: _0x4b6e77[66136],
          after: _0xf8bb8d
        });
        _0x47f208.push({
          slot: 46318,
          before: _0x4b6e77[46318],
          after: _0x46b1f2
        });
        try {
          if (_0x3770f5.length > 67581 && typeof _0x3770f5.get(67581) === "function") {
            _0x4b6e77[67581] = _0x3770f5.get(67581);
            _0x4b6e77.ori_67581 = _0x4b6e77[67581];
            _0x47f208.push({
              slot: 67581,
              before: _0x4b6e77[67581],
              after: _0x36b6ea(function (_0x2a2a67, _0x1b20ae, _0x25345e, _0x3f806f) {
                return _0x2fb957(_0x5e7a75, _0x2a2a67, _0x1b20ae, _0x25345e, _0x3f806f);
              }, ["i32", "i32", "i32", "i32"], [])
            });
          }
        } catch (_0x5641d6) {}
        if (_0x47f208.length !== 30 && _0x47f208.length !== 31) {
          throw new Error("expected 30 or 31 prepared hooks");
        }
        _0x4b6e77.ori_66136 = _0x4b6e77[66136];
        _0x4b6e77.ori_46318 = _0x4b6e77[46318];
        _0x383e0d = _0x3770f5;
        _0xc7e463 = _0x4b6e77;
        var _0x5c92be = [];
        try {
          for (var _0x332e38 = 0; _0x332e38 < _0x47f208.length; _0x332e38++) {
            if (_0x3770f5.get(_0x47f208[_0x332e38].slot) !== _0x47f208[_0x332e38].before) {
              throw new Error("slot changed during preparation: " + _0x47f208[_0x332e38].slot);
            }
          }
          for (var _0x236da0 = 0; _0x236da0 < _0x47f208.length; _0x236da0++) {
            _0x5c92be.push(_0x47f208[_0x236da0]);
            _0x3770f5.set(_0x47f208[_0x236da0].slot, _0x47f208[_0x236da0].after);
            if (_0x3770f5.get(_0x47f208[_0x236da0].slot) !== _0x47f208[_0x236da0].after) {
              throw new Error("table.set did not retain " + _0x47f208[_0x236da0].slot);
            }
          }
        } catch (_0x42cbc7) {
          var _0x720873 = true;
          for (var _0x574db5 = _0x5c92be.length - 1; _0x574db5 >= 0; _0x574db5--) {
            try {
              _0x3770f5.set(_0x5c92be[_0x574db5].slot, _0x5c92be[_0x574db5].before);
              if (_0x3770f5.get(_0x5c92be[_0x574db5].slot) !== _0x5c92be[_0x574db5].before) {
                _0x720873 = false;
              }
            } catch (_0x195cd7) {
              _0x720873 = false;
              _0xcd79d7("rollback " + _0x5c92be[_0x574db5].slot + ": " + _0x195cd7);
            }
          }
          if (!_0x720873) {
            _0x1d69ca.rollbackFailed = true;
            _0x1d69ca.mode = "rollback-failed";
          } else {
            _0x383e0d = null;
            _0xc7e463 = {};
          }
          throw _0x42cbc7;
        }
        _0x49c201 = _0xf8bb8d;
        _0x4d0ccf = _0x46b1f2;
        _0x1d69ca.installed = true;
        _0x1d69ca.mode = "full";
        return true;
      } catch (_0x47be77) {
        _0xcd79d7("install " + _0x47be77);
        return false;
      } finally {
        _0x580718 = false;
      }
    }
    function _0x23ef32(_0x3e6b7b, _0x24cc8d, _0x34d073) {
      if (!_0x1d69ca.installed || !_0x383e0d || _0x54d61e || _0x1d69ca.rollbackFailed) {
        return false;
      }
      var _0x2469dd = _0x383e0d.get(66136);
      var _0x1d6cd9 = _0x383e0d.get(46318);
      var _0x1bedb6 = _0x3e6b7b ? _0x49c201 : _0xc7e463.ori_66136;
      var _0xf0b799 = _0x24cc8d ? _0x4d0ccf : _0xc7e463.ori_46318;
      try {
        _0x383e0d.set(66136, _0x1bedb6);
        _0x383e0d.set(46318, _0xf0b799);
        if (_0x383e0d.get(66136) !== _0x1bedb6 || _0x383e0d.get(46318) !== _0xf0b799) {
          throw new Error("mode change was not retained");
        }
        _0x1d69ca.mode = _0x34d073;
        return true;
      } catch (_0x27944b) {
        var _0x58ddc5 = true;
        try {
          _0x383e0d.set(66136, _0x2469dd);
          if (_0x383e0d.get(66136) !== _0x2469dd) {
            _0x58ddc5 = false;
          }
        } catch (_0x10917a) {
          _0x58ddc5 = false;
        }
        try {
          _0x383e0d.set(46318, _0x1d6cd9);
          if (_0x383e0d.get(46318) !== _0x1d6cd9) {
            _0x58ddc5 = false;
          }
        } catch (_0x21b554) {
          _0x58ddc5 = false;
        }
        if (!_0x58ddc5) {
          _0x1d69ca.rollbackFailed = true;
          _0x1d69ca.mode = "rollback-failed";
        }
        _0xcd79d7("mode " + _0x34d073 + ": " + _0x27944b);
        return false;
      }
    }
    _0x1d69ca.deactivate = function () {
      return _0x23ef32(false, false, "passthrough");
    };
    _0x1d69ca.reactivate = function () {
      return _0x23ef32(true, true, "full");
    };
    _0x1d69ca.uberOnly = function () {
      return _0x23ef32(true, false, "uber-only");
    };
    _0x1d69ca.bloomOnly = function () {
      return _0x23ef32(false, true, "bloom-only");
    };
    _0x1d69ca.diag = function () {
      try {
        return JSON.parse(JSON.stringify({
          counts: _0x1d69ca.counts,
          errs: _0x1d69ca.errs,
          lastError: _0x1d69ca.lastError,
          firstNativeError: _0x45c246.firstNativeError || null,
          bglPatchedCount: _0x1d69ca.bglPatchedCount,
          bglEntriesWidened: _0x1d69ca.bglEntriesWidened,
          bglCalls: _0x1d69ca.bglCalls,
          uberBlitCalls: _0x1d69ca.uberBlitCalls,
          uberFallbackCalls: _0x1d69ca.uberFallbackCalls,
          bloomBlitCalls: _0x1d69ca.bloomBlitCalls,
          bloomFallbackCalls: _0x1d69ca.bloomFallbackCalls,
          fastNoisePassthruCalls: _0x1d69ca.fastNoisePassthruCalls,
          bloomCooldown: _0x1d69ca.bloomCooldown,
          lastUiState: _0x1d69ca.lastUiState,
          lastBloomStable: _0x1d69ca.lastBloomStable,
          rollbackFailed: _0x1d69ca.rollbackFailed,
          diag: _0x45c246
        }));
      } catch (_0xf51a31) {
        return {
          error: String(_0xf51a31).slice(0, 160)
        };
      }
    };
    _0x1d69ca.install = _0x322461;
    _0x1d69ca.readUiState905 = _0xdff137;
    if (_0x54d61e) {
      _0x1d69ca.mode = "off";
      return;
    }
    if (typeof window === "undefined") {
      try {
        _0x322461();
      } catch (_0x3311ab) {
        _0xcd79d7("install " + _0x3311ab);
      }
      return;
    }
    var _0x411887 = 0;
    var _0x4bfa62 = setInterval(function () {
      _0x411887++;
      try {
        if (_0x54d61e || _0x1d69ca.mode === "off" || _0x1d69ca.rollbackFailed) {
          clearInterval(_0x4bfa62);
          return;
        }
        if (_0x322461()) {
          clearInterval(_0x4bfa62);
        } else if (_0x411887 > 600) {
          clearInterval(_0x4bfa62);
          _0x1d69ca.mode = "failed";
          _0xcd79d7("table never appeared or installation did not complete");
        }
      } catch (_0x27c519) {
        _0xcd79d7("install " + _0x27c519);
        if (_0x411887 > 600) {
          clearInterval(_0x4bfa62);
          _0x1d69ca.mode = "failed";
        }
      }
    }, 500);
  })();
  (function () {
    var _0x39c6a4 = typeof window !== "undefined" ? window : globalThis;
    function _0x172be4() {
      try {
        var _0xb4f1f5 = _0x39c6a4.__postfxRestored905;
        if (!_0xb4f1f5 || _0xb4f1f5.__ssActiveMode919) {
          return true;
        }
        try {
          Object.defineProperty(_0xb4f1f5, "activeMode", {
            configurable: true,
            enumerable: true,
            get: function () {
              return this.mode;
            },
            set: function (_0x580280) {
              this.mode = _0x580280;
            }
          });
        } catch (_0x5883b4) {
          return false;
        }
        _0xb4f1f5.__ssActiveMode919 = true;
        return true;
      } catch (_0x3c43c3) {
        return false;
      }
    }
    try {
      if (_0x172be4() || typeof window === "undefined") {
        return;
      }
      var _0x487234 = 0;
      var _0x402499 = setInterval(function () {
        _0x487234++;
        try {
          if (_0x172be4() || _0x487234 > 240) {
            clearInterval(_0x402499);
          }
        } catch (_0x4f7fc5) {}
      }, 500);
    } catch (_0x49b454) {}
  })();
})(typeof window !== "undefined" ? window : globalThis);
(function (_0x4a17ea) {
  if (_0x4a17ea.__ssGameplay896Loaded || _0x4a17ea.__gameplayRestore896 && typeof _0x4a17ea.__gameplayRestore896.install === "function") {
    return;
  }
  _0x4a17ea.__ssGameplay896Loaded = true;
  (function (_0x3eb0e2) {
    'use strict';

    if (!_0x3eb0e2) {
      return;
    }
    if (_0x3eb0e2.__gameplayRestore896 && _0x3eb0e2.__gameplayRestore896.installed) {
      return;
    }
    var _0x3d17e7 = _0x3eb0e2.__gameplayRestore896 = _0x3eb0e2.__gameplayRestore933 = _0x3eb0e2.__gameplayRestore954 = {
      version: "954-guarded-v3-transactional",
      installed: false,
      mode: "pending",
      counts: {},
      errs: [],
      siblings: {},
      rollbackFailed: false
    };
    function _0xb34340(_0x55c388) {
      try {
        if (_0x3d17e7.errs.length < 12) {
          _0x3d17e7.errs.push(String(_0x55c388).slice(0, 160));
        }
      } catch (_0x32d8ac) {}
    }
    function _0x3feac8(_0x1e08ef) {
      try {
        _0x3d17e7.counts[_0x1e08ef] = (_0x3d17e7.counts[_0x1e08ef] || 0) + 1;
      } catch (_0x275470) {}
    }
    var _0x1a788d = false;
    try {
      _0x1a788d = !!_0x3eb0e2.location && !!/[?&]gameplay896=off(?:&|$)/.test(_0x3eb0e2.location.search);
    } catch (_0x37cf13) {}
    var _0x473092 = {
      i32: 127,
      i64: 126,
      f32: 125,
      f64: 124
    };
    function _0x254c0c(_0x44bd48) {
      var _0x204a7b = [];
      var _0x5af68d = _0x44bd48 >>> 0;
      do {
        var _0x4ca76c = _0x5af68d & 127;
        _0x5af68d >>>= 7;
        if (_0x5af68d !== 0) {
          _0x4ca76c |= 128;
        }
        _0x204a7b.push(_0x4ca76c);
      } while (_0x5af68d !== 0);
      return _0x204a7b;
    }
    function _0x75215(_0x15eaa0, _0x8d22c3, _0x1fe241) {
      if (typeof WebAssembly !== "object" || typeof WebAssembly.Module !== "function") {
        return _0x15eaa0;
      }
      if (typeof WebAssembly.Function === "function") {
        try {
          return new WebAssembly.Function({
            parameters: _0x8d22c3,
            results: _0x1fe241
          }, _0x15eaa0);
        } catch (_0x2a72ad) {}
      }
      var _0x13a46d = _0x8d22c3.map(function (_0x5ec6a5) {
        return _0x473092[_0x5ec6a5] || 127;
      });
      var _0x4d2962 = _0x1fe241.map(function (_0x5b42e) {
        return _0x473092[_0x5b42e] || 127;
      });
      var _0x4d40ec = [1, 96].concat(_0x254c0c(_0x13a46d.length), _0x13a46d, _0x254c0c(_0x4d2962.length), _0x4d2962);
      var _0x4079c8 = [1, 1, 101, 1, 102, 0, 0];
      var _0x484bbb = [1, 0];
      var _0xdcb3c2 = [1, 1, 119, 0, 1];
      var _0x5e3665 = [0];
      for (var _0x57901e = 0; _0x57901e < _0x13a46d.length; _0x57901e++) {
        _0x5e3665 = _0x5e3665.concat([32], _0x254c0c(_0x57901e));
      }
      _0x5e3665.push(16, 0, 11);
      var _0x12db14 = [1].concat(_0x254c0c(_0x5e3665.length), _0x5e3665);
      function _0xa67868(_0x148c2c, _0x1e6a9b) {
        return [_0x148c2c].concat(_0x254c0c(_0x1e6a9b.length), _0x1e6a9b);
      }
      var _0x262158 = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0].concat(_0xa67868(1, _0x4d40ec), _0xa67868(2, _0x4079c8), _0xa67868(3, _0x484bbb), _0xa67868(7, _0xdcb3c2), _0xa67868(10, _0x12db14)));
      return new WebAssembly.Instance(new WebAssembly.Module(_0x262158), {
        e: {
          f: _0x15eaa0
        }
      }).exports.w;
    }
    function _0x3014d9() {
      return _0x3eb0e2.unityInstance && _0x3eb0e2.unityInstance.Module || _0x3eb0e2.Module || null;
    }
    function _0x54c238() {
      try {
        var _0x2ccf71 = _0x3014d9();
        if (!_0x2ccf71) {
          return 0;
        }
        var _0x464573 = [_0x2ccf71.asm && _0x2ccf71.asm.Kk, _0x2ccf71.asm && _0x2ccf71.asm.il, _0x2ccf71.wasmMemory, _0x2ccf71.HEAPU8];
        for (var _0x585235 = 0; _0x585235 < _0x464573.length; _0x585235++) {
          var _0xb1e036 = _0x464573[_0x585235];
          if (_0xb1e036 && _0xb1e036.buffer && !_0xb1e036.buffer.detached && typeof _0xb1e036.buffer.byteLength === "number" && _0xb1e036.buffer.byteLength > 0) {
            return _0xb1e036.buffer.byteLength;
          }
        }
      } catch (_0xb7a272) {}
      return 0;
    }
    var _0x329189 = {
      56590: {
        p: ["i32", "i32", "i32"],
        r: ["i32"],
        kind: "identity",
        sibling: 56591,
        note: "trivial 1-param overload (returns this); rich nav logic live at 56591"
      },
      62428: {
        p: ["i32", "i32"],
        r: [],
        kind: "empty",
        sibling: 38928,
        note: "trivial 0-param ctor; 2-param PlayerData copy ctor live at 38928"
      },
      62041: {
        p: ["i32", "i32"],
        r: [],
        kind: "empty",
        sibling: 62038,
        note: "trivial 0-param ctor; rich ctors live at 62038/62039"
      },
      62052: {
        p: ["i32", "i32"],
        r: [],
        kind: "empty",
        sibling: 62049,
        note: "trivial 0-param ctor; rich ctors live at 62049/62050/62051"
      },
      55802: {
        p: ["i32", "i32"],
        r: [],
        kind: "empty",
        sibling: 55803,
        note: "trivial 0-param ctor; 5-field copy ctor live at 55803"
      },
      53487: {
        p: ["i32", "i32"],
        r: [],
        kind: "empty",
        sibling: 0,
        note: "GCManager::Awake: set_GCMode(0) has no WebGL binding (Boehm GC); stays no-op"
      },
      53488: {
        p: ["i32", "i32"],
        r: [],
        kind: "empty",
        sibling: 0,
        note: "GCManager::OnDestroy: set_GCMode(1) has no WebGL binding; stays no-op"
      }
    };
    var _0x19f180 = [56591, 38928, 62038, 62039, 62049, 62050, 62051, 55803];
    var _0x2d74a2 = Object.keys(_0x329189);
    var _0x5deb29 = null;
    var _0x5d8b93 = {};
    var _0x566fb1 = {};
    var _0x120845 = false;
    function _0x3efe2c(_0x4237d7, _0x338d33, _0x1d06d4) {
      var _0x211d8a = [];
      var _0x4b9d9e = [];
      try {
        for (var _0xf9c7a5 = 0; _0xf9c7a5 < _0x2d74a2.length; _0xf9c7a5++) {
          var _0x36e1ba = _0x2d74a2[_0xf9c7a5];
          var _0xbbd6eb = Number(_0x36e1ba);
          var _0x2f6d18 = _0x4237d7.get(_0xbbd6eb);
          if (typeof _0x2f6d18 !== "function" || typeof _0x338d33[_0x36e1ba] !== "function") {
            throw new Error("missing function at " + _0xbbd6eb);
          }
          if (_0x1d06d4 && _0x2f6d18 !== _0x5d8b93[_0x36e1ba] && _0x2f6d18 !== _0x566fb1[_0x36e1ba]) {
            throw new Error("slot ownership changed at " + _0xbbd6eb);
          }
          _0x211d8a.push({
            slot: _0xbbd6eb,
            before: _0x2f6d18,
            after: _0x338d33[_0x36e1ba]
          });
        }
        for (var _0x7e5577 = 0; _0x7e5577 < _0x211d8a.length; _0x7e5577++) {
          _0x4b9d9e.push(_0x211d8a[_0x7e5577]);
          _0x4237d7.set(_0x211d8a[_0x7e5577].slot, _0x211d8a[_0x7e5577].after);
          if (_0x4237d7.get(_0x211d8a[_0x7e5577].slot) !== _0x211d8a[_0x7e5577].after) {
            throw new Error("table.set did not retain " + _0x211d8a[_0x7e5577].slot);
          }
        }
        return true;
      } catch (_0x28abd5) {
        _0xb34340("transaction " + _0x28abd5);
        var _0x338693 = true;
        for (var _0x1cab97 = _0x4b9d9e.length - 1; _0x1cab97 >= 0; _0x1cab97--) {
          try {
            _0x4237d7.set(_0x4b9d9e[_0x1cab97].slot, _0x4b9d9e[_0x1cab97].before);
            if (_0x4237d7.get(_0x4b9d9e[_0x1cab97].slot) !== _0x4b9d9e[_0x1cab97].before) {
              _0x338693 = false;
            }
          } catch (_0x2c12fd) {
            _0x338693 = false;
            _0xb34340("rollback " + _0x4b9d9e[_0x1cab97].slot + ": " + _0x2c12fd);
          }
        }
        if (!_0x338693) {
          _0x3d17e7.rollbackFailed = true;
          _0x3d17e7.mode = "rollback-failed";
        }
        return false;
      }
    }
    function _0x11a199(_0x1c0af0) {
      var _0x2278ed = [];
      var _0x5559a5 = [];
      var _0x5a5bc3 = [_0x1c0af0, _0x1c0af0.asm, _0x1c0af0.asmLibraryArg];
      for (var _0x306a64 = 0; _0x306a64 < _0x5a5bc3.length; _0x306a64++) {
        var _0x14704d = _0x5a5bc3[_0x306a64];
        if (!_0x14704d) {
          continue;
        }
        var _0x134179;
        try {
          _0x134179 = Object.keys(_0x14704d);
        } catch (_0x232e72) {
          continue;
        }
        for (var _0x323558 = 0; _0x323558 < _0x134179.length; _0x323558++) {
          var _0x2112eb;
          try {
            _0x2112eb = _0x14704d[_0x134179[_0x323558]];
          } catch (_0x4dbfe5) {
            continue;
          }
          if (_0x2112eb && typeof _0x2112eb.get === "function" && typeof _0x2112eb.set === "function" && typeof _0x2112eb.length === "number" && _0x2278ed.indexOf(_0x2112eb) < 0) {
            _0x2278ed.push(_0x2112eb);
            _0x5559a5.push(_0x2112eb);
          }
        }
      }
      _0x5559a5.sort(function (_0x2983fd, _0x429f69) {
        return _0x429f69.length - _0x2983fd.length;
      });
      return _0x5559a5;
    }
    function _0x25633b(_0x35bf26, _0x2355ed, _0x3d8f31) {
      return function () {
        _0x3feac8("n_" + _0x35bf26);
        var _0x365c0f = 0;
        try {
          _0x365c0f = (arguments[0] | 0) >>> 0;
        } catch (_0x19a65a) {}
        if (!_0x365c0f) {
          _0x3feac8("nullThis_" + _0x35bf26);
        } else {
          var _0x5d2f83 = _0x54c238();
          if (_0x365c0f < 1024 || _0x5d2f83 && _0x365c0f >= _0x5d2f83) {
            _0x3feac8("oobSkip_" + _0x35bf26);
            if (_0x3d8f31 === "identity") {
              return 0;
            } else {
              return undefined;
            }
          }
        }
        try {
          return _0x2355ed.apply(null, arguments);
        } catch (_0x59f40f) {
          _0x3feac8("trap_" + _0x35bf26);
          _0xb34340("trap " + _0x35bf26);
          if (_0x3d8f31 === "identity") {
            return 0;
          } else {
            return undefined;
          }
        }
      };
    }
    function _0x1d8fb9() {
      if (_0x1a788d || _0x3d17e7.mode === "off" || _0x3d17e7.rollbackFailed || _0x120845) {
        return false;
      }
      if (_0x3d17e7.installed && _0x5deb29) {
        if (!_0x3efe2c(_0x5deb29, _0x566fb1, true)) {
          return false;
        }
        _0x3d17e7.mode = "guarded";
        return true;
      }
      var _0x395271 = _0x3014d9();
      if (!_0x395271) {
        return false;
      }
      _0x120845 = true;
      try {
        var _0x2acf7b = _0x11a199(_0x395271);
        var _0x504681 = null;
        var _0x51823c = null;
        for (var _0x40e9b6 = 0; _0x40e9b6 < _0x2acf7b.length; _0x40e9b6++) {
          var _0x5cf6c0 = _0x2acf7b[_0x40e9b6];
          var _0x2b8669 = {};
          var _0x21983a = true;
          for (var _0x37fa55 = 0; _0x37fa55 < _0x2d74a2.length; _0x37fa55++) {
            var _0x230572 = _0x2d74a2[_0x37fa55];
            var _0x47603a = Number(_0x230572);
            try {
              if (!(_0x47603a < _0x5cf6c0.length) || typeof _0x5cf6c0.get(_0x47603a) !== "function") {
                _0x21983a = false;
                break;
              }
              _0x2b8669[_0x230572] = _0x5cf6c0.get(_0x47603a);
            } catch (_0x1e0014) {
              _0x21983a = false;
              break;
            }
          }
          if (_0x21983a) {
            _0x504681 = _0x5cf6c0;
            _0x51823c = _0x2b8669;
            break;
          }
        }
        if (!_0x504681) {
          return false;
        }
        var _0x1f9380 = {};
        for (var _0x5587e7 = 0; _0x5587e7 < _0x2d74a2.length; _0x5587e7++) {
          var _0x34e420 = _0x2d74a2[_0x5587e7];
          var _0x5747a1 = _0x329189[_0x34e420];
          _0x1f9380[_0x34e420] = _0x75215(_0x25633b(_0x34e420, _0x51823c[_0x34e420], _0x5747a1.kind), _0x5747a1.p, _0x5747a1.r);
        }
        for (var _0xa5a346 = 0; _0xa5a346 < _0x2d74a2.length; _0xa5a346++) {
          if (_0x504681.get(Number(_0x2d74a2[_0xa5a346])) !== _0x51823c[_0x2d74a2[_0xa5a346]]) {
            _0xb34340("slot changed during preparation");
            return false;
          }
        }
        if (!_0x3efe2c(_0x504681, _0x1f9380, false)) {
          return false;
        }
        _0x5deb29 = _0x504681;
        _0x5d8b93 = _0x51823c;
        _0x566fb1 = _0x1f9380;
        for (var _0x2411c8 = 0; _0x2411c8 < _0x19f180.length; _0x2411c8++) {
          try {
            _0x3d17e7.siblings[_0x19f180[_0x2411c8]] = _0x19f180[_0x2411c8] < _0x5deb29.length && typeof _0x5deb29.get(_0x19f180[_0x2411c8]) === "function";
          } catch (_0x2ef221) {
            _0x3d17e7.siblings[_0x19f180[_0x2411c8]] = false;
            _0xb34340("sib " + _0x19f180[_0x2411c8]);
          }
        }
        _0x2d74a2.forEach(function (_0x4dc998) {
          _0x3feac8("wrapped_" + _0x4dc998);
        });
        _0x3d17e7.installed = true;
        _0x3d17e7.mode = "guarded";
        return true;
      } catch (_0x833619) {
        _0xb34340("install " + _0x833619);
        return false;
      } finally {
        _0x120845 = false;
      }
    }
    _0x3d17e7.install = _0x1d8fb9;
    _0x3d17e7.diag = function () {
      try {
        return JSON.parse(JSON.stringify({
          version: _0x3d17e7.version,
          installed: _0x3d17e7.installed,
          counts: _0x3d17e7.counts,
          errs: _0x3d17e7.errs,
          siblings: _0x3d17e7.siblings,
          mode: _0x3d17e7.mode,
          rollbackFailed: _0x3d17e7.rollbackFailed
        }));
      } catch (_0x119c94) {
        return {
          error: String(_0x119c94).slice(0, 160)
        };
      }
    };
    _0x3d17e7.release = function () {
      if (!_0x5deb29 || !_0x3d17e7.installed || _0x3d17e7.rollbackFailed || _0x120845) {
        return false;
      }
      if (!_0x3efe2c(_0x5deb29, _0x5d8b93, true)) {
        return false;
      }
      _0x3d17e7.mode = "released";
      return true;
    };
    _0x3d17e7.restore = function () {
      if (_0x1a788d || !_0x5deb29 || !_0x3d17e7.installed || _0x3d17e7.rollbackFailed || _0x120845) {
        return false;
      }
      if (!_0x3efe2c(_0x5deb29, _0x566fb1, true)) {
        return false;
      }
      _0x3d17e7.mode = "guarded";
      return true;
    };
    if (_0x1a788d) {
      _0x3d17e7.mode = "off";
      return;
    }
    if (typeof window === "undefined") {
      try {
        _0x1d8fb9();
      } catch (_0x4c68fe) {
        _0xb34340("install " + _0x4c68fe);
      }
      return;
    }
    var _0x29f5cf = 0;
    var _0xe9379c = setInterval(function () {
      _0x29f5cf++;
      try {
        if (_0x3d17e7.rollbackFailed || _0x1a788d) {
          clearInterval(_0xe9379c);
          return;
        }
        if (_0x1d8fb9()) {
          clearInterval(_0xe9379c);
        } else if (_0x29f5cf > 600) {
          clearInterval(_0xe9379c);
          _0x3d17e7.mode = "failed";
          _0xb34340("table never appeared or installation did not complete");
        }
      } catch (_0x190013) {
        _0xb34340("install " + _0x190013);
        if (_0x29f5cf > 600) {
          clearInterval(_0xe9379c);
          _0x3d17e7.mode = "failed";
        }
      }
    }, 500);
  })(typeof window !== "undefined" ? window : globalThis);
})(typeof window !== "undefined" ? window : globalThis);
(function (_0x45cc2e) {
  if (_0x45cc2e.__ssPm919Loaded || _0x45cc2e.__ssRootATk2dAndFsmParityPatch914) {
    return;
  }
  _0x45cc2e.__ssPm919Loaded = true;
  (function () {
    (function (_0x30d4ce) {
      'use strict';

      if (!_0x30d4ce) {
        return;
      }
      var _0x1aa208 = "__ssRootATk2dAndFsmParityPatch914";
      if (_0x30d4ce[_0x1aa208] && _0x30d4ce[_0x1aa208].installed && _0x30d4ce[_0x1aa208].hookedCount === 25) {
        return;
      }
      var _0x4c069a = _0x30d4ce[_0x1aa208] = _0x30d4ce.__ssRootATk2dAndFsmParityPatch933 = _0x30d4ce.__ssRootATk2dAndFsmParityPatch954 = _0x30d4ce[_0x1aa208] || {
        patchId: "914-root-a-tk2d-and-fsm-parity-v1",
        version: "954-unified-v4+compat920+gc-roots+transactional",
        installed: false,
        hookedCount: 0,
        completedCoSubscriptions: 0,
        triggeredCoSubscriptions: 0,
        dedupOnly: 0,
        delegateOpErrors: 0,
        delegateOpsMissing: 0,
        staleSwallowed: 0,
        guardFired: 0,
        guardFailOpen: 0,
        a1Calls: 0,
        awakeCalls: 0,
        preprocessCalls: 0,
        initCalls: 0,
        initTemplateCalls: 0,
        templateFsmFixedCount: 0,
        preprocessedResetCount: 0,
        multiWounderFixedCount: 0,
        addEventHandlersTriggeredCount: 0,
        addHandlersObserved: 0,
        hornetRewired: 0,
        hornetAlreadyOk: 0,
        memorySceneFixed: 0,
        memorySceneAlreadyOk: 0,
        memorySceneNeedleMissing: 0,
        compatApplied: 0,
        compatSkippedTargetMissing: 0,
        compatMissingTransition: 0,
        typeErrors: 0,
        hookedSlots: [],
        originals: {},
        notes: [],
        recent: [],
        chainedToPrior: []
      };
      _0x4c069a.version = "954-unified-v4+compat920+gc-roots+transactional";
      _0x4c069a.installing = false;
      _0x4c069a.rollbackFailed = !!_0x4c069a.rollbackFailed;
      _0x4c069a.guardCoverage = _0x4c069a.guardCoverage || {
        "Great Gourmand": {
          rows: 0,
          observed: 0
        },
        "Enclave Caretaker": {
          rows: 0,
          observed: 0
        },
        "Pilgrim Fisher": {
          rows: 0,
          observed: 0
        },
        "Last Conductor": {
          rows: 0,
          observed: 0
        }
      };
      try {
        if (!_0x30d4ce.__ssPlayMakerTemplateFloor913) {
          _0x30d4ce.__ssPlayMakerTemplateFloor913 = _0x4c069a;
        }
      } catch (_0x4575f3) {}
      try {
        if (!_0x30d4ce.__ssPlaymakerTemplateFloorPatch910) {
          _0x30d4ce.__ssPlaymakerTemplateFloorPatch910 = _0x4c069a;
        }
      } catch (_0x4ece37) {}
      var _0x3baa98 = ["__ssPlaymakerTemplateFloorPatch910", "__ssPlayMakerTemplateFloor912", "__ssPlayMakerTemplateFloor913", "__ssFsmWin64Parity911"];
      for (var _0x518ec3 = 0; _0x518ec3 < _0x3baa98.length; _0x518ec3++) {
        var _0x3e2c5d = _0x30d4ce[_0x3baa98[_0x518ec3]];
        if (_0x3e2c5d && _0x3e2c5d !== _0x4c069a && _0x3e2c5d.installed && _0x4c069a.chainedToPrior.indexOf(_0x3baa98[_0x518ec3]) < 0) {
          _0x4c069a.chainedToPrior.push(_0x3baa98[_0x518ec3]);
        }
      }
      function _0x4412cd(_0x79a2ab) {
        if (_0x4c069a.notes.length < 200) {
          _0x4c069a.notes.push(String(_0x79a2ab));
        }
      }
      function _0x18f798(_0x3ed17f) {
        _0x4c069a.recent.push(_0x3ed17f);
        if (_0x4c069a.recent.length > 80) {
          _0x4c069a.recent.shift();
        }
      }
      var _0x5623e3 = 30586;
      var _0x141a84 = 30298;
      var _0x1d15d1 = [{
        slot: 80923,
        spriteOff: 60,
        preGetSprite: 80921
      }, {
        slot: 80932,
        spriteOff: 64,
        preGetSprite: 80930
      }, {
        slot: 80941,
        spriteOff: 68,
        preGetSprite: 80939
      }, {
        slot: 80954,
        spriteOff: 68,
        preGetSprite: 80952
      }, {
        slot: 81187,
        spriteOff: 60,
        preGetSprite: 81185
      }, {
        slot: 81195,
        spriteOff: 72,
        preGetSprite: 81193
      }, {
        slot: 81179,
        spriteOff: 56,
        preGetSprite: 81177
      }];
      var _0x11e72f = [[80928, 60, 4, "V1.complete"], [80927, 60, 5, "V1.event"], [80937, 64, 4, "V2.complete"], [80936, 64, 5, "V2.event"], [80946, 68, 4, "V3.complete"], [80945, 68, 5, "V3.event"], [80959, 68, 4, "R.complete"], [80958, 68, 5, "R.event"], [81183, 56, 4, "W1.complete"], [81182, 56, 5, "W1.event"], [81191, 60, 4, "W2.complete"], [81190, 60, 5, "W2.event"], [81199, 72, 4, "W3.complete"], [81198, 72, 5, "W3.event"]];
      var _0x519c7d = 91612;
      var _0x5592f9 = 91613;
      var _0x4649b2 = 91614;
      var _0x8686fc = 91615;
      var _0x5b01e1 = 91617;
      var _0x245087 = "Memory_Silk_Heart_BellBeast";
      function _0x40a062(_0x4dab41) {
        var _0x1a9593 = [];
        _0x4dab41 >>>= 0;
        do {
          var _0x2c2808 = _0x4dab41 & 127;
          _0x4dab41 >>>= 7;
          if (_0x4dab41 !== 0) {
            _0x2c2808 |= 128;
          }
          _0x1a9593.push(_0x2c2808);
        } while (_0x4dab41 !== 0);
        return _0x1a9593;
      }
      function _0x589134(_0x262229, _0x38d3f1) {
        _0x262229.push(_0x38d3f1.length);
        for (var _0x4a2e7d = 0; _0x4a2e7d < _0x38d3f1.length; _0x4a2e7d++) {
          _0x262229.push(_0x38d3f1.charCodeAt(_0x4a2e7d) & 255);
        }
      }
      function _0x2b63fb(_0x4a5244) {
        var _0x4b4bf4 = {
          2: 0,
          4: 1,
          5: 2
        };
        var _0x219ab0 = [3, 96, 2, 127, 127, 0, 96, 4, 127, 127, 127, 127, 0, 96, 5, 127, 127, 127, 127, 127, 0];
        var _0x5065ff = _0x40a062(_0x4a5244.length);
        var _0x1dc268 = {};
        for (var _0x4e95f6 = 0; _0x4e95f6 < _0x4a5244.length; _0x4e95f6++) {
          var _0x25df32 = "f" + _0x4e95f6;
          _0x5065ff.push(1, 101);
          _0x589134(_0x5065ff, _0x25df32);
          _0x5065ff.push(0, _0x4b4bf4[_0x4a5244[_0x4e95f6].arity]);
          _0x1dc268[_0x25df32] = _0x4a5244[_0x4e95f6].js;
        }
        var _0x3e6ca4 = _0x40a062(_0x4a5244.length);
        for (var _0x39be81 = 0; _0x39be81 < _0x4a5244.length; _0x39be81++) {
          _0x3e6ca4.push(_0x4b4bf4[_0x4a5244[_0x39be81].arity]);
        }
        var _0x98d3c2 = _0x40a062(_0x4a5244.length);
        for (var _0x3438a8 = 0; _0x3438a8 < _0x4a5244.length; _0x3438a8++) {
          _0x589134(_0x98d3c2, "w" + _0x3438a8);
          _0x98d3c2.push(0);
          _0x98d3c2 = _0x98d3c2.concat(_0x40a062(_0x4a5244.length + _0x3438a8));
        }
        var _0x1436a0 = _0x40a062(_0x4a5244.length);
        for (var _0x37ec2d = 0; _0x37ec2d < _0x4a5244.length; _0x37ec2d++) {
          var _0x41301e = [0];
          for (var _0x48b70a = 0; _0x48b70a < _0x4a5244[_0x37ec2d].arity; _0x48b70a++) {
            _0x41301e.push(32, _0x48b70a);
          }
          _0x41301e = _0x41301e.concat([16], _0x40a062(_0x37ec2d), [11]);
          _0x1436a0 = _0x1436a0.concat(_0x40a062(_0x41301e.length), _0x41301e);
        }
        function _0x341bea(_0x70d51e, _0x56b358) {
          return [_0x70d51e].concat(_0x40a062(_0x56b358.length), _0x56b358);
        }
        var _0x207451 = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0].concat(_0x341bea(1, _0x219ab0), _0x341bea(2, _0x5065ff), _0x341bea(3, _0x3e6ca4), _0x341bea(7, _0x98d3c2), _0x341bea(10, _0x1436a0)));
        var _0x4b19a3 = new WebAssembly.Instance(new WebAssembly.Module(_0x207451), {
          e: _0x1dc268
        });
        return _0x4a5244.map(function (_0x3958aa, _0x1fc9a1) {
          return _0x4b19a3.exports["w" + _0x1fc9a1];
        });
      }
      function _0x33c4a8(_0x3dcd76, _0x1a000f) {
        if (typeof WebAssembly === "object" && typeof WebAssembly.Function === "function") {
          try {
            var _0xe9e7b5 = [];
            for (var _0x52d930 = 0; _0x52d930 < _0x1a000f; _0x52d930++) {
              _0xe9e7b5.push("i32");
            }
            return new WebAssembly.Function({
              parameters: _0xe9e7b5,
              results: []
            }, _0x3dcd76);
          } catch (_0x5820bc) {}
        }
        return _0x2b63fb([{
          arity: _0x1a000f,
          js: _0x3dcd76
        }])[0];
      }
      function _0x1f30b6() {
        return _0x30d4ce.unityInstance && _0x30d4ce.unityInstance.Module || _0x30d4ce.Module || null;
      }
      var _0xd1b187 = null;
      var _0x220da0 = null;
      var _0x113104 = null;
      var _0x33fc34 = null;
      function _0x222263() {
        var _0x5e0473 = null;
        try {
          var _0x4026bb = _0x1f30b6();
          if (_0x4026bb) {
            var _0x8322e7 = [_0x4026bb.asm && _0x4026bb.asm.Kk, _0x4026bb.asm && _0x4026bb.asm.il, _0x4026bb.wasmMemory, _0x4026bb.HEAPU8];
            for (var _0x274ce0 = 0; _0x274ce0 < _0x8322e7.length; _0x274ce0++) {
              var _0x4d8e61 = _0x8322e7[_0x274ce0];
              if (_0x4d8e61 && _0x4d8e61.buffer && !_0x4d8e61.buffer.detached && _0x4d8e61.buffer.byteLength > 0) {
                _0x5e0473 = _0x4d8e61.buffer;
                break;
              }
            }
          }
        } catch (_0x46c1fe) {}
        if (!(_0x5e0473 instanceof ArrayBuffer) || _0x5e0473.detached) {
          return null;
        }
        if (_0xd1b187 !== _0x5e0473) {
          _0xd1b187 = _0x5e0473;
          _0x220da0 = new Uint8Array(_0x5e0473);
          _0x113104 = new Uint16Array(_0x5e0473);
          _0x33fc34 = new Uint32Array(_0x5e0473);
        }
        return {
          buf: _0x5e0473,
          u8: _0x220da0,
          u16: _0x113104,
          u32: _0x33fc34
        };
      }
      var _0x1de22d = null;
      var _0x5cc981 = null;
      var _0x54470d = null;
      function _0x1eebb6() {
        try {
          var _0xecfbd7 = _0x1f30b6();
          if (!_0xecfbd7) {
            return null;
          }
          if (_0xecfbd7.asm && _0xecfbd7.asm.kl && typeof _0xecfbd7.asm.kl.get === "function") {
            return _0xecfbd7.asm.kl;
          }
          if (_0xecfbd7.wasmTable && typeof _0xecfbd7.wasmTable.get === "function") {
            return _0xecfbd7.wasmTable;
          }
        } catch (_0x55d5f9) {}
        return null;
      }
      function _0x3b944d(_0x1d5f58, _0x4b6473, _0x44e79e) {
        if (!_0x1d5f58 || !_0x1d5f58.buf || _0x1d5f58.buf.detached) {
          return false;
        }
        var _0x233cf6 = _0x4b6473 >>> 0;
        var _0x3d980c = _0x44e79e == null ? 16 : _0x44e79e;
        return _0x233cf6 >= 1024 && (_0x233cf6 & 3) === 0 && Number.isFinite(_0x3d980c) && _0x3d980c >= 0 && _0x233cf6 + _0x3d980c <= _0x1d5f58.buf.byteLength;
      }
      function _0x261cf9(_0x2ff3cb, _0xdde84b) {
        if (!_0x2ff3cb || !_0x2ff3cb.buf || _0x2ff3cb.buf.detached) {
          return 0;
        }
        var _0x34259b = _0xdde84b >>> 0;
        if (_0x34259b < 1024 || (_0x34259b & 3) !== 0 || _0x34259b + 4 > _0x2ff3cb.buf.byteLength) {
          return 0;
        }
        return _0x2ff3cb.u32[_0x34259b >>> 2] >>> 0;
      }
      function _0x395402(_0x529203, _0x374399, _0x5dd75c) {
        _0x374399 >>>= 0;
        if (!_0x3b944d(_0x529203, _0x374399, 12)) {
          return "";
        }
        var _0x180ceb = _0x529203.u32[_0x374399 + 8 >>> 2] | 0;
        if (_0x180ceb <= 0 || _0x180ceb > (_0x5dd75c || 96) || !_0x3b944d(_0x529203, _0x374399 + 12, _0x180ceb * 2)) {
          return "";
        }
        var _0x2b0718 = "";
        var _0x5b1e45 = _0x374399 + 12 >>> 1;
        for (var _0x278ed5 = 0; _0x278ed5 < _0x180ceb; _0x278ed5++) {
          _0x2b0718 += String.fromCharCode(_0x529203.u16[_0x5b1e45 + _0x278ed5]);
        }
        return _0x2b0718;
      }
      function _0x2f38cb(_0x23a1a1, _0x1bbb51, _0x408c45) {
        _0x1bbb51 >>>= 0;
        if (!_0x3b944d(_0x23a1a1, _0x1bbb51, 16)) {
          return null;
        }
        if (_0x261cf9(_0x23a1a1, _0x1bbb51 + 8) !== 0) {
          return null;
        }
        var _0x2aa488 = _0x23a1a1.u32[_0x1bbb51 + 12 >>> 2] | 0;
        if (_0x2aa488 < 0 || _0x2aa488 > (_0x408c45 || 128)) {
          return null;
        }
        if (!_0x3b944d(_0x23a1a1, _0x1bbb51, 16 + _0x2aa488 * 4)) {
          return null;
        }
        return {
          n: _0x2aa488,
          base: _0x1bbb51 + 16 >>> 0
        };
      }
      function _0x572697(_0x44c11a, _0x8dbb40) {
        _0x8dbb40 >>>= 0;
        if (!_0x3b944d(_0x44c11a, _0x8dbb40, 16)) {
          return null;
        }
        var _0x1d22f5 = _0x44c11a.u32[_0x8dbb40 + 12 >>> 2] | 0;
        var _0x33c29c = _0x261cf9(_0x44c11a, _0x8dbb40 + 8);
        var _0x56c4f2 = _0x2f38cb(_0x44c11a, _0x33c29c, 2048);
        if (!_0x56c4f2 || _0x1d22f5 < 0 || _0x1d22f5 > _0x56c4f2.n) {
          return null;
        }
        return {
          size: _0x1d22f5,
          items: _0x33c29c
        };
      }
      function _0xbd5918(_0x3b8379, _0x43a231, _0x4ce6bc) {
        return _0x395402(_0x3b8379, _0x261cf9(_0x3b8379, _0x43a231.items + 16 + _0x4ce6bc * 4), 64);
      }
      function _0x1c3d88(_0x292c98, _0xb7a86f, _0x2dee8c, _0x322875, _0x377c4f) {
        _0x292c98 >>>= 0;
        _0x2dee8c >>>= 0;
        _0x322875 >>>= 0;
        if (!_0x2dee8c || !_0x322875 || _0x2dee8c === _0x322875) {
          return;
        }
        if (typeof _0x5cc981 !== "function" || typeof _0x54470d !== "function") {
          _0x4c069a.delegateOpsMissing++;
          return;
        }
        var _0x3d2fff = _0x222263();
        if (!_0x3b944d(_0x3d2fff, _0x292c98, 68) || _0x261cf9(_0x3d2fff, _0x292c98 + _0xb7a86f) !== _0x322875) {
          return;
        }
        var _0x2b3729;
        try {
          _0x2b3729 = _0x5cc981(_0x2dee8c | 0, _0x322875 | 0, 0) >>> 0;
        } catch (_0x67a880) {
          _0x4c069a.delegateOpErrors++;
          return;
        }
        if (!_0x2b3729) {
          _0x4c069a.dedupOnly++;
          return;
        }
        _0x3d2fff = _0x222263();
        if (!_0x3b944d(_0x3d2fff, _0x292c98, 68) || _0x261cf9(_0x3d2fff, _0x292c98 + _0xb7a86f) !== _0x322875) {
          return;
        }
        var _0x1de8c0;
        try {
          _0x1de8c0 = _0x54470d(_0x2b3729 | 0, _0x322875 | 0, 0) >>> 0;
        } catch (_0x239e61) {
          _0x4c069a.delegateOpErrors++;
          return;
        }
        if (!_0x1de8c0) {
          _0x4c069a.delegateOpErrors++;
          return;
        }
        _0x3d2fff = _0x222263();
        if (!_0x3b944d(_0x3d2fff, _0x292c98, 68)) {
          _0x4c069a.delegateOpErrors++;
          return;
        }
        if (_0x261cf9(_0x3d2fff, _0x292c98 + _0xb7a86f) !== _0x322875) {
          return;
        }
        _0x3d2fff.u32[_0x292c98 + _0xb7a86f >>> 2] = _0x1de8c0;
        if (_0x377c4f === "C") {
          _0x4c069a.completedCoSubscriptions++;
        } else {
          _0x4c069a.triggeredCoSubscriptions++;
        }
      }
      function _0x2a44c3(_0x5d3d23, _0x1749e4, _0x1e010a) {
        return function (_0x14bce1, _0xb6e4aa) {
          _0x4c069a.a1Calls = (_0x4c069a.a1Calls || 0) + 1;
          _0x14bce1 >>>= 0;
          var _0x3eebfb = _0x222263();
          var _0x10859b = 0;
          var _0x422a68 = 0;
          var _0x286da4 = 0;
          try {
            if (_0x1e010a && _0x1de22d) {
              try {
                var _0x2b240a = _0x1de22d.get(_0x1e010a);
                if (typeof _0x2b240a === "function") {
                  _0x2b240a(_0x14bce1, 0);
                }
              } catch (_0x57afac) {}
              _0x3eebfb = _0x222263();
            }
            if (_0x3b944d(_0x3eebfb, _0x14bce1, _0x1749e4 + 4)) {
              var _0x3f3906 = _0x261cf9(_0x3eebfb, _0x14bce1 + _0x1749e4);
              if (_0x3f3906 && _0x3b944d(_0x3eebfb, _0x3f3906, 68)) {
                _0x10859b = _0x3f3906;
                _0x422a68 = _0x261cf9(_0x3eebfb, _0x3f3906 + 52);
                _0x286da4 = _0x261cf9(_0x3eebfb, _0x3f3906 + 56);
              }
            }
          } catch (_0x3f4cd8) {
            _0x10859b = 0;
          }
          var _0x287a5b = _0x1f30b6();
          var _0x15abe8 = _0x287a5b && _0x287a5b.asm;
          var _0x10af80 = !!_0x15abe8 && typeof _0x15abe8.dl === "function" && typeof _0x15abe8.fl === "function" && typeof _0x15abe8.el === "function";
          var _0x347510 = false;
          var _0x53aa97 = 0;
          var _0x22f1dd = true;
          try {
            if (_0x10af80 && (_0x422a68 || _0x286da4)) {
              try {
                _0x53aa97 = _0x15abe8.dl() >>> 0;
                _0x347510 = true;
                var _0x54ac95 = _0x15abe8.fl(16) >>> 0;
                _0x3eebfb = _0x222263();
                if (!_0x3b944d(_0x3eebfb, _0x54ac95, 16)) {
                  throw new Error("invalid delegate root spill");
                }
                _0x3eebfb.u32[_0x54ac95 >>> 2] = _0x422a68;
                _0x3eebfb.u32[_0x54ac95 + 4 >>> 2] = _0x286da4;
                _0x3eebfb.u32[_0x54ac95 + 8 >>> 2] = _0x10859b;
                _0x3eebfb.u32[_0x54ac95 + 12 >>> 2] = _0x14bce1;
              } catch (_0x18d195) {
                _0x4c069a.delegateOpErrors++;
                _0x22f1dd = false;
                _0x4412cd("A1 root spill failed: " + String(_0x18d195 && _0x18d195.message || _0x18d195));
                if (_0x347510) {
                  _0x15abe8.el(_0x53aa97);
                  _0x347510 = false;
                }
              }
            } else if (_0x422a68 || _0x286da4) {
              _0x22f1dd = false;
            }
            _0x5d3d23(_0x14bce1, _0xb6e4aa);
            if (!_0x10859b || !_0x22f1dd) {
              return;
            }
            try {
              _0x3eebfb = _0x222263();
              if (!_0x3b944d(_0x3eebfb, _0x14bce1, _0x1749e4 + 4) || !_0x3b944d(_0x3eebfb, _0x10859b, 68) || _0x261cf9(_0x3eebfb, _0x14bce1 + _0x1749e4) !== _0x10859b) {
                return;
              }
              _0x1c3d88(_0x10859b, 52, _0x422a68, _0x261cf9(_0x3eebfb, _0x10859b + 52), "C");
              _0x3eebfb = _0x222263();
              if (!_0x3b944d(_0x3eebfb, _0x14bce1, _0x1749e4 + 4) || !_0x3b944d(_0x3eebfb, _0x10859b, 68) || _0x261cf9(_0x3eebfb, _0x14bce1 + _0x1749e4) !== _0x10859b) {
                return;
              }
              _0x1c3d88(_0x10859b, 56, _0x286da4, _0x261cf9(_0x3eebfb, _0x10859b + 56), "T");
            } catch (_0xb2db97) {
              _0x4412cd("A1 combine failed: " + String(_0xb2db97 && _0xb2db97.message || _0xb2db97));
            }
          } finally {
            if (_0x347510) {
              try {
                _0x15abe8.el(_0x53aa97);
              } catch (_0x52dde5) {
                _0x4c069a.delegateOpErrors++;
                _0x4412cd("A1 stack restore failed: " + String(_0x52dde5 && _0x52dde5.message || _0x52dde5));
              }
            }
          }
        };
      }
      function _0x4d28cc(_0x119cca) {
        var _0x34777c = _0x222263();
        try {
          if (_0x3b944d(_0x34777c, _0x119cca, 32)) {
            var _0xfb75fd = _0x261cf9(_0x34777c, _0x119cca + 24);
            var _0x38f4f6 = _0x261cf9(_0x34777c, _0x119cca + 28);
            if (_0x38f4f6 && _0x3b944d(_0x34777c, _0x38f4f6, 168)) {
              var _0x32248d = _0x261cf9(_0x34777c, _0x38f4f6 + 164);
              if (_0xfb75fd !== 0 && _0x32248d !== _0xfb75fd) {
                _0x4c069a.staleSwallowed++;
                return true;
              }
              _0x4c069a.guardFired++;
            } else {
              _0x4c069a.guardFailOpen++;
            }
          } else {
            _0x4c069a.guardFailOpen++;
          }
        } catch (_0x2609e2) {
          _0x4c069a.guardFailOpen++;
        }
        return false;
      }
      function _0x4775ce(_0x52f326) {
        return function (_0x4c76f9, _0x16849e, _0x2fda74, _0x1f73bf) {
          _0x4c76f9 >>>= 0;
          if (_0x4d28cc(_0x4c76f9)) {
            return;
          }
          _0x52f326(_0x4c76f9, _0x16849e, _0x2fda74, _0x1f73bf);
        };
      }
      function _0x1ca40(_0x5922bf) {
        return function (_0x3c4fc1, _0x1c8d72, _0x130cd7, _0x170bf2, _0x3b6521) {
          _0x3c4fc1 >>>= 0;
          if (_0x4d28cc(_0x3c4fc1)) {
            return;
          }
          _0x5922bf(_0x3c4fc1, _0x1c8d72, _0x130cd7, _0x170bf2, _0x3b6521);
        };
      }
      function _0x1ce280(_0x2ff355, _0x36cdb3, _0xc54a20) {
        _0x36cdb3 >>>= 0;
        var _0x5efa7b = _0x2f38cb(_0x2ff355, _0x261cf9(_0x2ff355, _0x36cdb3 + 36), 512);
        if (!_0x5efa7b) {
          return 0;
        }
        for (var _0x12d680 = 0; _0x12d680 < _0x5efa7b.n; _0x12d680++) {
          var _0x8be07 = _0x261cf9(_0x2ff355, _0x5efa7b.base + _0x12d680 * 4);
          if (!_0x3b944d(_0x2ff355, _0x8be07, 84)) {
            continue;
          }
          if (_0x395402(_0x2ff355, _0x261cf9(_0x2ff355, _0x8be07 + 40), 96) === _0xc54a20) {
            return _0x8be07;
          }
        }
        return 0;
      }
      function _0x40fc76(_0x2bc91d, _0x2c8a8f, _0x1a5f5a, _0x3e1cdb, _0x36261f) {
        _0x2c8a8f >>>= 0;
        _0x3e1cdb >>>= 0;
        _0x36261f >>>= 0;
        var _0x46ec0c = {};
        if (!_0x3b944d(_0x2bc91d, _0x2c8a8f, 96)) {
          return [];
        }
        var _0x30876e = _0x2f38cb(_0x2bc91d, _0x261cf9(_0x2bc91d, _0x2c8a8f + 36), 512);
        if (!_0x30876e || _0x30876e.n <= 0) {
          return [];
        }
        for (var _0x3850ac = 0; _0x3850ac < _0x30876e.n; _0x3850ac++) {
          var _0x1d07fa = _0x261cf9(_0x2bc91d, _0x30876e.base + _0x3850ac * 4);
          if (!_0x3b944d(_0x2bc91d, _0x1d07fa, 84)) {
            continue;
          }
          var _0x29106a = _0x261cf9(_0x2bc91d, _0x1d07fa + 80);
          if (!_0x3b944d(_0x2bc91d, _0x29106a, 128)) {
            continue;
          }
          var _0x13e793 = _0x572697(_0x2bc91d, _0x261cf9(_0x2bc91d, _0x29106a + 8));
          if (_0x13e793) {
            for (var _0x2ae55f = 0; _0x2ae55f < Math.min(_0x13e793.size, 512); _0x2ae55f++) {
              var _0x4cc6d6 = _0xbd5918(_0x2bc91d, _0x13e793, _0x2ae55f);
              if (!_0x4cc6d6) {
                continue;
              }
              if (_0x4cc6d6.indexOf("Collision2d") >= 0 || _0x4cc6d6.indexOf("CollisionStay2d") >= 0) {
                _0x46ec0c.collision = 1;
              } else if (_0x4cc6d6.indexOf("Trigger2d") >= 0) {
                _0x46ec0c.trigger = 1;
              } else if (_0x4cc6d6 === "FixedUpdate" || _0x4cc6d6.indexOf("MovePosition2d") >= 0 || _0x4cc6d6.indexOf("SetVelocity2d") >= 0 || _0x4cc6d6.indexOf("Tween") >= 0 || _0x4cc6d6.indexOf("iTween") >= 0) {
                _0x46ec0c.fixedupdate = 1;
              }
            }
          }
          if (_0x395402(_0x2bc91d, _0x261cf9(_0x2bc91d, _0x1d07fa + 40), 64) === "Idle") {
            var _0x598c37 = _0x572697(_0x2bc91d, _0x261cf9(_0x2bc91d, _0x29106a + 120));
            if (_0x598c37 && _0x598c37.size >= 3) {
              var _0x3b639b = _0xbd5918(_0x2bc91d, _0x598c37, 0);
              var _0x399ad8 = _0xbd5918(_0x2bc91d, _0x598c37, 1);
              var _0x3361a4 = _0xbd5918(_0x2bc91d, _0x598c37, 2);
              if (_0x3b639b === "HIT" && _0x399ad8 === "COLLIDE" && _0x3361a4 === "HIT") {
                var _0x410d65 = _0x261cf9(_0x2bc91d, _0x598c37.items + 20);
                if (_0x410d65 !== 0) {
                  _0x2bc91d.u32[_0x598c37.items + 24 >>> 2] = _0x410d65;
                  _0x4c069a.multiWounderFixedCount++;
                  _0x18f798({
                    at: Date.now(),
                    tag: _0x1a5f5a,
                    part: "B",
                    fsm: _0x395402(_0x2bc91d, _0x261cf9(_0x2bc91d, _0x2c8a8f + 28), 64) || "?",
                    thisPtr: "0x" + _0x3e1cdb.toString(16),
                    templateBacked: _0x36261f !== 0,
                    fixed: "multiwounder-HIT->COLLIDE"
                  });
                }
              }
            }
          }
        }
        var _0x12da16 = [];
        if (_0x46ec0c.collision) {
          _0x12da16.push("collision");
        }
        if (_0x46ec0c.trigger) {
          _0x12da16.push("trigger");
        }
        if (_0x46ec0c.fixedupdate) {
          _0x12da16.push("fixedupdate");
        }
        return _0x12da16;
      }
      function _0x379cc0(_0x1cca17, _0x42f001) {
        _0x1cca17 >>>= 0;
        var _0x258498 = _0x222263();
        if (!_0x3b944d(_0x258498, _0x1cca17, 36)) {
          return;
        }
        var _0x2f245c = _0x261cf9(_0x258498, _0x1cca17 + 16);
        var _0x10d4b6 = _0x261cf9(_0x258498, _0x1cca17 + 20);
        var _0x21179e = _0x258498.u8[_0x1cca17 + 24] | 0;
        var _0x1c63dc = _0x10d4b6 !== 0;
        var _0x25a997 = _0x3b944d(_0x258498, _0x2f245c, 96) && (_0x258498.u8[_0x2f245c + 89] | 0) === 0;
        var _0x3a37f2 = _0x3b944d(_0x258498, _0x2f245c, 96) ? _0x40fc76(_0x258498, _0x2f245c, _0x42f001 + ":pre", _0x1cca17, _0x10d4b6) : [];
        var _0x52048b = false;
        if (_0x1c63dc || _0x25a997) {
          _0x258498.u8[_0x1cca17 + 24] = 0;
          _0x52048b = true;
          _0x4c069a.templateFsmFixedCount++;
        }
        if (_0x21179e === 1 && _0x3a37f2.length > 0 && _0x3b944d(_0x258498, _0x2f245c, 96)) {
          _0x258498.u8[_0x2f245c + 89] = 0;
          _0x258498.u8[_0x1cca17 + 24] = 0;
          _0x4c069a.preprocessedResetCount++;
          _0x52048b = true;
        }
        if (_0x52048b) {
          _0x4c069a.addEventHandlersTriggeredCount++;
          _0x18f798({
            at: Date.now(),
            tag: _0x42f001,
            part: "B",
            fsm: _0x3b944d(_0x258498, _0x2f245c, 96) ? _0x395402(_0x258498, _0x261cf9(_0x258498, _0x2f245c + 28), 64) || "?" : "?",
            thisPtr: "0x" + _0x1cca17.toString(16),
            templateBacked: _0x1c63dc,
            fixed: "ehca-cleared",
            kinds: _0x3a37f2
          });
        }
      }
      function _0x5bb34c(_0x2e75ce, _0x22ae98) {
        _0x2e75ce >>>= 0;
        var _0x2a15ec = _0x222263();
        if (!_0x3b944d(_0x2a15ec, _0x2e75ce, 36)) {
          return;
        }
        var _0x5c736d = _0x261cf9(_0x2a15ec, _0x2e75ce + 16);
        var _0x200fae = _0x261cf9(_0x2a15ec, _0x2e75ce + 20);
        if (_0x3b944d(_0x2a15ec, _0x5c736d, 96)) {
          _0x40fc76(_0x2a15ec, _0x5c736d, _0x22ae98 + ":post", _0x2e75ce, _0x200fae);
        }
      }
      function _0x58141e(_0x508125, _0x2048fd, _0x24e5f8, _0xb5a343, _0x1f6995) {
        if (_0x24e5f8 !== "Control") {
          return;
        }
        var _0x13606c = _0x1ce280(_0x508125, _0x2048fd, "Attack Antic");
        if (!_0x13606c) {
          return;
        }
        var _0x595950 = _0x1ce280(_0x508125, _0x2048fd, "Wound");
        var _0x39b055 = _0x2f38cb(_0x508125, _0x261cf9(_0x508125, _0x13606c + 72), 64);
        if (!_0x39b055) {
          return;
        }
        for (var _0x17a0fe = 0; _0x17a0fe < _0x39b055.n; _0x17a0fe++) {
          var _0x1fc910 = _0x261cf9(_0x508125, _0x39b055.base + _0x17a0fe * 4);
          if (!_0x3b944d(_0x508125, _0x1fc910, 24)) {
            continue;
          }
          var _0x1ea3dd = _0x261cf9(_0x508125, _0x1fc910 + 8);
          var _0x35cff1 = _0x3b944d(_0x508125, _0x1ea3dd, 12) ? _0x395402(_0x508125, _0x261cf9(_0x508125, _0x1ea3dd + 8), 48) : "";
          if (_0x35cff1 !== "NEXT") {
            continue;
          }
          var _0x21f500 = _0x395402(_0x508125, _0x261cf9(_0x508125, _0x1fc910 + 12), 96);
          if (_0x21f500 === "Wound") {
            if (_0x595950 && _0x261cf9(_0x508125, _0x1fc910 + 20) !== _0x595950) {
              _0x508125.u32[_0x1fc910 + 20 >>> 2] = _0x595950;
              _0x4c069a.hornetRewired++;
              _0x18f798({
                at: Date.now(),
                tag: "hornet",
                part: "C",
                phase: _0xb5a343,
                fsm: _0x24e5f8,
                thisPtr: "0x" + (_0x1f6995 >>> 0).toString(16),
                fixed: "Attack Antic -NEXT-> toFsmState => Wound (ptr-only)"
              });
            } else {
              _0x4c069a.hornetAlreadyOk++;
            }
            continue;
          }
          if (_0x21f500 !== "Start Attack" || !_0x595950) {
            continue;
          }
          _0x508125.u32[_0x1fc910 + 12 >>> 2] = _0x261cf9(_0x508125, _0x595950 + 40);
          _0x508125.u32[_0x1fc910 + 20 >>> 2] = _0x595950;
          _0x4c069a.hornetRewired++;
          _0x18f798({
            at: Date.now(),
            tag: "hornet",
            part: "C",
            phase: _0xb5a343,
            fsm: _0x24e5f8,
            thisPtr: "0x" + (_0x1f6995 >>> 0).toString(16),
            fixed: "Attack Antic -NEXT-> Start Attack => Wound"
          });
        }
      }
      function _0x1209f3(_0x1b7ac0, _0x2c3b84, _0x37c557) {
        var _0x122066 = _0x2f38cb(_0x1b7ac0, _0x261cf9(_0x1b7ac0, _0x2c3b84 + 36), 512);
        if (_0x122066) {
          for (var _0x20ffe2 = 0; _0x20ffe2 < _0x122066.n; _0x20ffe2++) {
            var _0x4de2cd = _0x261cf9(_0x1b7ac0, _0x122066.base + _0x20ffe2 * 4);
            if (!_0x3b944d(_0x1b7ac0, _0x4de2cd, 84)) {
              continue;
            }
            var _0x2a1b29 = _0x261cf9(_0x1b7ac0, _0x4de2cd + 40);
            if (_0x395402(_0x1b7ac0, _0x2a1b29, 96) === _0x37c557) {
              return _0x2a1b29;
            }
            var _0x95a206 = _0x261cf9(_0x1b7ac0, _0x4de2cd + 80);
            if (_0x3b944d(_0x1b7ac0, _0x95a206, 128)) {
              var _0x3b9b30 = _0x572697(_0x1b7ac0, _0x261cf9(_0x1b7ac0, _0x95a206 + 120));
              if (_0x3b9b30) {
                for (var _0x389256 = 0; _0x389256 < Math.min(_0x3b9b30.size, 512); _0x389256++) {
                  var _0x174329 = _0x261cf9(_0x1b7ac0, _0x3b9b30.items + 16 + _0x389256 * 4);
                  if (_0x395402(_0x1b7ac0, _0x174329, 96) === _0x37c557) {
                    return _0x174329;
                  }
                }
              }
            }
          }
        }
        var _0x134c5b = _0x2f38cb(_0x1b7ac0, _0x261cf9(_0x1b7ac0, _0x2c3b84 + 40), 128);
        if (_0x134c5b) {
          for (var _0x438798 = 0; _0x438798 < _0x134c5b.n; _0x438798++) {
            var _0x721a6f = _0x261cf9(_0x1b7ac0, _0x134c5b.base + _0x438798 * 4);
            if (!_0x3b944d(_0x1b7ac0, _0x721a6f, 12)) {
              continue;
            }
            var _0x599fdc = _0x261cf9(_0x1b7ac0, _0x721a6f + 8);
            if (_0x395402(_0x1b7ac0, _0x599fdc, 96) === _0x37c557) {
              return _0x599fdc;
            }
          }
        }
        return 0;
      }
      function _0x247de3(_0x424632, _0x2250fb) {
        _0x2250fb >>>= 0;
        if (!_0x3b944d(_0x424632, _0x2250fb, 40)) {
          return null;
        }
        var _0x59959f = _0x261cf9(_0x424632, _0x2250fb + 32);
        var _0x229a09 = _0x2f38cb(_0x424632, _0x59959f, 128);
        if (_0x229a09) {
          return _0x229a09;
        }
        if (!_0x3b944d(_0x424632, _0x59959f, 16)) {
          return null;
        }
        var _0x3376bf = _0x424632.u32[_0x59959f + 12 >>> 2] | 0;
        var _0x25a4e = _0x2f38cb(_0x424632, _0x261cf9(_0x424632, _0x59959f + 8), 256);
        if (_0x25a4e && _0x3376bf >= 0 && _0x3376bf <= _0x25a4e.n) {
          return {
            n: _0x3376bf,
            base: _0x25a4e.base
          };
        }
        return null;
      }
      function _0x56634c(_0x2e5a1f, _0x1d505, _0x3fa1bb) {
        var _0x234a11 = _0x247de3(_0x2e5a1f, _0x261cf9(_0x2e5a1f, _0x1d505 + 48));
        if (!_0x234a11) {
          return;
        }
        for (var _0x4e6757 = 0; _0x4e6757 < _0x234a11.n; _0x4e6757++) {
          var _0x3fdffa = _0x261cf9(_0x2e5a1f, _0x234a11.base + _0x4e6757 * 4);
          if (!_0x3b944d(_0x2e5a1f, _0x3fdffa, 32)) {
            continue;
          }
          if (_0x395402(_0x2e5a1f, _0x261cf9(_0x2e5a1f, _0x3fdffa + 12), 64) !== "Memory Scene") {
            continue;
          }
          if (_0x395402(_0x2e5a1f, _0x261cf9(_0x2e5a1f, _0x3fdffa + 28), 96) !== "") {
            _0x4c069a.memorySceneAlreadyOk++;
            continue;
          }
          var _0x3bc674 = 0;
          var _0x5e79f8 = _0x261cf9(_0x2e5a1f, _0x3fdffa + 24);
          var _0x1f7a36 = _0x395402(_0x2e5a1f, _0x5e79f8, 96);
          if (_0x1f7a36.indexOf("Memory_") === 0) {
            _0x3bc674 = _0x5e79f8;
          } else {
            _0x3bc674 = _0x1209f3(_0x2e5a1f, _0x1d505, _0x245087);
          }
          if (!_0x3bc674) {
            _0x4c069a.memorySceneNeedleMissing++;
            continue;
          }
          var _0x695fe = _0x395402(_0x2e5a1f, _0x3bc674, 96) || _0x245087;
          _0x2e5a1f.u32[_0x3fdffa + 28 >>> 2] = _0x3bc674;
          if (_0x261cf9(_0x2e5a1f, _0x3fdffa + 24) === 0) {
            _0x2e5a1f.u32[_0x3fdffa + 24 >>> 2] = _0x3bc674;
          }
          _0x4c069a.memorySceneFixed++;
          _0x18f798({
            at: Date.now(),
            tag: "memory-scene",
            part: "C",
            thisPtr: "0x" + (_0x3fa1bb >>> 0).toString(16),
            fixed: "Memory Scene => " + _0x695fe
          });
        }
      }
      var _0x3e61b6 = [["Bench Control", "Rest Burst", "FINISHED", "<NONE>", "Update Map", 98, 88, 44], ["Bench Control", "Current Map Zone", "FINISHED", "Update Map", "Start Rest", 98, 88, 44], ["Bench Control", "Override Map Zone", "FINISHED", "Update Map", "Start Rest", 98, 88, 44], ["Attack", "Hop Up?", "PRAY", "<NONE>", "Pray", 18, 9, 17], ["FSM", "Wait", "ACT 3 COLLECTED", "<NONE>", "Hide Purple Quill", 1, 1, 1]];
      _0x4c069a.compatPatterns = _0x3e61b6;
      _0x4c069a.addGuardPattern = function (_0x22e9ac) {
        if (_0x22e9ac && _0x22e9ac.length >= 5) {
          _0x3e61b6.push(_0x22e9ac);
          return _0x3e61b6.length;
        }
        return -1;
      };
      function _0x39141f(_0x5ab33b, _0x5240b2, _0x439575, _0x4506bf, _0x3cf378) {
        for (var _0x245f75 = 0; _0x245f75 < _0x3e61b6.length; _0x245f75++) {
          var _0x564bcf = _0x3e61b6[_0x245f75];
          if (_0x564bcf[0] !== _0x439575) {
            continue;
          }
          var _0x57f1bd = _0x1ce280(_0x5ab33b, _0x5240b2, _0x564bcf[1]);
          if (!_0x57f1bd) {
            continue;
          }
          var _0x12b126 = _0x2f38cb(_0x5ab33b, _0x261cf9(_0x5ab33b, _0x57f1bd + 72), 64);
          if (!_0x12b126) {
            continue;
          }
          var _0x326405 = false;
          for (var _0x2b3b23 = 0; _0x2b3b23 < _0x12b126.n; _0x2b3b23++) {
            var _0x49ce1f = _0x261cf9(_0x5ab33b, _0x12b126.base + _0x2b3b23 * 4);
            if (!_0x3b944d(_0x5ab33b, _0x49ce1f, 24)) {
              continue;
            }
            var _0x5b8eac = _0x261cf9(_0x5ab33b, _0x49ce1f + 8);
            var _0x1441fc = _0x3b944d(_0x5ab33b, _0x5b8eac, 12) ? _0x395402(_0x5ab33b, _0x261cf9(_0x5ab33b, _0x5b8eac + 8), 48) : "";
            if (_0x1441fc !== _0x564bcf[2]) {
              continue;
            }
            _0x326405 = true;
            var _0x28dc0f = _0x395402(_0x5ab33b, _0x261cf9(_0x5ab33b, _0x49ce1f + 12), 96);
            if (_0x28dc0f === _0x564bcf[4]) {
              var _0x154bb0 = _0x1ce280(_0x5ab33b, _0x5240b2, _0x564bcf[4]);
              if (_0x154bb0 && _0x261cf9(_0x5ab33b, _0x49ce1f + 20) !== _0x154bb0) {
                _0x5ab33b.u32[_0x49ce1f + 20 >>> 2] = _0x154bb0;
                _0x4c069a.compatApplied++;
                _0x18f798({
                  at: Date.now(),
                  tag: "compat",
                  part: "C",
                  phase: _0x4506bf,
                  fsm: _0x439575,
                  state: _0x564bcf[1],
                  event: _0x564bcf[2],
                  fixed: "toFsmState => " + _0x564bcf[4] + " (ptr-only)",
                  thisPtr: "0x" + (_0x3cf378 >>> 0).toString(16)
                });
              }
              continue;
            }
            if (_0x28dc0f !== _0x564bcf[3]) {
              continue;
            }
            var _0x126330 = _0x1ce280(_0x5ab33b, _0x5240b2, _0x564bcf[4]);
            if (!_0x126330) {
              _0x4c069a.compatSkippedTargetMissing++;
              continue;
            }
            _0x5ab33b.u32[_0x49ce1f + 12 >>> 2] = _0x261cf9(_0x5ab33b, _0x126330 + 40);
            _0x5ab33b.u32[_0x49ce1f + 20 >>> 2] = _0x126330;
            _0x4c069a.compatApplied++;
            _0x18f798({
              at: Date.now(),
              tag: "compat",
              part: "C",
              phase: _0x4506bf,
              fsm: _0x439575,
              state: _0x564bcf[1],
              event: _0x564bcf[2],
              fixed: _0x564bcf[3] + " => " + _0x564bcf[4],
              thisPtr: "0x" + (_0x3cf378 >>> 0).toString(16)
            });
          }
          if (!_0x326405 && _0x564bcf[3] === "<NONE>") {
            _0x4c069a.compatMissingTransition++;
          }
        }
        for (var _0x41843d in _0x4c069a.guardCoverage) {
          if (_0x439575 && _0x439575.indexOf(_0x41843d) >= 0) {
            _0x4c069a.guardCoverage[_0x41843d].observed++;
          }
        }
      }
      function _0x4d6bfe(_0x5a8777, _0x24d1ce) {
        _0x5a8777 >>>= 0;
        var _0x13ed7a = _0x222263();
        if (!_0x3b944d(_0x13ed7a, _0x5a8777, 36)) {
          return;
        }
        var _0x23446d = _0x261cf9(_0x13ed7a, _0x5a8777 + 16);
        if (!_0x3b944d(_0x13ed7a, _0x23446d, 176)) {
          return;
        }
        var _0x82d1e1 = _0x395402(_0x13ed7a, _0x261cf9(_0x13ed7a, _0x23446d + 28), 64);
        try {
          _0x58141e(_0x13ed7a, _0x23446d, _0x82d1e1, _0x24d1ce, _0x5a8777);
        } catch (_0x5706ac) {}
        try {
          _0x56634c(_0x13ed7a, _0x23446d, _0x5a8777);
        } catch (_0x402a61) {}
        if (_0x24d1ce === "post") {
          try {
            _0x39141f(_0x13ed7a, _0x23446d, _0x82d1e1, _0x24d1ce, _0x5a8777);
          } catch (_0x1dd228) {}
        }
      }
      function _0x88022a(_0x2faca1) {
        var _0x2da9a7 = [];
        function _0x3fdd10(_0x2c374f, _0x57c3d6, _0x3f32a2) {
          if (_0x4c069a.originals[_0x2c374f]) {
            return;
          }
          if (typeof _0x2faca1.length === "number" && _0x2c374f >= _0x2faca1.length) {
            _0x4412cd("slot " + _0x2c374f + " beyond table length");
            return;
          }
          var _0x5188b6;
          try {
            _0x5188b6 = _0x2faca1.get(_0x2c374f);
          } catch (_0x36509e) {
            return;
          }
          if (typeof _0x5188b6 !== "function") {
            return;
          }
          _0x2da9a7.push({
            slot: _0x2c374f,
            arity: _0x57c3d6,
            orig: _0x5188b6,
            make: _0x3f32a2
          });
        }
        _0x11e72f.forEach(function (_0x41a697) {
          _0x3fdd10(_0x41a697[0], _0x41a697[2], function (_0x2c722e) {
            if (_0x41a697[2] === 4) {
              return _0x4775ce(_0x2c722e);
            } else {
              return _0x1ca40(_0x2c722e);
            }
          });
        });
        _0x1d15d1.forEach(function (_0x5d98cb) {
          _0x3fdd10(_0x5d98cb.slot, 2, function (_0x400a8b) {
            return _0x2a44c3(_0x400a8b, _0x5d98cb.spriteOff, _0x5d98cb.preGetSprite);
          });
        });
        _0x3fdd10(_0x519c7d, 2, function (_0xbd5f4d) {
          return function (_0x52c2e6, _0x4a360e) {
            _0x4c069a.awakeCalls++;
            try {
              _0x379cc0(_0x52c2e6 >>> 0, "Awake");
            } catch (_0x232103) {}
            try {
              _0x4d6bfe(_0x52c2e6 >>> 0, "pre");
            } catch (_0x2b5414) {}
            _0xbd5f4d(_0x52c2e6, _0x4a360e);
            try {
              _0x5bb34c(_0x52c2e6 >>> 0, "Awake");
            } catch (_0x2a31c7) {}
            try {
              _0x4d6bfe(_0x52c2e6 >>> 0, "post");
            } catch (_0xbe94ca) {}
          };
        });
        _0x3fdd10(_0x4649b2, 2, function (_0x5c469e) {
          return function (_0x4c0ebb, _0x5455b6) {
            _0x4c069a.initCalls++;
            try {
              _0x379cc0(_0x4c0ebb >>> 0, "Init");
            } catch (_0x2e7aff) {}
            try {
              _0x4d6bfe(_0x4c0ebb >>> 0, "pre");
            } catch (_0x449910) {}
            _0x5c469e(_0x4c0ebb, _0x5455b6);
            try {
              _0x5bb34c(_0x4c0ebb >>> 0, "Init");
            } catch (_0x24a68f) {}
            try {
              _0x4d6bfe(_0x4c0ebb >>> 0, "post");
            } catch (_0x15234b) {}
          };
        });
        _0x3fdd10(_0x8686fc, 2, function (_0xee4609) {
          return function (_0xeabbac, _0x31d6c3) {
            _0x4c069a.initTemplateCalls++;
            _0xee4609(_0xeabbac, _0x31d6c3);
            try {
              _0x5bb34c(_0xeabbac >>> 0, "InitTemplate");
            } catch (_0x2d4586) {}
            try {
              _0x4d6bfe(_0xeabbac >>> 0, "post");
            } catch (_0x14b593) {}
          };
        });
        _0x3fdd10(_0x5b01e1, 2, function (_0x26cc2e) {
          return function (_0x4ab1e1, _0x1f8c92) {
            _0x4c069a.addHandlersObserved++;
            _0x26cc2e(_0x4ab1e1, _0x1f8c92);
          };
        });
        return _0x2da9a7;
      }
      var _0x30e9d3 = _0x11e72f.map(function (_0x1dda9c) {
        return _0x1dda9c[0];
      }).concat(_0x1d15d1.map(function (_0x3745b0) {
        return _0x3745b0.slot;
      }), [_0x519c7d, _0x4649b2, _0x8686fc, _0x5b01e1]);
      function _0x5bb1fd() {
        if (_0x4c069a.installing || _0x4c069a.rollbackFailed) {
          return false;
        }
        var _0x46a2db = _0x1eebb6();
        if (!_0x46a2db) {
          return false;
        }
        if (_0x4c069a.hookedTable && _0x4c069a.hookedTable !== _0x46a2db && _0x4c069a.hookedSlots.length > 0) {
          _0x4412cd("table changed while existing hooks remain owned");
          return false;
        }
        _0x4c069a.hookedTable = _0x46a2db;
        _0x1de22d = _0x46a2db;
        if (_0x4c069a.installed && _0x4c069a.hookedCount === 25) {
          return true;
        }
        try {
          for (var _0x589e26 = 0; _0x589e26 < _0x30e9d3.length; _0x589e26++) {
            var _0x43ecb0 = _0x30e9d3[_0x589e26];
            if (typeof _0x46a2db.length === "number" && _0x43ecb0 >= _0x46a2db.length || typeof _0x46a2db.get(_0x43ecb0) !== "function") {
              return false;
            }
          }
        } catch (_0x3f3087) {
          return false;
        }
        _0x5cc981 = null;
        _0x54470d = null;
        try {
          var _0x2ff3b3 = _0x46a2db.get(_0x5623e3);
          var _0x4d042f = _0x46a2db.get(_0x141a84);
          if (typeof _0x2ff3b3 === "function") {
            _0x5cc981 = _0x2ff3b3;
          }
          if (typeof _0x4d042f === "function") {
            _0x54470d = _0x4d042f;
          }
        } catch (_0x3b7cd2) {}
        if (typeof _0x5cc981 !== "function" || typeof _0x54470d !== "function") {
          _0x4412cd("Delegate.Remove/Combine slots unavailable; A1 will fail open");
        }
        _0x4c069a.installing = true;
        try {
          var _0x64e232 = _0x88022a(_0x46a2db);
          if (_0x64e232.length + _0x4c069a.hookedSlots.length !== 25) {
            return false;
          }
          if (!_0x64e232.length) {
            _0x4c069a.hookedCount = _0x4c069a.hookedSlots.length;
            _0x4c069a.installed = _0x4c069a.hookedCount === 25;
            return _0x4c069a.installed;
          }
          var _0x171cf6 = _0x64e232.map(function (_0x53ccab) {
            return {
              arity: _0x53ccab.arity,
              js: _0x53ccab.make(_0x53ccab.orig)
            };
          });
          var _0x3042c3;
          var _0x2c0350 = typeof WebAssembly !== "undefined" && typeof WebAssembly.Table === "function" && _0x46a2db instanceof WebAssembly.Table;
          if (!_0x2c0350) {
            _0x3042c3 = _0x171cf6.map(function (_0x2045e2) {
              return _0x2045e2.js;
            });
          } else {
            try {
              _0x3042c3 = _0x2b63fb(_0x171cf6);
              _0x4c069a.trampolineBatches = (_0x4c069a.trampolineBatches || 0) + 1;
            } catch (_0x20d40c) {
              _0x4412cd("single-module build failed, per-hook fallback: " + String(_0x20d40c && _0x20d40c.message || _0x20d40c));
              _0x3042c3 = _0x171cf6.map(function (_0x363649) {
                try {
                  return _0x33c4a8(_0x363649.js, _0x363649.arity);
                } catch (_0x3c6da1) {
                  return null;
                }
              });
            }
          }
          if (_0x3042c3.some(function (_0x3de985) {
            return typeof _0x3de985 !== "function";
          })) {
            _0x4c069a.typeErrors++;
            return false;
          }
          var _0x40951d = [];
          try {
            for (var _0x5b226d = 0; _0x5b226d < _0x64e232.length; _0x5b226d++) {
              if (_0x46a2db.get(_0x64e232[_0x5b226d].slot) !== _0x64e232[_0x5b226d].orig) {
                throw new Error("slot changed during preparation: " + _0x64e232[_0x5b226d].slot);
              }
            }
            for (var _0x21f1b7 = 0; _0x21f1b7 < _0x64e232.length; _0x21f1b7++) {
              try {
                _0x3042c3[_0x21f1b7].__ss914 = true;
                _0x3042c3[_0x21f1b7].__ss954 = true;
              } catch (_0x4d59fe) {}
              _0x40951d.push(_0x21f1b7);
              _0x46a2db.set(_0x64e232[_0x21f1b7].slot, _0x3042c3[_0x21f1b7]);
              if (_0x46a2db.get(_0x64e232[_0x21f1b7].slot) !== _0x3042c3[_0x21f1b7]) {
                throw new Error("table.set did not retain " + _0x64e232[_0x21f1b7].slot);
              }
            }
          } catch (_0x344b89) {
            _0x4c069a.typeErrors++;
            _0x4412cd("hook installation failed: " + String(_0x344b89 && _0x344b89.message || _0x344b89));
            var _0x2bd931 = true;
            for (var _0x4556cf = _0x40951d.length - 1; _0x4556cf >= 0; _0x4556cf--) {
              var _0x4aa576 = _0x40951d[_0x4556cf];
              try {
                _0x46a2db.set(_0x64e232[_0x4aa576].slot, _0x64e232[_0x4aa576].orig);
                if (_0x46a2db.get(_0x64e232[_0x4aa576].slot) !== _0x64e232[_0x4aa576].orig) {
                  _0x2bd931 = false;
                }
              } catch (_0x548bf8) {
                _0x2bd931 = false;
                _0x4412cd("rollback failed at " + _0x64e232[_0x4aa576].slot + ": " + String(_0x548bf8 && _0x548bf8.message || _0x548bf8));
              }
            }
            _0x4c069a.rollbackFailed = !_0x2bd931;
            _0x4c069a.installed = false;
            return false;
          }
          for (var _0x4435b0 = 0; _0x4435b0 < _0x64e232.length; _0x4435b0++) {
            _0x4c069a.originals[_0x64e232[_0x4435b0].slot] = _0x64e232[_0x4435b0].orig;
            if (_0x4c069a.hookedSlots.indexOf(_0x64e232[_0x4435b0].slot) < 0) {
              _0x4c069a.hookedSlots.push(_0x64e232[_0x4435b0].slot);
            }
          }
          if (_0x2c0350 && !_0x4c069a.originals[_0x5592f9] && (typeof _0x46a2db.length !== "number" || _0x5592f9 < _0x46a2db.length)) {
            try {
              var _0x316d80 = _0x46a2db.get(_0x5592f9);
              if (typeof _0x316d80 === "function") {
                var _0xf119bb = _0x33c4a8(function (_0x4da504, _0x10e855) {
                  _0x4c069a.preprocessCalls = (_0x4c069a.preprocessCalls || 0) + 1;
                  try {
                    _0x379cc0(_0x4da504 >>> 0, "Preprocess");
                  } catch (_0x46b806) {}
                  try {
                    _0x4d6bfe(_0x4da504 >>> 0, "pre");
                  } catch (_0x1cdc50) {}
                  _0x316d80(_0x4da504, _0x10e855);
                  try {
                    _0x5bb34c(_0x4da504 >>> 0, "Preprocess");
                  } catch (_0x39e425) {}
                  try {
                    _0x4d6bfe(_0x4da504 >>> 0, "post");
                  } catch (_0x12e26d) {}
                }, 2);
                _0x46a2db.set(_0x5592f9, _0xf119bb);
                if (_0x46a2db.get(_0x5592f9) === _0xf119bb) {
                  _0x4c069a.originals[_0x5592f9] = _0x316d80;
                  _0x4c069a.preprocessHooked = true;
                }
              }
            } catch (_0x57d8c5) {
              _0x4412cd("Preprocess 91613 hook failed: " + String(_0x57d8c5 && _0x57d8c5.message || _0x57d8c5));
            }
          }
          _0x4c069a.hookedCount = _0x4c069a.hookedSlots.length;
          _0x4c069a.installed = _0x4c069a.hookedCount === 25;
          if (_0x4c069a.installed && !_0x4c069a.installedAt) {
            _0x4c069a.installedAt = new Date().toISOString();
          }
          return _0x4c069a.installed;
        } finally {
          _0x4c069a.installing = false;
        }
      }
      _0x4c069a.hookAll = _0x5bb1fd;
      _0x4c069a.slots = {
        remove: _0x5623e3,
        combine: _0x141a84,
        a1: _0x1d15d1.map(function (_0x204eb8) {
          return _0x204eb8.slot;
        }),
        a2: _0x11e72f.map(function (_0x4377ce) {
          return _0x4377ce[0];
        }),
        awake: _0x519c7d,
        init: _0x4649b2,
        initTemplate: _0x8686fc,
        addHandlers: _0x5b01e1
      };
      try {
        _0x5bb1fd();
      } catch (_0x316e3c) {}
      var _0x3d0f69 = 0;
      var _0x23e8db = typeof window === "undefined" ? null : setInterval(function () {
        _0x3d0f69++;
        var _0x32b0f4 = false;
        try {
          _0x32b0f4 = _0x5bb1fd();
        } catch (_0x58348a) {}
        if (_0x32b0f4 || _0x4c069a.rollbackFailed || _0x3d0f69 >= 240) {
          try {
            clearInterval(_0x23e8db);
          } catch (_0x41fda4) {}
          if (_0x32b0f4) {
            _0x4412cd("hooked after " + _0x3d0f69 + " poll(s)");
          }
        }
      }, 500);
      _0x30d4ce.__ssRootATk2dAndFsmParityStatus954 = _0x30d4ce.__ssRootATk2dAndFsmParityStatus933 = _0x30d4ce.__ssRootATk2dAndFsmParityStatus914 = function () {
        try {
          _0x5bb1fd();
        } catch (_0x1226b6) {}
        return {
          patchId: _0x4c069a.patchId,
          version: _0x4c069a.version,
          installed: _0x4c069a.installed,
          installedAt: _0x4c069a.installedAt,
          hookedCount: _0x4c069a.hookedCount,
          hookedSlots: _0x4c069a.hookedSlots.slice(),
          chainedToPrior: _0x4c069a.chainedToPrior.slice(),
          completedCoSubscriptions: _0x4c069a.completedCoSubscriptions,
          triggeredCoSubscriptions: _0x4c069a.triggeredCoSubscriptions,
          dedupOnly: _0x4c069a.dedupOnly,
          delegateOpErrors: _0x4c069a.delegateOpErrors,
          delegateOpsMissing: _0x4c069a.delegateOpsMissing,
          staleSwallowed: _0x4c069a.staleSwallowed,
          guardFired: _0x4c069a.guardFired,
          guardFailOpen: _0x4c069a.guardFailOpen,
          awakeCalls: _0x4c069a.awakeCalls,
          initCalls: _0x4c069a.initCalls,
          initTemplateCalls: _0x4c069a.initTemplateCalls,
          templateFsmFixedCount: _0x4c069a.templateFsmFixedCount,
          preprocessedResetCount: _0x4c069a.preprocessedResetCount,
          multiWounderFixedCount: _0x4c069a.multiWounderFixedCount,
          addEventHandlersTriggeredCount: _0x4c069a.addEventHandlersTriggeredCount,
          addHandlersObserved: _0x4c069a.addHandlersObserved,
          hornetRewired: _0x4c069a.hornetRewired,
          hornetAlreadyOk: _0x4c069a.hornetAlreadyOk,
          memorySceneFixed: _0x4c069a.memorySceneFixed,
          memorySceneAlreadyOk: _0x4c069a.memorySceneAlreadyOk,
          memorySceneNeedleMissing: _0x4c069a.memorySceneNeedleMissing,
          compatApplied: _0x4c069a.compatApplied,
          compatSkippedTargetMissing: _0x4c069a.compatSkippedTargetMissing,
          compatMissingTransition: _0x4c069a.compatMissingTransition,
          compatPatterns: _0x3e61b6.length,
          guardCoverage: JSON.parse(JSON.stringify(_0x4c069a.guardCoverage)),
          typeErrors: _0x4c069a.typeErrors,
          rollbackFailed: _0x4c069a.rollbackFailed,
          recent: _0x4c069a.recent.slice(-20),
          notes: _0x4c069a.notes.slice(-20)
        };
      };
    })(typeof window !== "undefined" ? window : globalThis);
  })();
})(typeof window !== "undefined" ? window : globalThis);
(function (_0x83f98f) {
  if (_0x83f98f.__ssDeparture921Loaded || _0x83f98f.__ssDepartureReconciler921) {
    return;
  }
  _0x83f98f.__ssDeparture921Loaded = true;
  (function () {
    const _0x102cd7 = {
      minimal: 54784,
      warrior: 54787,
      reaper: 54788,
      hunter: 54790,
      wanderer: 54791,
      clearLite: 55108,
      hitMax: 54711,
      addQueued: 52764,
      enterQuick: 54628,
      resetLB: 54714,
      maxHealth: 54818,
      clearEffects: 55107,
      getInstance: 30241,
      getGameState: 52618,
      waterFixed: 64562
    };
    const _0x13c628 = {
      heroLifeblood: 2096,
      gmQueued: 264,
      gmHero: 344,
      heroPD: 1024,
      pdBlue: 84,
      floatersList: 24,
      listCount: 12,
      listItems: 8,
      itemsData: 16,
      floaterHeight: 20
    };
    const _0x2d7400 = 7;
    const _0x5c16b2 = 9;
    const _0x372933 = 0.5;
    const _0x41bdb6 = {
      installed: false,
      installing: false,
      rollbackFailed: false,
      table: null,
      memory: null,
      orig: {},
      wrappers: {},
      queuedLB: false,
      clearLite: false,
      hookedCount: 0,
      hookedSlots: [],
      typeErrors: 0,
      backend: null,
      notes: [],
      stats: null
    };
    function _0x5fe0b0() {
      _0x41bdb6.stats = {
        minimal: 0,
        hitMax: 0,
        addQueued: 0,
        maxHealth: 0,
        clearEffects: 0,
        clearLite: 0,
        water: 0,
        waterClamped: 0,
        invalidPtrSkips: 0,
        indirectRootCalls: 0,
        indirectHookCount: 0
      };
    }
    _0x5fe0b0();
    function _0x54a4fd(_0x38a2a2) {
      if (_0x41bdb6.notes.length < 200) {
        _0x41bdb6.notes.push(String(_0x38a2a2));
      }
    }
    let _0x7ce37a = null;
    let _0x24841f = null;
    function _0x102103() {
      const _0x8fa948 = _0x41bdb6.memory && _0x41bdb6.memory.buffer;
      if (!_0x8fa948 || !(_0x8fa948 instanceof ArrayBuffer) || _0x8fa948.detached) {
        return null;
      }
      if (_0x7ce37a !== _0x8fa948) {
        _0x7ce37a = _0x8fa948;
        _0x24841f = {
          buf: _0x8fa948,
          u8: new Uint8Array(_0x8fa948),
          i32: new Int32Array(_0x8fa948),
          u32: new Uint32Array(_0x8fa948),
          f32: new Float32Array(_0x8fa948)
        };
      }
      return _0x24841f;
    }
    function _0x23ecf5(_0x3a9a3d, _0x3faf15, _0x4a661c) {
      if (!_0x3a9a3d || _0x3a9a3d.buf.detached) {
        return false;
      }
      const _0xe94d77 = _0x3faf15 >>> 0;
      const _0x3b0651 = _0x4a661c == null ? 4 : _0x4a661c;
      return _0xe94d77 >= 1024 && (_0xe94d77 & 3) === 0 && Number.isFinite(_0x3b0651) && _0x3b0651 >= 0 && _0xe94d77 + _0x3b0651 <= _0x3a9a3d.buf.byteLength;
    }
    function _0x432327(_0x27753c) {
      return _0x41bdb6.table.get(_0x27753c);
    }
    function _0x57f248() {
      try {
        return _0x432327(_0x102cd7.getInstance)(0) >>> 0;
      } catch (_0xac97fc) {
        return 0;
      }
    }
    function _0xe80a14(_0x210d3b) {
      const _0x1211f0 = _0x210d3b >>> 0;
      if (!_0x1211f0) {
        return -1;
      }
      try {
        return _0x432327(_0x102cd7.getGameState)(_0x210d3b, _0x210d3b) | 0;
      } catch (_0x1a979a) {
        return -1;
      }
    }
    function _0x4e726e(_0x36122e, _0x44f235) {
      _0x41bdb6.stats.minimal++;
      _0x41bdb6.orig.minimal(_0x36122e, _0x44f235);
      _0x432327(_0x102cd7.warrior)(_0x36122e, _0x36122e);
      _0x432327(_0x102cd7.reaper)(_0x36122e, _0x36122e);
      const _0x411456 = _0x57f248();
      const _0x357aee = _0xe80a14(_0x411456);
      if (_0x357aee !== _0x2d7400 && !_0x41bdb6.clearLite) {
        _0x432327(_0x102cd7.hunter)(_0x36122e, _0x36122e);
      }
      _0x432327(_0x102cd7.wanderer)(_0x36122e, _0x36122e);
    }
    function _0x514e88(_0x20e072, _0x23fd1b) {
      _0x41bdb6.stats.clearLite++;
      const _0x5c46b1 = _0x41bdb6.clearLite;
      _0x41bdb6.clearLite = true;
      try {
        return _0x41bdb6.orig.clearLite(_0x20e072, _0x23fd1b);
      } finally {
        _0x41bdb6.clearLite = _0x5c46b1;
      }
    }
    function _0x331348(_0x1ef382, _0x27b2eb) {
      _0x41bdb6.stats.hitMax++;
      const _0x3624fd = _0x1ef382 >>> 0;
      let _0x1b56b9 = _0x102103();
      if (!_0x23ecf5(_0x1b56b9, _0x3624fd, _0x13c628.heroLifeblood + 1)) {
        _0x41bdb6.stats.invalidPtrSkips++;
        return;
      }
      const _0x331593 = _0x3624fd + _0x13c628.heroLifeblood;
      if (!_0x1b56b9.u8[_0x331593]) {
        _0x1b56b9.u8[_0x331593] = 1;
        const _0x1f6099 = _0x57f248();
        _0x1b56b9 = _0x102103();
        if (_0x41bdb6.queuedLB && _0x1f6099 && _0x23ecf5(_0x1b56b9, _0x1f6099, _0x13c628.gmQueued + 4) && _0x1b56b9.i32[_0x1f6099 + _0x13c628.gmQueued >>> 2] === 0) {
          _0x432327(_0x102cd7.enterQuick)(_0x1ef382, _0x1ef382);
        }
      }
    }
    function _0x287e8a(_0x246741, _0x14bc4b) {
      _0x41bdb6.stats.addQueued++;
      const _0x26652a = _0x41bdb6.orig.addQueued(_0x246741, _0x14bc4b);
      const _0x3294a4 = _0x246741 >>> 0;
      const _0x10dc27 = _0x102103();
      if (!_0x23ecf5(_0x10dc27, _0x3294a4, _0x13c628.gmHero + 4)) {
        _0x41bdb6.stats.invalidPtrSkips++;
        return _0x26652a;
      }
      const _0x420a36 = _0x10dc27.u32[_0x3294a4 + _0x13c628.gmHero >>> 2] >>> 0;
      if (!_0x23ecf5(_0x10dc27, _0x420a36, _0x13c628.heroLifeblood + 1)) {
        return _0x26652a;
      }
      if (_0x10dc27.u8[_0x420a36 + _0x13c628.heroLifeblood]) {
        return _0x26652a;
      }
      const _0x1ed4aa = _0x10dc27.i32[_0x3294a4 + _0x13c628.gmQueued >>> 2] | 0;
      const _0x3a1716 = _0x10dc27.u32[_0x420a36 + _0x13c628.heroPD >>> 2] >>> 0;
      if (!_0x23ecf5(_0x10dc27, _0x3a1716, _0x13c628.pdBlue + 4)) {
        return _0x26652a;
      }
      const _0x15e872 = _0x10dc27.i32[_0x3a1716 + _0x13c628.pdBlue >>> 2] | 0;
      if (_0x1ed4aa > 0 && _0x1ed4aa + _0x15e872 >= _0x5c16b2) {
        _0x41bdb6.queuedLB = true;
        _0x10dc27.u8[_0x420a36 + _0x13c628.heroLifeblood] = 1;
        _0x432327(_0x102cd7.enterQuick)(_0x420a36, _0x420a36);
      }
      return _0x26652a;
    }
    function _0x4ebbc3(_0x2f4865, _0x24df0f) {
      _0x41bdb6.stats.maxHealth++;
      _0x432327(_0x102cd7.resetLB)(_0x2f4865, _0x2f4865);
      return _0x41bdb6.orig.maxHealth(_0x2f4865, _0x24df0f);
    }
    function _0x227806(_0x5e7b29, _0x4e5405) {
      _0x41bdb6.stats.clearEffects++;
      _0x41bdb6.queuedLB = false;
      _0x432327(_0x102cd7.resetLB)(_0x5e7b29, _0x5e7b29);
      return _0x41bdb6.orig.clearEffects(_0x5e7b29, _0x4e5405);
    }
    function _0x327a42(_0x5e14b6, _0x19f276) {
      _0x41bdb6.stats.water++;
      const _0x229b71 = _0x5e14b6 >>> 0;
      const _0x1e287a = _0x102103();
      if (_0x23ecf5(_0x1e287a, _0x229b71, _0x13c628.floatersList + 4)) {
        const _0x5e3130 = _0x1e287a.u32[_0x229b71 + _0x13c628.floatersList >>> 2] >>> 0;
        if (_0x23ecf5(_0x1e287a, _0x5e3130, _0x13c628.listCount + 4)) {
          const _0x20c73f = _0x1e287a.i32[_0x5e3130 + _0x13c628.listCount >>> 2] | 0;
          const _0xbfcd36 = _0x1e287a.u32[_0x5e3130 + _0x13c628.listItems >>> 2] >>> 0;
          if (_0x20c73f > 0 && _0x20c73f < 100000 && _0x23ecf5(_0x1e287a, _0xbfcd36, _0x13c628.itemsData) && _0x20c73f <= _0x1e287a.u32[_0xbfcd36 + 12 >>> 2] && _0x23ecf5(_0x1e287a, _0xbfcd36, _0x13c628.itemsData + _0x20c73f * 4)) {
            for (let _0x474dff = 0; _0x474dff < _0x20c73f; _0x474dff++) {
              const _0x2e09e9 = _0x1e287a.u32[_0xbfcd36 + _0x13c628.itemsData + _0x474dff * 4 >>> 2] >>> 0;
              if (!_0x23ecf5(_0x1e287a, _0x2e09e9, _0x13c628.floaterHeight + 4)) {
                continue;
              }
              const _0x30b51a = _0x2e09e9 + _0x13c628.floaterHeight >>> 2;
              const _0xdca3f8 = _0x1e287a.f32[_0x30b51a];
              if (!Number.isFinite(_0xdca3f8) || !(_0xdca3f8 >= 0.01)) {
                _0x1e287a.f32[_0x30b51a] = _0x372933;
                _0x41bdb6.stats.waterClamped++;
              }
            }
          }
        }
      } else {
        _0x41bdb6.stats.invalidPtrSkips++;
      }
      return _0x41bdb6.orig.waterFixed(_0x5e14b6, _0x19f276);
    }
    const _0x53f8d3 = [["minimal", _0x4e726e], ["clearLite", _0x514e88], ["hitMax", _0x331348], ["addQueued", _0x287e8a], ["maxHealth", _0x4ebbc3], ["clearEffects", _0x227806], ["waterFixed", _0x327a42]];
    function _0x5513b8(_0x38c7bc) {
      const _0x39ce6f = [];
      let _0xb67923 = _0x38c7bc >>> 0;
      do {
        let _0x4f49e7 = _0xb67923 & 127;
        _0xb67923 >>>= 7;
        if (_0xb67923 !== 0) {
          _0x4f49e7 |= 128;
        }
        _0x39ce6f.push(_0x4f49e7);
      } while (_0xb67923 !== 0);
      return _0x39ce6f;
    }
    function _0x16de0f(_0x11174a, _0x11e9ef) {
      _0x11174a.push(_0x11e9ef.length);
      for (let _0x7c9ce0 = 0; _0x7c9ce0 < _0x11e9ef.length; _0x7c9ce0++) {
        _0x11174a.push(_0x11e9ef.charCodeAt(_0x7c9ce0) & 255);
      }
    }
    function _0x17f922(_0x46c26f) {
      const _0x2bfabb = [1, 96, 2, 127, 127, 0];
      let _0x11d686 = _0x5513b8(_0x46c26f.length);
      const _0x56cd60 = {};
      for (let _0x38121a = 0; _0x38121a < _0x46c26f.length; _0x38121a++) {
        _0x11d686.push(1, 101);
        _0x16de0f(_0x11d686, "f" + _0x38121a);
        _0x11d686.push(0, 0);
        _0x56cd60["f" + _0x38121a] = _0x46c26f[_0x38121a].js;
      }
      let _0x2d1f63 = _0x5513b8(_0x46c26f.length);
      for (let _0x3909de = 0; _0x3909de < _0x46c26f.length; _0x3909de++) {
        _0x2d1f63.push(0);
      }
      let _0x478185 = _0x5513b8(_0x46c26f.length);
      for (let _0x3de597 = 0; _0x3de597 < _0x46c26f.length; _0x3de597++) {
        _0x16de0f(_0x478185, "w" + _0x3de597);
        _0x478185.push(0);
        _0x478185 = _0x478185.concat(_0x5513b8(_0x46c26f.length + _0x3de597));
      }
      let _0x4ac6e6 = _0x5513b8(_0x46c26f.length);
      for (let _0x5a0845 = 0; _0x5a0845 < _0x46c26f.length; _0x5a0845++) {
        const _0x20cd6b = [0, 32, 0, 32, 1, 16].concat(_0x5513b8(_0x5a0845), [11]);
        _0x4ac6e6 = _0x4ac6e6.concat(_0x5513b8(_0x20cd6b.length), _0x20cd6b);
      }
      const _0xf52bd1 = (_0x408b83, _0x179a5b) => [_0x408b83].concat(_0x5513b8(_0x179a5b.length), _0x179a5b);
      const _0x279a9d = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0].concat(_0xf52bd1(1, _0x2bfabb), _0xf52bd1(2, _0x11d686), _0xf52bd1(3, _0x2d1f63), _0xf52bd1(7, _0x478185), _0xf52bd1(10, _0x4ac6e6)));
      const _0x1d59ab = new WebAssembly.Instance(new WebAssembly.Module(_0x279a9d), {
        e: _0x56cd60
      });
      return _0x46c26f.map((_0x29a055, _0xb47fb5) => _0x1d59ab.exports["w" + _0xb47fb5]);
    }
    function _0x209b6d(_0x4b575e) {
      if (typeof WebAssembly === "object" && typeof WebAssembly.Function === "function") {
        try {
          return new WebAssembly.Function({
            parameters: ["i32", "i32"],
            results: []
          }, _0x4b575e);
        } catch (_0x4528c6) {}
      }
      return _0x17f922([{
        arity: 2,
        js: _0x4b575e
      }])[0];
    }
    function _0x1f0e58(_0x382c6d, _0x215010, _0xb249d6) {
      const _0x18aef1 = [];
      for (let _0x30bc1d = 0; _0x30bc1d < _0x382c6d; _0x30bc1d++) {
        _0x18aef1.push(127);
      }
      const _0x49eda5 = _0x215010 ? [1, 127] : [0];
      const _0xc4f89e = [1, 96, _0x382c6d].concat(_0x18aef1, _0x49eda5);
      const _0x252ce6 = [1, 1, 101, 1, 102, 0, 0];
      const _0x255adf = [1, 0];
      const _0x3518ae = [1, 1, 116, 0, 1];
      const _0x5770f3 = [0];
      for (let _0x14c2f1 = 0; _0x14c2f1 < _0x382c6d; _0x14c2f1++) {
        _0x5770f3.push(32, _0x14c2f1);
      }
      _0x5770f3.push(16, 0, 11);
      const _0x599d6d = [1].concat(_0x5513b8(_0x5770f3.length), _0x5770f3);
      const _0x1387a7 = (_0x50864f, _0x20f31e) => [_0x50864f].concat(_0x5513b8(_0x20f31e.length), _0x20f31e);
      const _0x53e542 = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0].concat(_0x1387a7(1, _0xc4f89e), _0x1387a7(2, _0x252ce6), _0x1387a7(3, _0x255adf), _0x1387a7(7, _0x3518ae), _0x1387a7(10, _0x599d6d)));
      return new WebAssembly.Instance(new WebAssembly.Module(_0x53e542), {
        e: {
          f: _0xb249d6
        }
      }).exports.t;
    }
    function _0x1a32eb() {
      const _0x28ade8 = _0x57f248();
      const _0x320496 = _0x102103();
      if (!_0x28ade8 || !_0x23ecf5(_0x320496, _0x28ade8, _0x13c628.gmHero + 4)) {
        return 0;
      }
      const _0xb5cec2 = _0x320496.u32[_0x28ade8 + _0x13c628.gmHero >>> 2] >>> 0;
      if (_0x23ecf5(_0x320496, _0xb5cec2, _0x13c628.heroLifeblood + 1)) {
        return _0xb5cec2;
      } else {
        return 0;
      }
    }
    function _0x356e8f() {
      const _0x5728fc = _0x57f248();
      const _0x46f880 = _0x102103();
      if (!_0x5728fc || !_0x23ecf5(_0x46f880, _0x5728fc, _0x13c628.gmHero + 4)) {
        return;
      }
      const _0x14b852 = _0x46f880.u32[_0x5728fc + _0x13c628.gmHero >>> 2] >>> 0;
      if (!_0x23ecf5(_0x46f880, _0x14b852, _0x13c628.heroLifeblood + 1)) {
        return;
      }
      if (_0x46f880.u8[_0x14b852 + _0x13c628.heroLifeblood]) {
        return;
      }
      const _0x573780 = _0x46f880.i32[_0x5728fc + _0x13c628.gmQueued >>> 2] | 0;
      const _0x28cc85 = _0x46f880.u32[_0x14b852 + _0x13c628.heroPD >>> 2] >>> 0;
      if (!_0x23ecf5(_0x46f880, _0x28cc85, _0x13c628.pdBlue + 4)) {
        return;
      }
      const _0x3feac7 = _0x46f880.i32[_0x28cc85 + _0x13c628.pdBlue >>> 2] | 0;
      if (_0x573780 > 0 && _0x573780 + _0x3feac7 >= _0x5c16b2) {
        _0x41bdb6.queuedLB = true;
        _0x46f880.u8[_0x14b852 + _0x13c628.heroLifeblood] = 1;
        _0x432327(_0x102cd7.enterQuick)(_0x14b852, _0x14b852);
      }
    }
    function _0x58b000(_0x366858, _0x519833) {
      if (!_0x366858) {
        return;
      }
      _0x41bdb6.stats.minimal++;
      _0x432327(_0x102cd7.warrior)(_0x366858, _0x366858);
      _0x432327(_0x102cd7.reaper)(_0x366858, _0x366858);
      if (!_0x519833 && !_0x41bdb6.clearLite) {
        const _0x420258 = _0xe80a14(_0x57f248());
        if (_0x420258 !== _0x2d7400) {
          _0x432327(_0x102cd7.hunter)(_0x366858, _0x366858);
        }
      }
      _0x432327(_0x102cd7.wanderer)(_0x366858, _0x366858);
    }
    function _0x2aa7f0(_0xe2840e) {
      if (_0xe2840e) {
        _0x41bdb6.queuedLB = false;
      }
      const _0x3955f4 = _0x1a32eb();
      if (_0x3955f4) {
        _0x432327(_0x102cd7.resetLB)(_0x3955f4, _0x3955f4);
      }
      return _0x3955f4;
    }
    function _0x3e962b(_0x13b4e0) {
      _0x41bdb6.indirectOriginals = _0x41bdb6.indirectOriginals || {};
      _0x41bdb6.indirectWrappers = _0x41bdb6.indirectWrappers || {};
      let _0x8e41e2 = -1;
      function _0x3a9a25(_0x552e8a, _0x25ebcc, _0x50ce68, _0x5f0e2a) {
        if (_0x41bdb6.indirectOriginals[_0x552e8a]) {
          return;
        }
        if (typeof _0x13b4e0.length === "number" && _0x552e8a >= _0x13b4e0.length || typeof _0x13b4e0.get(_0x552e8a) !== "function") {
          return;
        }
        try {
          const _0x317e74 = _0x13b4e0.get(_0x552e8a);
          const _0x4b7b46 = _0x1f0e58(_0x25ebcc, _0x50ce68, _0x5f0e2a(_0x317e74));
          _0x13b4e0.set(_0x552e8a, _0x4b7b46);
          if (_0x13b4e0.get(_0x552e8a) === _0x4b7b46) {
            _0x41bdb6.indirectOriginals[_0x552e8a] = _0x317e74;
            _0x41bdb6.indirectWrappers[_0x552e8a] = _0x4b7b46;
            _0x41bdb6.stats.indirectHookCount++;
          }
        } catch (_0x141323) {
          _0x54a4fd("indirectRoot(" + _0x552e8a + ") failed: " + String(_0x141323 && _0x141323.message || _0x141323));
        }
      }
      const _0x2b9017 = _0x5b577f => (_0x5ebdd1, _0x1b2977) => {
        _0x41bdb6.stats.indirectRootCalls++;
        _0x41bdb6.stats.addQueued++;
        _0x5b577f(_0x5ebdd1, _0x1b2977);
        try {
          _0x356e8f();
        } catch (_0x29c4b4) {}
      };
      _0x3a9a25(62839, 2, false, _0x2b9017);
      _0x3a9a25(54127, 2, false, _0x2b9017);
      const _0x143dd4 = _0x2551db => (_0x26475c, _0x13e18f) => {
        _0x41bdb6.stats.indirectRootCalls++;
        _0x41bdb6.stats.clearEffects++;
        let _0xc987e3 = 0;
        try {
          _0xc987e3 = _0x2aa7f0(true);
        } catch (_0x58a579) {}
        const _0x57c3a8 = _0x41bdb6.clearLite;
        _0x41bdb6.clearLite = true;
        try {
          _0x2551db(_0x26475c, _0x13e18f);
        } finally {
          _0x41bdb6.clearLite = _0x57c3a8;
        }
        try {
          _0x58b000(_0xc987e3 || _0x1a32eb(), true);
        } catch (_0x224578) {}
      };
      _0x3a9a25(73869, 2, false, _0x143dd4);
      _0x3a9a25(73871, 2, false, _0x143dd4);
      _0x3a9a25(73873, 2, false, _0x466423 => (_0x167a91, _0x5cc96f) => {
        _0x41bdb6.stats.indirectRootCalls++;
        _0x41bdb6.stats.clearLite++;
        const _0x342acc = _0x41bdb6.clearLite;
        _0x41bdb6.clearLite = true;
        try {
          _0x466423(_0x167a91, _0x5cc96f);
        } finally {
          _0x41bdb6.clearLite = _0x342acc;
        }
        try {
          _0x58b000(_0x1a32eb(), true);
        } catch (_0x514ef4) {}
      });
      _0x3a9a25(55570, 1, false, _0x49728f => _0x25d7db => {
        _0x41bdb6.stats.indirectRootCalls++;
        _0x41bdb6.stats.maxHealth++;
        try {
          _0x2aa7f0(false);
        } catch (_0x3bd01c) {}
        _0x49728f(_0x25d7db);
        try {
          _0x58b000(_0x1a32eb(), false);
        } catch (_0x15263c) {}
      });
      _0x3a9a25(46736, 2, false, _0x1abb37 => (_0x10845f, _0x45c0b6) => {
        _0x41bdb6.stats.indirectRootCalls++;
        _0x41bdb6.stats.maxHealth++;
        try {
          _0x2aa7f0(false);
        } catch (_0x5d8304) {}
        _0x1abb37(_0x10845f, _0x45c0b6);
        try {
          _0x58b000(_0x1a32eb(), false);
        } catch (_0x5de93d) {}
      });
      _0x3a9a25(55255, 2, true, _0x22ce01 => (_0x447efb, _0x3bc467) => {
        const _0x5e3538 = _0x102103();
        const _0x57e4a3 = _0x23ecf5(_0x5e3538, _0x447efb >>> 0, 12) ? _0x5e3538.i32[(_0x447efb >>> 0) + 8 >>> 2] | 0 : -1;
        if (_0x57e4a3 === 0) {
          _0x41bdb6.stats.indirectRootCalls++;
          _0x41bdb6.stats.clearEffects++;
          _0x41bdb6.stats.maxHealth++;
          try {
            _0x2aa7f0(true);
          } catch (_0x43b604) {}
        }
        const _0x16701f = _0x22ce01(_0x447efb, _0x3bc467);
        if ((_0x16701f | 0) === 0) {
          try {
            _0x58b000(_0x1a32eb(), false);
          } catch (_0x225cab) {}
        }
        return _0x16701f;
      });
      const _0x5c38d7 = _0x1e6c0c => (_0x465a98, _0x14fd03) => {
        _0x41bdb6.stats.indirectRootCalls++;
        _0x1e6c0c(_0x465a98, _0x14fd03);
        try {
          _0x58b000(_0x465a98 >>> 0, false);
        } catch (_0x2861aa) {}
      };
      _0x3a9a25(54785, 2, false, _0x5c38d7);
      _0x3a9a25(54593, 2, false, _0x5c38d7);
      _0x3a9a25(54599, 2, false, _0x21e1ac => (_0x278e7f, _0x30fcd3) => {
        _0x21e1ac(_0x278e7f, _0x30fcd3);
        const _0x661085 = _0xe80a14(_0x57f248());
        if (_0x661085 === _0x2d7400 && _0x8e41e2 !== _0x2d7400) {
          _0x41bdb6.stats.indirectRootCalls++;
          try {
            _0x58b000(_0x278e7f >>> 0, true);
          } catch (_0x3f5f95) {}
        }
        _0x8e41e2 = _0x661085;
      });
      _0x3a9a25(79641, 2, false, _0x98db12 => (_0x1d2181, _0x26f7a6) => {
        _0x41bdb6.stats.indirectRootCalls++;
        _0x98db12(_0x1d2181, _0x26f7a6);
        try {
          _0x58b000(_0x1a32eb(), false);
        } catch (_0x3aeb9b) {}
      });
      _0x3a9a25(58346, 3, false, _0x91444d => (_0xfbdbba, _0x3ac990, _0x48dca8) => {
        _0x41bdb6.stats.indirectRootCalls++;
        _0x91444d(_0xfbdbba, _0x3ac990, _0x48dca8);
        try {
          _0x58b000(_0x1a32eb(), false);
        } catch (_0x2e4dcb) {}
      });
      const _0x20bdd4 = _0x5ab337 => (_0x17ea04, _0x13731e) => {
        const _0x51ca74 = _0x5ab337(_0x17ea04, _0x13731e);
        if ((_0x51ca74 | 0) === 0) {
          _0x41bdb6.stats.indirectRootCalls++;
          try {
            _0x58b000(_0x1a32eb(), false);
          } catch (_0x524c75) {}
        }
        return _0x51ca74;
      };
      _0x3a9a25(66709, 2, true, _0x20bdd4);
      _0x3a9a25(58360, 2, true, _0x20bdd4);
    }
    function _0x56b2e6(_0xf1bc4e) {
      if (_0x41bdb6.installed || _0x41bdb6.installing || _0x41bdb6.rollbackFailed) {
        return false;
      }
      if (!_0xf1bc4e || !_0xf1bc4e.table || !_0xf1bc4e.memory) {
        throw new Error("install921 needs {table, memory}");
      }
      const _0x22efad = _0xf1bc4e.table;
      if (typeof _0x22efad.get !== "function" || typeof _0x22efad.set !== "function") {
        throw new TypeError("install921 needs a table with get/set");
      }
      const _0x44874f = typeof WebAssembly !== "undefined" && typeof WebAssembly.Table === "function" && _0x22efad instanceof WebAssembly.Table;
      const _0x3f7d34 = _0x44874f || typeof _0x22efad.length === "number" && _0x22efad.length > 100000;
      const _0x598aaf = ["warrior", "reaper", "hunter", "wanderer", "enterQuick", "resetLB", "getInstance", "getGameState"];
      const _0x6a77b7 = _0x53f8d3.map(([_0x15502f]) => _0x15502f).concat(_0x3f7d34 ? _0x598aaf : []);
      const _0xc0609c = {};
      try {
        for (const _0x3abbdc of _0x6a77b7) {
          const _0x2ada35 = _0x102cd7[_0x3abbdc];
          if (typeof _0x22efad.length === "number" && _0x2ada35 >= _0x22efad.length || typeof _0x22efad.get(_0x2ada35) !== "function") {
            _0x54a4fd("preflight failed at " + _0x3abbdc + " (" + _0x2ada35 + ")");
            return false;
          }
        }
        for (const [_0x2fb042] of _0x53f8d3) {
          _0xc0609c[_0x2fb042] = _0x22efad.get(_0x102cd7[_0x2fb042]);
        }
      } catch (_0x4d68b7) {
        _0x54a4fd("preflight threw: " + String(_0x4d68b7 && _0x4d68b7.message || _0x4d68b7));
        return false;
      }
      _0x41bdb6.installing = true;
      try {
        let _0x191d10;
        let _0x11e7cc;
        if (!_0x44874f) {
          _0x191d10 = _0x53f8d3.map(([, _0x15627e]) => _0x15627e);
          _0x11e7cc = "js";
        } else {
          try {
            _0x191d10 = _0x17f922(_0x53f8d3.map(([, _0x1af458]) => ({
              arity: 2,
              js: _0x1af458
            })));
            _0x11e7cc = "wasm";
          } catch (_0x4069cd) {
            _0x54a4fd("single-module build failed, per-hook fallback: " + String(_0x4069cd && _0x4069cd.message || _0x4069cd));
            _0x191d10 = _0x53f8d3.map(([, _0x3f53e7]) => {
              try {
                return _0x209b6d(_0x3f53e7);
              } catch (_0x30bf38) {
                return null;
              }
            });
            _0x11e7cc = "wasm-fallback";
          }
        }
        if (!_0x191d10 || _0x191d10.length !== 7 || _0x191d10.some(_0x348978 => typeof _0x348978 !== "function")) {
          _0x41bdb6.typeErrors++;
          return false;
        }
        _0x41bdb6.table = _0x22efad;
        _0x41bdb6.memory = _0xf1bc4e.memory;
        _0x41bdb6.orig = _0xc0609c;
        _0x7ce37a = null;
        _0x24841f = null;
        const _0x4885f8 = [];
        try {
          for (let _0x1c1975 = 0; _0x1c1975 < _0x53f8d3.length; _0x1c1975++) {
            const _0x76c7c3 = _0x53f8d3[_0x1c1975][0];
            if (_0x22efad.get(_0x102cd7[_0x76c7c3]) !== _0xc0609c[_0x76c7c3]) {
              throw new Error("slot changed during preparation: " + _0x102cd7[_0x76c7c3]);
            }
          }
          for (let _0xd931af = 0; _0xd931af < _0x53f8d3.length; _0xd931af++) {
            const _0x4ec5e2 = _0x53f8d3[_0xd931af][0];
            try {
              _0x191d10[_0xd931af].__ss921 = true;
              _0x191d10[_0xd931af].__ss933 = true;
              _0x191d10[_0xd931af].__ss948 = true;
              _0x191d10[_0xd931af].__ss954 = true;
            } catch (_0x24fea6) {}
            _0x4885f8.push(_0x4ec5e2);
            _0x22efad.set(_0x102cd7[_0x4ec5e2], _0x191d10[_0xd931af]);
            if (_0x22efad.get(_0x102cd7[_0x4ec5e2]) !== _0x191d10[_0xd931af]) {
              throw new Error("table.set did not retain " + _0x102cd7[_0x4ec5e2]);
            }
          }
        } catch (_0x186517) {
          _0x41bdb6.typeErrors++;
          _0x54a4fd("installation failed: " + String(_0x186517 && _0x186517.message || _0x186517));
          let _0x596209 = true;
          for (let _0x40eb11 = _0x4885f8.length - 1; _0x40eb11 >= 0; _0x40eb11--) {
            const _0x5899fd = _0x4885f8[_0x40eb11];
            try {
              _0x22efad.set(_0x102cd7[_0x5899fd], _0xc0609c[_0x5899fd]);
              if (_0x22efad.get(_0x102cd7[_0x5899fd]) !== _0xc0609c[_0x5899fd]) {
                _0x596209 = false;
              }
            } catch (_0x5b9955) {
              _0x596209 = false;
              _0x54a4fd("rollback failed at " + _0x102cd7[_0x5899fd] + ": " + String(_0x5b9955 && _0x5b9955.message || _0x5b9955));
            }
          }
          _0x41bdb6.rollbackFailed = !_0x596209;
          if (_0x596209) {
            _0x41bdb6.orig = {};
            _0x41bdb6.table = null;
            _0x41bdb6.memory = null;
          }
          _0x41bdb6.hookedSlots = [];
          _0x41bdb6.hookedCount = 0;
          return false;
        }
        _0x41bdb6.wrappers = {};
        for (let _0x24b559 = 0; _0x24b559 < _0x53f8d3.length; _0x24b559++) {
          _0x41bdb6.wrappers[_0x53f8d3[_0x24b559][0]] = _0x191d10[_0x24b559];
        }
        _0x41bdb6.backend = _0x11e7cc;
        _0x41bdb6.hookedSlots = _0x53f8d3.map(([_0x2fccd6]) => _0x102cd7[_0x2fccd6]);
        _0x41bdb6.hookedCount = _0x41bdb6.hookedSlots.length;
        _0x41bdb6.installed = _0x41bdb6.hookedCount === 7;
        if (_0x41bdb6.installed && _0x44874f) {
          _0x3e962b(_0x22efad);
        }
        return _0x41bdb6.installed;
      } finally {
        _0x41bdb6.installing = false;
      }
    }
    function _0x21ecb3() {
      if (!_0x41bdb6.installed || _0x41bdb6.installing) {
        return false;
      }
      const _0x4c4b17 = [];
      try {
        for (const [_0x15e023] of _0x53f8d3) {
          if (_0x41bdb6.table.get(_0x102cd7[_0x15e023]) !== _0x41bdb6.wrappers[_0x15e023]) {
            _0x54a4fd("uninstall refused: slot ownership changed at " + _0x102cd7[_0x15e023]);
            return false;
          }
        }
        for (const [_0x2b0346] of _0x53f8d3) {
          _0x4c4b17.push(_0x2b0346);
          _0x41bdb6.table.set(_0x102cd7[_0x2b0346], _0x41bdb6.orig[_0x2b0346]);
          if (_0x41bdb6.table.get(_0x102cd7[_0x2b0346]) !== _0x41bdb6.orig[_0x2b0346]) {
            throw new Error("restore did not retain " + _0x102cd7[_0x2b0346]);
          }
        }
      } catch (_0x292a7b) {
        _0x54a4fd("uninstall failed: " + String(_0x292a7b && _0x292a7b.message || _0x292a7b));
        for (let _0xf3a109 = _0x4c4b17.length - 1; _0xf3a109 >= 0; _0xf3a109--) {
          const _0x4bfdbe = _0x4c4b17[_0xf3a109];
          try {
            _0x41bdb6.table.set(_0x102cd7[_0x4bfdbe], _0x41bdb6.wrappers[_0x4bfdbe]);
            if (_0x41bdb6.table.get(_0x102cd7[_0x4bfdbe]) !== _0x41bdb6.wrappers[_0x4bfdbe]) {
              _0x41bdb6.rollbackFailed = true;
            }
          } catch (_0xd113d6) {
            _0x41bdb6.rollbackFailed = true;
          }
        }
        return false;
      }
      _0x41bdb6.orig = {};
      _0x41bdb6.wrappers = {};
      _0x41bdb6.hookedSlots = [];
      _0x41bdb6.hookedCount = 0;
      _0x41bdb6.installed = false;
      _0x7ce37a = null;
      _0x24841f = null;
      return true;
    }
    function _0x49225f() {
      return {
        ..._0x41bdb6.stats,
        queuedLB: _0x41bdb6.queuedLB,
        installed: _0x41bdb6.installed,
        hookedCount: _0x41bdb6.hookedCount,
        hookedSlots: [..._0x41bdb6.hookedSlots],
        typeErrors: _0x41bdb6.typeErrors,
        backend: _0x41bdb6.backend,
        rollbackFailed: _0x41bdb6.rollbackFailed
      };
    }
    const _0x5e298b = {
      ..._0x102cd7
    };
    const _0x4cdbd0 = {
      ..._0x13c628
    };
    const _0x4abe27 = "__ssDepartureReconciler921";
    const _0x37161a = "__ssDepartureReconciler933";
    const _0x1e25ef = "__ssDepartureReconciler948";
    const _0x5c9eb1 = "__ssDepartureReconciler954";
    (function _0x9d9874(_0x343cba) {
      if (!_0x343cba) {
        return;
      }
      const _0x138e4b = _0x343cba[_0x4abe27] = _0x343cba[_0x4abe27] || {
        patchId: "954-webgl-departure-reconciler-v5",
        version: "954-2gb-grow-safe-v5",
        installed: false,
        installedAt: null,
        hookedCount: 0,
        hookedSlots: [],
        typeErrors: 0,
        backend: null,
        notes: []
      };
      _0x343cba[_0x37161a] = _0x138e4b;
      _0x343cba[_0x1e25ef] = _0x138e4b;
      _0x343cba[_0x5c9eb1] = _0x138e4b;
      function _0x288a10() {
        try {
          const _0x579afc = _0x343cba.unityInstance && _0x343cba.unityInstance.Module || _0x343cba.Module || null;
          if (!_0x579afc) {
            return null;
          }
          if (_0x579afc.asm && _0x579afc.asm.kl && typeof _0x579afc.asm.kl.get === "function") {
            return _0x579afc.asm.kl;
          }
          if (_0x579afc.wasmTable && typeof _0x579afc.wasmTable.get === "function") {
            return _0x579afc.wasmTable;
          }
        } catch (_0x26338a) {}
        return null;
      }
      function _0x24310e() {
        try {
          const _0x3b7d9d = _0x343cba.unityInstance && _0x343cba.unityInstance.Module || _0x343cba.Module || null;
          if (!_0x3b7d9d) {
            return null;
          }
          const _0x45d195 = [_0x3b7d9d.asm && _0x3b7d9d.asm.Kk, _0x3b7d9d.asm && _0x3b7d9d.asm.il, _0x3b7d9d.wasmMemory];
          for (const _0x33f05b of _0x45d195) {
            if (_0x33f05b && _0x33f05b.buffer instanceof ArrayBuffer && !_0x33f05b.buffer.detached) {
              return _0x33f05b;
            }
          }
          if (_0x3b7d9d.HEAPU8 && _0x3b7d9d.HEAPU8.buffer instanceof ArrayBuffer) {
            return {
              get buffer() {
                try {
                  return _0x3b7d9d.HEAPU8.buffer;
                } catch (_0x3bab10) {
                  return null;
                }
              }
            };
          }
        } catch (_0x36c57b) {}
        return null;
      }
      function _0x3f8431() {
        _0x138e4b.installed = _0x41bdb6.installed;
        _0x138e4b.hookedCount = _0x41bdb6.hookedCount;
        _0x138e4b.hookedSlots = [..._0x41bdb6.hookedSlots];
        _0x138e4b.typeErrors = _0x41bdb6.typeErrors;
        _0x138e4b.backend = _0x41bdb6.backend;
        if (_0x41bdb6.installed && !_0x138e4b.installedAt) {
          try {
            _0x138e4b.installedAt = new Date().toISOString();
          } catch (_0x5124f3) {
            _0x138e4b.installedAt = "t";
          }
        }
        while (_0x41bdb6.notes.length) {
          const _0x2768f1 = _0x41bdb6.notes.shift();
          if (_0x138e4b.notes.length < 200) {
            _0x138e4b.notes.push(String(_0x2768f1));
          }
        }
      }
      function _0x263b2a() {
        if (_0x41bdb6.installed) {
          _0x3f8431();
          return _0x138e4b.hookedCount === 7;
        }
        if (_0x41bdb6.rollbackFailed) {
          _0x3f8431();
          return false;
        }
        const _0x1513fa = _0x288a10();
        const _0x59dcff = _0x24310e();
        if (!_0x1513fa || !_0x59dcff) {
          return false;
        }
        try {
          _0x56b2e6({
            table: _0x1513fa,
            memory: _0x59dcff
          });
        } catch (_0x205142) {
          if (_0x138e4b.notes.length < 200) {
            _0x138e4b.notes.push("install threw: " + String(_0x205142 && _0x205142.message || _0x205142).slice(0, 160));
          }
        }
        _0x3f8431();
        return _0x138e4b.installed && _0x138e4b.hookedCount === 7;
      }
      _0x138e4b.install = _0x56b2e6;
      _0x138e4b.uninstall = _0x21ecb3;
      _0x138e4b.stats = _0x49225f;
      _0x138e4b.resetStats = _0x5fe0b0;
      const _0x29edef = function () {
        try {
          _0x263b2a();
        } catch (_0x22ebb7) {}
        _0x3f8431();
        return {
          patchId: _0x138e4b.patchId,
          version: _0x138e4b.version,
          installed: _0x138e4b.installed,
          installedAt: _0x138e4b.installedAt,
          hookedCount: _0x138e4b.hookedCount,
          hookedSlots: _0x138e4b.hookedSlots.slice(),
          typeErrors: _0x138e4b.typeErrors,
          backend: _0x138e4b.backend,
          stats: _0x49225f(),
          notes: _0x138e4b.notes.slice(-20)
        };
      };
      _0x343cba.__ssDepartureReconcilerStatus921 = _0x29edef;
      _0x343cba.__ssDepartureReconcilerStatus933 = _0x29edef;
      _0x343cba.__ssDepartureReconcilerStatus948 = _0x29edef;
      _0x343cba.__ssDepartureReconcilerStatus954 = _0x29edef;
      if (typeof window === "undefined") {
        return;
      }
      if (_0x138e4b.installed && _0x138e4b.hookedCount === 7) {
        return;
      }
      try {
        _0x263b2a();
      } catch (_0x1eb24b) {}
      let _0x54fe1e = 0;
      const _0x5addee = setInterval(() => {
        _0x54fe1e++;
        let _0x4a34bf = false;
        try {
          _0x4a34bf = _0x263b2a();
        } catch (_0xd5d04a) {}
        if (_0x4a34bf || _0x41bdb6.rollbackFailed || _0x54fe1e >= 240) {
          try {
            clearInterval(_0x5addee);
          } catch (_0x39ad0e) {}
          if (_0x4a34bf && _0x138e4b.notes.length < 200) {
            _0x138e4b.notes.push("hooked after " + _0x54fe1e + " poll(s)");
          }
        }
      }, 500);
    })(typeof window !== "undefined" ? window : globalThis);
  })();
})(typeof window !== "undefined" ? window : globalThis);
(function (_0x2f3075) {
  'use strict';

  var _0x27ba9d = Object.freeze({
    pickupOnDisable: 48901,
    interactableActivate: 56330
  });
  var _0x3c94a2 = Object.freeze({
    unityObjectCachedPtr: 8,
    pickupInteractEvents: 16
  });
  var _0x108784 = _0x2f3075.__ssSharedMethodTableMap936 ||= new WeakMap();
  var _0x3b55bf = _0x2f3075.__ssSharedMethodShared936 ||= {
    lastRecord: null,
    notes: []
  };
  function _0x31514b(_0x1a174e) {
    if (_0x3b55bf.notes.length < 200) {
      _0x3b55bf.notes.push(String(_0x1a174e));
    }
  }
  function _0x4e4f84() {
    return {
      onDisableCalls: 0,
      interactEventsRestored: 0,
      nullThisSkipped: 0,
      nullInteractEventsSkipped: 0,
      destroyedInteractEventsSkipped: 0,
      outOfBoundsSkipped: 0
    };
  }
  function _0x28e61b(_0x34901c) {
    if (!_0x34901c) {
      return null;
    }
    if (typeof _0x34901c === "function") {
      try {
        _0x34901c = _0x34901c();
      } catch (_0x5b84e3) {
        return null;
      }
      if (!_0x34901c) {
        return null;
      }
    }
    if (typeof _0x34901c.getUint32 === "function" && typeof _0x34901c.byteLength === "number") {
      if (_0x34901c.detached === true) {
        return null;
      }
      return {
        custom: _0x34901c,
        buf: null,
        byteLength: _0x34901c.byteLength
      };
    }
    var _0x427ce2 = null;
    try {
      if (_0x34901c instanceof ArrayBuffer) {
        _0x427ce2 = _0x34901c;
      } else if (typeof SharedArrayBuffer !== "undefined" && _0x34901c instanceof SharedArrayBuffer) {
        _0x427ce2 = _0x34901c;
      } else if (_0x34901c.buffer) {
        _0x427ce2 = _0x34901c.buffer;
      }
    } catch (_0x51a7b2) {
      return null;
    }
    if (!_0x427ce2 || typeof _0x427ce2.byteLength !== "number" || _0x427ce2.detached === true) {
      return null;
    }
    return {
      custom: null,
      buf: _0x427ce2,
      byteLength: _0x427ce2.byteLength
    };
  }
  function _0x4deff3(_0x296b9d) {
    if (!_0x296b9d || !_0x296b9d.memory) {
      return null;
    }
    var _0x45cc26 = _0x28e61b(_0x296b9d.memory);
    if (!_0x45cc26) {
      return null;
    }
    if (_0x45cc26.custom) {
      return {
        custom: _0x45cc26.custom,
        u32: null,
        dv: null,
        buf: null,
        byteLength: _0x45cc26.byteLength
      };
    }
    var _0x3e0ec9 = _0x45cc26.buf;
    if (_0x296b9d.cachedBuf !== _0x3e0ec9 || !_0x296b9d.cachedDv) {
      _0x296b9d.cachedBuf = _0x3e0ec9;
      _0x296b9d.cachedDv = new DataView(_0x3e0ec9);
      _0x296b9d.cachedU32 = null;
      if (_0x3e0ec9.byteLength <= 4294967295) {
        try {
          _0x296b9d.cachedU32 = new Uint32Array(_0x3e0ec9);
        } catch (_0x3e3209) {
          _0x296b9d.cachedU32 = null;
        }
      }
    }
    return {
      custom: null,
      u32: _0x296b9d.cachedU32,
      dv: _0x296b9d.cachedDv,
      buf: _0x3e0ec9,
      byteLength: _0x3e0ec9.byteLength
    };
  }
  function _0x1532fa(_0x507654, _0x4ef840, _0x158bd4) {
    var _0x31bb4a = _0x4ef840 >>> 0;
    var _0x4e1317 = _0x158bd4 >>> 0;
    if (_0x31bb4a === 0) {
      return {
        ok: false,
        val: 0,
        reason: "null"
      };
    }
    if (_0x31bb4a > 4294967295 - _0x4e1317) {
      return {
        ok: false,
        val: 0,
        reason: "oob"
      };
    }
    var _0x2f4ef5 = _0x31bb4a + _0x4e1317 >>> 0;
    var _0x61fbf8 = _0x4deff3(_0x507654);
    if (!_0x61fbf8 || _0x61fbf8.byteLength < 4 || _0x2f4ef5 + 4 > _0x61fbf8.byteLength) {
      return {
        ok: false,
        val: 0,
        reason: "oob"
      };
    }
    if (_0x61fbf8.custom) {
      try {
        return {
          ok: true,
          val: _0x61fbf8.custom.getUint32(_0x2f4ef5, true) >>> 0,
          reason: null
        };
      } catch (_0x452804) {
        return {
          ok: false,
          val: 0,
          reason: "oob"
        };
      }
    }
    if ((_0x2f4ef5 & 3) === 0 && _0x61fbf8.u32) {
      return {
        ok: true,
        val: _0x61fbf8.u32[_0x2f4ef5 >>> 2] >>> 0,
        reason: null
      };
    }
    return {
      ok: true,
      val: _0x61fbf8.dv.getUint32(_0x2f4ef5, true) >>> 0,
      reason: null
    };
  }
  function _0x57fdb2(_0x57d112) {
    var _0x32d690 = [];
    var _0x270e72 = _0x57d112 >>> 0;
    do {
      var _0x10fdf2 = _0x270e72 & 127;
      _0x270e72 >>>= 7;
      if (_0x270e72 !== 0) {
        _0x10fdf2 |= 128;
      }
      _0x32d690.push(_0x10fdf2);
    } while (_0x270e72 !== 0);
    return _0x32d690;
  }
  function _0x61ea2a(_0x222ffc, _0x4d5ae5) {
    _0x222ffc.push(_0x4d5ae5.length);
    for (var _0x373f05 = 0; _0x373f05 < _0x4d5ae5.length; _0x373f05++) {
      _0x222ffc.push(_0x4d5ae5.charCodeAt(_0x373f05) & 255);
    }
  }
  function _0x13470e(_0x40de29) {
    var _0x379085 = [1, 96, 2, 127, 127, 0];
    var _0x34c714 = _0x57fdb2(_0x40de29.length);
    var _0x2a9c8e = {};
    for (var _0x5cd6ef = 0; _0x5cd6ef < _0x40de29.length; _0x5cd6ef++) {
      _0x34c714.push(1, 101);
      _0x61ea2a(_0x34c714, "f" + _0x5cd6ef);
      _0x34c714.push(0, 0);
      _0x2a9c8e["f" + _0x5cd6ef] = _0x40de29[_0x5cd6ef].js;
    }
    var _0x1f5009 = _0x57fdb2(_0x40de29.length);
    for (var _0x21343a = 0; _0x21343a < _0x40de29.length; _0x21343a++) {
      _0x1f5009.push(0);
    }
    var _0x576a45 = _0x57fdb2(_0x40de29.length);
    for (var _0x422acd = 0; _0x422acd < _0x40de29.length; _0x422acd++) {
      _0x61ea2a(_0x576a45, "w" + _0x422acd);
      _0x576a45.push(0);
      _0x576a45 = _0x576a45.concat(_0x57fdb2(_0x40de29.length + _0x422acd));
    }
    var _0x366dfe = _0x57fdb2(_0x40de29.length);
    for (var _0x1ca4f7 = 0; _0x1ca4f7 < _0x40de29.length; _0x1ca4f7++) {
      var _0x5c17ed = [0, 32, 0, 32, 1, 16].concat(_0x57fdb2(_0x1ca4f7), [11]);
      _0x366dfe = _0x366dfe.concat(_0x57fdb2(_0x5c17ed.length), _0x5c17ed);
    }
    function _0x5cd021(_0x1c466a, _0x5cbd3c) {
      return [_0x1c466a].concat(_0x57fdb2(_0x5cbd3c.length), _0x5cbd3c);
    }
    var _0x4608b8 = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0].concat(_0x5cd021(1, _0x379085), _0x5cd021(2, _0x34c714), _0x5cd021(3, _0x1f5009), _0x5cd021(7, _0x576a45), _0x5cd021(10, _0x366dfe)));
    var _0x50ce6f = new WebAssembly.Instance(new WebAssembly.Module(_0x4608b8), {
      e: _0x2a9c8e
    });
    var _0x54bfd9 = [];
    for (var _0x34e66f = 0; _0x34e66f < _0x40de29.length; _0x34e66f++) {
      _0x54bfd9.push(_0x50ce6f.exports["w" + _0x34e66f]);
    }
    return _0x54bfd9;
  }
  function _0x2c60e4(_0x40f16a) {
    if (typeof WebAssembly === "object" && typeof WebAssembly.Function === "function") {
      try {
        return new WebAssembly.Function({
          parameters: ["i32", "i32"],
          results: []
        }, _0x40f16a);
      } catch (_0x5df72c) {}
    }
    return _0x13470e([{
      arity: 2,
      js: _0x40f16a
    }])[0];
  }
  function _0x7620b(_0x457202) {
    return function _0x32ed5b(_0x1b6f00, _0x7bd665) {
      _0x457202.stats.onDisableCalls++;
      _0x457202.orig.pickupOnDisable(_0x1b6f00 | 0, _0x7bd665 | 0);
      var _0x544e18 = _0x1b6f00 >>> 0;
      if (_0x544e18 === 0) {
        _0x457202.stats.nullThisSkipped++;
        return;
      }
      var _0x23a690 = _0x1532fa(_0x457202, _0x544e18, _0x3c94a2.pickupInteractEvents);
      if (!_0x23a690.ok) {
        _0x457202.stats.outOfBoundsSkipped++;
        return;
      }
      var _0x2bb113 = _0x23a690.val;
      if (_0x2bb113 === 0) {
        _0x457202.stats.nullInteractEventsSkipped++;
        return;
      }
      var _0x56bc19 = _0x1532fa(_0x457202, _0x2bb113, _0x3c94a2.unityObjectCachedPtr);
      if (!_0x56bc19.ok) {
        _0x457202.stats.outOfBoundsSkipped++;
        return;
      }
      if (_0x56bc19.val === 0) {
        _0x457202.stats.destroyedInteractEventsSkipped++;
        return;
      }
      var _0x5c27dd = _0x457202.table && typeof _0x457202.table.get === "function" && _0x457202.table.get(_0x27ba9d.interactableActivate) || _0x457202.orig.interactableActivate;
      if (typeof _0x5c27dd === "function") {
        _0x5c27dd(_0x2bb113 | 0, 0);
        _0x457202.stats.interactEventsRestored++;
      }
    };
  }
  function _0x59a51c(_0x5c4d12) {
    if (!_0x5c4d12 || !_0x5c4d12.table || !_0x5c4d12.memory) {
      throw new Error("install930 requires { table, memory }");
    }
    var _0x27eaae = _0x5c4d12.table;
    var _0x2e0f3c = _0x108784.get(_0x27eaae);
    if (_0x2e0f3c && _0x2e0f3c.installed) {
      _0x3b55bf.lastRecord = _0x2e0f3c;
      _0x5dddb0();
      return false;
    }
    var _0x221d0c = _0x27eaae.get(_0x27ba9d.pickupOnDisable);
    if (_0x221d0c && _0x221d0c.__ss930 === true) {
      if (_0x221d0c.__ss930Record) {
        _0x108784.set(_0x27eaae, _0x221d0c.__ss930Record);
        _0x3b55bf.lastRecord = _0x221d0c.__ss930Record;
      }
      _0x5dddb0();
      return false;
    }
    var _0x10b755 = _0x27eaae.get(_0x27ba9d.interactableActivate);
    if (typeof _0x221d0c !== "function") {
      throw new Error("install930: slot " + _0x27ba9d.pickupOnDisable + " (CollectableItemPickup::OnDisable) is empty");
    }
    if (typeof _0x10b755 !== "function") {
      throw new Error("install930: slot " + _0x27ba9d.interactableActivate + " (InteractableBase::Activate) is empty");
    }
    var _0x194a18 = {
      installed: false,
      installedAt: null,
      table: _0x27eaae,
      memory: _0x5c4d12.memory,
      cachedBuf: null,
      cachedU32: null,
      cachedDv: null,
      orig: {
        pickupOnDisable: _0x221d0c,
        interactableActivate: _0x10b755
      },
      hookedCount: 0,
      hookedSlots: [],
      typeErrors: 0,
      backend: null,
      stats: _0x4e4f84()
    };
    var _0x3433b0 = _0x7620b(_0x194a18);
    var _0x3f045b = typeof WebAssembly !== "undefined" && _0x27eaae instanceof WebAssembly.Table;
    var _0x14c318 = null;
    if (!_0x3f045b) {
      _0x14c318 = _0x3433b0;
      _0x194a18.backend = "js";
      try {
        _0x14c318.__ss930 = true;
        _0x14c318.__ss930Record = _0x194a18;
      } catch (_0x15c20c) {}
      _0x27eaae.set(_0x27ba9d.pickupOnDisable, _0x14c318);
    } else {
      try {
        _0x14c318 = _0x13470e([{
          arity: 2,
          js: _0x3433b0
        }])[0];
        _0x194a18.backend = "wasm";
      } catch (_0x57e192) {
        _0x31514b("single-module build failed, per-hook fallback: " + (_0x57e192 && _0x57e192.message ? _0x57e192.message : _0x57e192));
        try {
          _0x14c318 = _0x2c60e4(_0x3433b0);
          _0x194a18.backend = "wasm-fallback";
        } catch (_0x47c6c4) {
          _0x194a18.typeErrors++;
          _0x31514b("fallback build failed: " + (_0x47c6c4 && _0x47c6c4.message ? _0x47c6c4.message : _0x47c6c4));
          _0x5dddb0();
          return false;
        }
      }
      try {
        _0x14c318.__ss930 = true;
        _0x14c318.__ss930Record = _0x194a18;
      } catch (_0x506fa0) {}
      try {
        _0x27eaae.set(_0x27ba9d.pickupOnDisable, _0x14c318);
      } catch (_0x13623b) {
        _0x194a18.typeErrors++;
        _0x31514b("table.set(" + _0x27ba9d.pickupOnDisable + ") failed: " + (_0x13623b && _0x13623b.message ? _0x13623b.message : _0x13623b));
        _0x5dddb0();
        return false;
      }
    }
    _0x194a18.installedFn = _0x14c318;
    _0x194a18.hookedSlots = [_0x27ba9d.pickupOnDisable];
    _0x194a18.hookedCount = 1;
    _0x194a18.installed = true;
    try {
      _0x194a18.installedAt = new Date().toISOString();
    } catch (_0x5e3b2c) {
      _0x194a18.installedAt = "t";
    }
    _0x108784.set(_0x27eaae, _0x194a18);
    _0x3b55bf.lastRecord = _0x194a18;
    _0x5dddb0();
    return true;
  }
  function _0x3e11ae(_0x1dca25) {
    var _0x569729 = _0x1dca25 || _0x3b55bf.lastRecord && _0x3b55bf.lastRecord.table;
    if (!_0x569729) {
      return false;
    }
    var _0x2cb4a4 = _0x108784.get(_0x569729);
    if (!_0x2cb4a4 || !_0x2cb4a4.installed) {
      return false;
    }
    if (_0x2cb4a4.installedFn && _0x569729.get(_0x27ba9d.pickupOnDisable) !== _0x2cb4a4.installedFn) {
      _0x31514b("uninstall930 refused: slot ownership changed");
      return false;
    }
    _0x569729.set(_0x27ba9d.pickupOnDisable, _0x2cb4a4.orig.pickupOnDisable);
    if (_0x569729.get(_0x27ba9d.pickupOnDisable) !== _0x2cb4a4.orig.pickupOnDisable) {
      return false;
    }
    _0x2cb4a4.installed = false;
    _0x2cb4a4.hookedSlots = [];
    _0x2cb4a4.hookedCount = 0;
    _0x2cb4a4.cachedBuf = null;
    _0x2cb4a4.cachedU32 = null;
    _0x2cb4a4.cachedDv = null;
    _0x108784.delete(_0x569729);
    _0x5dddb0();
    return true;
  }
  function _0x420c89(_0x198b55) {
    var _0x267573 = _0x198b55 ? _0x108784.get(_0x198b55) : _0x3b55bf.lastRecord;
    if (_0x267573) {
      _0x267573.stats = _0x4e4f84();
    }
  }
  function _0x2fa248(_0x233117) {
    var _0x3aafef = _0x233117 ? _0x108784.get(_0x233117) : _0x3b55bf.lastRecord;
    if (!_0x3aafef) {
      return Object.assign(_0x4e4f84(), {
        installed: false,
        hookedCount: 0,
        hookedSlots: [],
        typeErrors: 0,
        backend: null
      });
    }
    return Object.assign({}, _0x3aafef.stats, {
      installed: _0x3aafef.installed,
      hookedCount: _0x3aafef.hookedCount,
      hookedSlots: _0x3aafef.hookedSlots.slice(),
      typeErrors: _0x3aafef.typeErrors,
      backend: _0x3aafef.backend
    });
  }
  var _0x1216b4 = Object.assign({}, _0x27ba9d);
  var _0x4bfae7 = Object.assign({}, _0x3c94a2);
  function _0x594a16(_0x50c6e2, _0x1c791b) {
    if (!_0x50c6e2 || typeof _0x50c6e2 !== "object") {
      return null;
    }
    var _0x1ef04a = _0x50c6e2.kl || _0x50c6e2.__indirect_function_table || _0x50c6e2.wasmTable || _0x1c791b && _0x1c791b.env && (_0x1c791b.env.__indirect_function_table || _0x1c791b.env.wasmTable) || null;
    if (_0x1ef04a && typeof _0x1ef04a.get === "function" && _0x1ef04a.length > _0x27ba9d.interactableActivate) {
      return _0x1ef04a;
    }
    if (typeof WebAssembly !== "undefined") {
      var _0x3508ba = null;
      var _0x40c18a = [];
      try {
        _0x40c18a = Object.keys(_0x50c6e2);
      } catch (_0x1c317b) {}
      for (var _0x5762ef = 0; _0x5762ef < _0x40c18a.length; _0x5762ef++) {
        var _0xea0c3e = null;
        try {
          _0xea0c3e = _0x50c6e2[_0x40c18a[_0x5762ef]];
        } catch (_0x32fd3e) {
          continue;
        }
        if (_0xea0c3e instanceof WebAssembly.Table && _0xea0c3e.length > _0x27ba9d.interactableActivate) {
          if (!_0x3508ba || _0xea0c3e.length > _0x3508ba.length) {
            _0x3508ba = _0xea0c3e;
          }
        }
      }
      if (_0x3508ba) {
        return _0x3508ba;
      }
    }
    return null;
  }
  function _0x1a5080(_0x250fa3, _0x10287a) {
    if (!_0x250fa3 || typeof _0x250fa3 !== "object") {
      return null;
    }
    var _0x4b5387 = _0x250fa3.Kk || _0x250fa3.il || _0x250fa3.memory || _0x250fa3.wasmMemory || _0x10287a && _0x10287a.env && (_0x10287a.env.memory || _0x10287a.env.wasmMemory) || null;
    if (_0x4b5387 && _0x4b5387.buffer) {
      return _0x4b5387;
    }
    if (typeof WebAssembly !== "undefined") {
      var _0x5c18c5 = [];
      try {
        _0x5c18c5 = Object.keys(_0x250fa3);
      } catch (_0x46b781) {}
      for (var _0x3cda6f = 0; _0x3cda6f < _0x5c18c5.length; _0x3cda6f++) {
        var _0x4cb99a = null;
        try {
          _0x4cb99a = _0x250fa3[_0x5c18c5[_0x3cda6f]];
        } catch (_0x2962e0) {
          continue;
        }
        if (_0x4cb99a instanceof WebAssembly.Memory) {
          return _0x4cb99a;
        }
      }
    }
    return null;
  }
  function _0x1b1625(_0x54b4d4) {
    try {
      var _0x97dd77 = _0x54b4d4 && _0x54b4d4.unityInstance;
      var _0x108a79 = _0x97dd77 && _0x97dd77.Module || _0x54b4d4 && _0x54b4d4.Module || null;
      if (!_0x108a79) {
        return null;
      }
      if (_0x108a79.asm) {
        var _0x51f30f = _0x594a16(_0x108a79.asm, null);
        if (_0x51f30f) {
          return _0x51f30f;
        }
      }
      if (_0x108a79.wasmTable && typeof _0x108a79.wasmTable.get === "function" && _0x108a79.wasmTable.length > _0x27ba9d.interactableActivate) {
        return _0x108a79.wasmTable;
      }
    } catch (_0x23ef01) {}
    return null;
  }
  function _0x4a7a96(_0x225065) {
    try {
      var _0x58bfa8 = _0x225065 && _0x225065.unityInstance;
      var _0x37693b = _0x58bfa8 && _0x58bfa8.Module || _0x225065 && _0x225065.Module || null;
      if (!_0x37693b) {
        return null;
      }
      if (_0x37693b.asm) {
        var _0x34283d = _0x1a5080(_0x37693b.asm, null);
        if (_0x34283d) {
          return _0x34283d;
        }
      }
      if (typeof WebAssembly !== "undefined" && _0x37693b.wasmMemory instanceof WebAssembly.Memory) {
        return _0x37693b.wasmMemory;
      }
      if (_0x37693b.HEAPU8 && _0x37693b.HEAPU8.buffer) {
        return {
          get buffer() {
            try {
              return _0x37693b.HEAPU8.buffer;
            } catch (_0x190115) {
              return null;
            }
          }
        };
      }
    } catch (_0x5a9e1f) {}
    return null;
  }
  var _0x374842 = _0x2f3075.__ssSharedMethodReconciler936 || _0x2f3075.__ssSharedMethodReconciler930 || {
    patchId: "936-shared-method-divergence-reconciler-v2",
    version: "954-binary-trampoline-v3+4gb-grow-and-ownership-safe",
    installed: false,
    installedAt: null,
    hookedCount: 0,
    hookedSlots: [],
    typeErrors: 0,
    backend: null,
    notes: _0x3b55bf.notes
  };
  _0x374842.patchId = "936-shared-method-divergence-reconciler-v2";
  _0x374842.version = "936-binary-trampoline-v2+4gb-grow-safe";
  _0x374842.notes = _0x3b55bf.notes;
  function _0x5dddb0() {
    var _0x32c91e = _0x3b55bf.lastRecord;
    _0x374842.installed = Boolean(_0x32c91e && _0x32c91e.installed);
    _0x374842.installedAt = _0x32c91e && _0x32c91e.installed ? _0x32c91e.installedAt : null;
    _0x374842.hookedCount = _0x32c91e && _0x32c91e.installed ? _0x32c91e.hookedCount : 0;
    _0x374842.hookedSlots = _0x32c91e && _0x32c91e.installed ? _0x32c91e.hookedSlots.slice() : [];
    _0x374842.typeErrors = _0x32c91e ? _0x32c91e.typeErrors : 0;
    _0x374842.backend = _0x32c91e ? _0x32c91e.backend : null;
  }
  function _0x2d0ad6(_0x33ea3b) {
    try {
      var _0x310b69 = _0x33ea3b && _0x33ea3b.location && typeof _0x33ea3b.location.search === "string" ? _0x33ea3b.location.search : "";
      return /(?:^\?|&)patch930=(?:0|off|false)(?:&|$)/i.test(_0x310b69);
    } catch (_0x194ab0) {
      return false;
    }
  }
  function _0x318ea3(_0x2752cf) {
    var _0x105635 = _0x2752cf || _0x2f3075;
    if (_0x2d0ad6(_0x105635)) {
      return false;
    }
    var _0x572500 = _0x1b1625(_0x105635);
    if (!_0x572500) {
      return Boolean(_0x3b55bf.lastRecord && _0x3b55bf.lastRecord.installed);
    }
    var _0x31de2d = _0x108784.get(_0x572500);
    if (_0x31de2d && _0x31de2d.installed) {
      _0x3b55bf.lastRecord = _0x31de2d;
      _0x5dddb0();
      return true;
    }
    var _0x59f66f = _0x4a7a96(_0x105635);
    if (!_0x59f66f) {
      return false;
    }
    try {
      _0x59a51c({
        table: _0x572500,
        memory: _0x59f66f
      });
    } catch (_0x23f10d) {
      _0x31514b("install threw: " + String(_0x23f10d && _0x23f10d.message || _0x23f10d).slice(0, 160));
      _0x5dddb0();
      return false;
    }
    _0x5dddb0();
    return Boolean(_0x374842.installed && _0x374842.hookedCount >= 1);
  }
  function _0x2dfa19() {
    try {
      _0x318ea3(_0x2f3075);
    } catch (_0x16e411) {}
    _0x5dddb0();
    return {
      patchId: _0x374842.patchId,
      version: _0x374842.version,
      installed: _0x374842.installed,
      installedAt: _0x374842.installedAt,
      hookedCount: _0x374842.hookedCount,
      hookedSlots: _0x374842.hookedSlots.slice(),
      typeErrors: _0x374842.typeErrors,
      backend: _0x374842.backend,
      stats: _0x2fa248(),
      notes: _0x3b55bf.notes.slice(-20)
    };
  }
  _0x374842.install = _0x59a51c;
  _0x374842.uninstall = _0x3e11ae;
  _0x374842.stats = _0x2fa248;
  _0x374842.resetStats = _0x420c89;
  _0x374842.tryInstall = function () {
    return _0x318ea3(_0x2f3075);
  };
  _0x374842.status = _0x2dfa19;
  _0x374842.getStatus = _0x2dfa19;
  _0x374842.slots = _0x1216b4;
  _0x374842.offsets = _0x4bfae7;
  _0x2f3075.__ssSharedMethodReconciler930 = _0x374842;
  _0x2f3075.__ssSharedMethodReconciler936 = _0x374842;
  _0x2f3075.__sharedMethodPatch930 = _0x374842;
  _0x2f3075.__sharedMethodPatch936 = _0x374842;
  _0x2f3075.__patch930 = _0x374842;
  _0x2f3075.__patch936 = _0x374842;
  _0x2f3075.__ssSharedMethodReconcilerStatus930 = _0x2dfa19;
  _0x2f3075.__ssSharedMethodReconcilerStatus936 = _0x2dfa19;
  _0x5dddb0();
  function _0x4163fd(_0x1aa241) {
    if (!_0x1aa241 || typeof WebAssembly === "undefined") {
      return false;
    }
    try {
      var _0x3f9680 = _0x1aa241.location && typeof _0x1aa241.location.search === "string" ? _0x1aa241.location.search : "";
      if (/(?:^\?|&)patch930=(?:0|off|false)(?:&|$)/i.test(_0x3f9680)) {
        return false;
      }
    } catch (_0x516c53) {}
    if (!_0x1aa241.__ssPatch936SharedWasmHookInstalled) {
      _0x1aa241.__ssPatch936SharedWasmHookInstalled = true;
      var _0x56a698 = WebAssembly.instantiate;
      if (typeof _0x56a698 === "function") {
        WebAssembly.instantiate = function (_0x1d7190, _0x26681d) {
          return _0x56a698.call(WebAssembly, _0x1d7190, _0x26681d).then(function (_0xb0ed0a) {
            try {
              var _0x9182ad = _0xb0ed0a && _0xb0ed0a.instance ? _0xb0ed0a.instance : _0xb0ed0a;
              if (_0x9182ad && _0x9182ad.exports) {
                var _0x3f4e52 = _0x594a16(_0x9182ad.exports, _0x26681d);
                var _0x9c9f9f = _0x1a5080(_0x9182ad.exports, _0x26681d);
                if (_0x3f4e52 && _0x9c9f9f) {
                  _0x59a51c({
                    table: _0x3f4e52,
                    memory: _0x9c9f9f
                  });
                }
              }
            } catch (_0x2248ce) {}
            return _0xb0ed0a;
          });
        };
      }
      var _0x559973 = WebAssembly.instantiateStreaming;
      if (typeof _0x559973 === "function") {
        WebAssembly.instantiateStreaming = function (_0x3d5bb0, _0xb5c60c) {
          return _0x559973.call(WebAssembly, _0x3d5bb0, _0xb5c60c).then(function (_0x3d4fd8) {
            try {
              var _0x1ca3dc = _0x3d4fd8 && _0x3d4fd8.instance ? _0x3d4fd8.instance : _0x3d4fd8;
              if (_0x1ca3dc && _0x1ca3dc.exports) {
                var _0x13bdc0 = _0x594a16(_0x1ca3dc.exports, _0xb5c60c);
                var _0x8a3c82 = _0x1a5080(_0x1ca3dc.exports, _0xb5c60c);
                if (_0x13bdc0 && _0x8a3c82) {
                  _0x59a51c({
                    table: _0x13bdc0,
                    memory: _0x8a3c82
                  });
                }
              }
            } catch (_0x558709) {}
            return _0x3d4fd8;
          });
        };
      }
    }
    try {
      _0x318ea3(_0x1aa241);
    } catch (_0x3938c4) {}
    if (!_0x1aa241.__ssPatch936SharedPollInstalled && (!_0x374842.installed || !(_0x374842.hookedCount >= 1))) {
      _0x1aa241.__ssPatch936SharedPollInstalled = true;
      var _0x58041a = 0;
      var _0x5278ea = setInterval(function () {
        _0x58041a++;
        var _0x5bfc94 = false;
        try {
          _0x5bfc94 = _0x318ea3(_0x1aa241);
        } catch (_0x290d29) {}
        if (_0x5bfc94 || _0x58041a >= 240) {
          try {
            clearInterval(_0x5278ea);
          } catch (_0x6f897e) {}
          if (_0x5bfc94) {
            _0x31514b("hooked after " + _0x58041a + " poll(s)");
          }
        }
      }, 500);
    }
    return true;
  }
  if (typeof window !== "undefined") {
    _0x4163fd(window);
  }
  if (typeof exports === "object" && typeof module === "object" && module.exports) {
    exports.install930 = _0x59a51c;
    exports.uninstall930 = _0x3e11ae;
    exports.stats930 = _0x2fa248;
    exports.slots930 = _0x1216b4;
    exports.offsets930 = _0x4bfae7;
    exports.resetStats930 = _0x420c89;
    exports.install936 = _0x59a51c;
    exports.uninstall936 = _0x3e11ae;
    exports.stats936 = _0x2fa248;
    exports.slots936 = _0x1216b4;
    exports.offsets936 = _0x4bfae7;
    exports.resetStats936 = _0x420c89;
    exports.status936 = _0x2dfa19;
    exports.installBrowserAutoHook936 = _0x4163fd;
  }
})(typeof window !== "undefined" ? window : typeof globalThis !== "undefined" ? globalThis : this);
(function (_0x55e982) {
  'use strict';

  var _0x3c10e4 = Object.freeze({
    SAVE_SLOT_VALIDATE_DESELECT_MOVENEXT: 68067,
    EVENT_SYSTEM_GET_CURRENT: 137227,
    COMPONENT_GET_GAMEOBJECT: 28128,
    OBJECT_OP_INEQUALITY: 29783
  });
  var _0x1534d6 = Object.freeze({
    SM_STATE: 8,
    SM_THIS: 16,
    EVENT_SYSTEM_CURRENT_SELECTED: 36
  });
  var _0x2315ee = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 7, 1, 96, 2, 127, 127, 1, 127, 2, 7, 1, 1, 101, 1, 102, 0, 0, 3, 2, 1, 0, 7, 5, 1, 1, 116, 0, 1, 10, 10, 1, 8, 0, 32, 0, 32, 1, 16, 0, 11]);
  var _0x2b54d2 = null;
  function _0x31ecee(_0x161aac) {
    if (!_0x2b54d2) {
      _0x2b54d2 = new WebAssembly.Module(_0x2315ee);
    }
    return new WebAssembly.Instance(_0x2b54d2, {
      e: {
        f: _0x161aac
      }
    }).exports.t;
  }
  var _0x595bb0 = _0x55e982.__ssCoroutineTableMap936 ||= new WeakMap();
  var _0x335249 = _0x55e982.__ssCoroutineShared936 ||= {
    lastActiveRecord: null,
    notes: []
  };
  function _0x139b1d(_0x58485c) {
    if (_0x335249.notes.length < 200) {
      _0x335249.notes.push(String(_0x58485c));
    }
  }
  function _0xe1222c(_0x276d77) {
    if (!_0x276d77) {
      return null;
    }
    try {
      if (typeof _0x276d77 === "function") {
        _0x276d77 = _0x276d77();
      }
      if (!_0x276d77) {
        return null;
      }
      var _0x5be577 = _0x276d77 instanceof ArrayBuffer || typeof SharedArrayBuffer !== "undefined" && _0x276d77 instanceof SharedArrayBuffer;
      var _0x116efb = _0x5be577 ? _0x276d77 : _0x276d77.buffer || null;
      if (!_0x116efb || typeof _0x116efb.byteLength !== "number" || _0x116efb.detached === true) {
        return null;
      }
      return _0x116efb;
    } catch (_0x784e45) {
      return null;
    }
  }
  function _0x2be9d7(_0x995072, _0x1ed416) {
    if (_0x995072 && typeof _0x995072.getUint32 === "function" && typeof _0x995072.byteLength === "number") {
      if (_0x995072.detached === true || _0x995072.buffer && _0x995072.buffer.detached === true) {
        return null;
      }
      return _0x995072;
    }
    var _0x2dd9c4 = _0xe1222c(_0x995072);
    if (!_0x2dd9c4) {
      return null;
    }
    if (_0x1ed416.buf !== _0x2dd9c4 || !_0x1ed416.dv) {
      _0x1ed416.buf = _0x2dd9c4;
      _0x1ed416.dv = new DataView(_0x2dd9c4);
    }
    return _0x1ed416.dv;
  }
  function _0x198ce5(_0x7c20db, _0x4d4a21, _0x297a51) {
    if (!_0x7c20db || _0x7c20db.detached === true || _0x7c20db.buffer && _0x7c20db.buffer.detached === true) {
      return false;
    }
    var _0x5b8ed0 = _0x4d4a21 >>> 0;
    if (!Number.isInteger(_0x297a51) || _0x297a51 < 0 || _0x297a51 > 4294967296) {
      return false;
    }
    if (_0x5b8ed0 > 4294967296 - _0x297a51) {
      return false;
    }
    return _0x5b8ed0 + _0x297a51 <= _0x7c20db.byteLength;
  }
  function _0x68c218(_0x2493e4, _0x12763a) {
    if (typeof _0x2493e4.getInt32 === "function") {
      return _0x2493e4.getInt32(_0x12763a, true) | 0;
    }
    return _0x2493e4.getUint32(_0x12763a, true) | 0;
  }
  function _0xc862ce(_0x4b94ea, _0x5d79e3, _0x5dde8b) {
    if (typeof _0x4b94ea.setInt32 === "function") {
      _0x4b94ea.setInt32(_0x5d79e3, _0x5dde8b, true);
      return;
    }
    if (typeof _0x4b94ea.setUint32 === "function") {
      _0x4b94ea.setUint32(_0x5d79e3, _0x5dde8b >>> 0, true);
      return;
    }
    throw new TypeError("patch954(932): memory adapter is not writable");
  }
  function _0x35cfba(_0x581a14, _0x3edf16) {
    if (typeof _0x581a14.length === "number" && _0x3edf16 >= _0x581a14.length) {
      return null;
    }
    var _0x18b737 = _0x581a14.get(_0x3edf16);
    if (typeof _0x18b737 === "function") {
      return _0x18b737;
    } else {
      return null;
    }
  }
  function _0x32035e(_0x43563a) {
    if (!_0x43563a || !_0x43563a.table || typeof _0x43563a.table.get !== "function" || typeof _0x43563a.table.set !== "function") {
      throw new TypeError("patch954(932): opts.table is required");
    }
    if (!_0x43563a.memory) {
      throw new TypeError("patch954(932): opts.memory is required");
    }
    var _0x246095 = _0x43563a.table;
    var _0x5346fd = _0x595bb0.get(_0x246095);
    if (_0x5346fd && _0x5346fd.rollbackFailed) {
      throw new Error("patch954(932): prior installation rollback failed");
    }
    if (_0x5346fd && _0x5346fd.installed) {
      _0x335249.lastActiveRecord = _0x5346fd;
      return _0x5346fd;
    }
    var _0x20d012 = _0x3c10e4.SAVE_SLOT_VALIDATE_DESELECT_MOVENEXT;
    if (typeof _0x246095.length === "number" && _0x20d012 >= _0x246095.length) {
      throw new RangeError("patch954(932): table is smaller than slot " + _0x20d012);
    }
    var _0x49ec52 = _0x246095.get(_0x20d012);
    if (_0x49ec52 && _0x49ec52.__ss932 === true && _0x49ec52.__ss932Record) {
      var _0xa08a9b = _0x49ec52.__ss932Record;
      _0x595bb0.set(_0x246095, _0xa08a9b);
      _0x335249.lastActiveRecord = _0xa08a9b;
      return _0xa08a9b;
    }
    if (typeof _0x49ec52 !== "function") {
      throw new Error("patch954(932): slot " + _0x20d012 + " is null/unpopulated");
    }
    var _0xa4341d = typeof WebAssembly !== "undefined" && typeof WebAssembly.Table === "function" && _0x246095 instanceof WebAssembly.Table;
    if (_0xa4341d) {
      [_0x3c10e4.EVENT_SYSTEM_GET_CURRENT, _0x3c10e4.COMPONENT_GET_GAMEOBJECT, _0x3c10e4.OBJECT_OP_INEQUALITY].forEach(function (_0x3383d0) {
        if (!_0x35cfba(_0x246095, _0x3383d0)) {
          throw new Error("patch954(932): required helper is missing at " + _0x3383d0);
        }
      });
    }
    var _0x2fffae = {
      buf: null,
      dv: null
    };
    var _0x5abcbd = {
      installed: false,
      targetSlot: _0x20d012,
      totalCalls: 0,
      postWaitChecks: 0,
      shortCircuitedSelfDeselectCount: 0,
      shortCircuitedState1Count: 0,
      shortCircuitedState3Count: 0,
      delegatedToOrigCount: 0,
      changedSnapshotSkipped: 0,
      errors: 0
    };
    function _0x4a5673(_0x2b8d0b, _0x553836) {
      _0x5abcbd.totalCalls++;
      var _0xe72fbb = _0x2b8d0b >>> 0;
      if (_0xe72fbb !== 0) {
        try {
          var _0x144946 = _0x2be9d7(_0x43563a.memory, _0x2fffae);
          if (_0x144946 && _0xe72fbb <= 4294967295 - _0x1534d6.SM_THIS && _0x198ce5(_0x144946, _0xe72fbb + _0x1534d6.SM_STATE, 4) && _0x198ce5(_0x144946, _0xe72fbb + _0x1534d6.SM_THIS, 4)) {
            var _0x44fc48 = _0xe72fbb + _0x1534d6.SM_STATE;
            var _0x354386 = _0xe72fbb + _0x1534d6.SM_THIS;
            var _0x30e7a2 = _0x68c218(_0x144946, _0x44fc48);
            if (_0x30e7a2 === 1 || _0x30e7a2 === 3) {
              _0x5abcbd.postWaitChecks++;
              var _0x394f16 = _0x144946.getUint32(_0x354386, true) >>> 0;
              var _0x39d7fb = _0x35cfba(_0x246095, _0x3c10e4.EVENT_SYSTEM_GET_CURRENT);
              var _0x1f0069 = _0x35cfba(_0x246095, _0x3c10e4.COMPONENT_GET_GAMEOBJECT);
              if (_0x394f16 !== 0 && _0x39d7fb && _0x1f0069) {
                var _0x43a4f5 = _0x39d7fb(0) >>> 0;
                _0x144946 = _0x2be9d7(_0x43563a.memory, _0x2fffae);
                if (_0x43a4f5 !== 0 && _0x144946 && _0x43a4f5 <= 4294967295 - _0x1534d6.EVENT_SYSTEM_CURRENT_SELECTED) {
                  var _0x596cff = _0x43a4f5 + _0x1534d6.EVENT_SYSTEM_CURRENT_SELECTED;
                  if (_0x198ce5(_0x144946, _0x596cff, 4)) {
                    var _0x514764 = _0x144946.getUint32(_0x596cff, true) >>> 0;
                    if (_0x514764 !== 0) {
                      var _0x4c6402 = _0x1f0069(_0x394f16 | 0, 0) >>> 0;
                      var _0x208ddd = _0x35cfba(_0x246095, _0x3c10e4.OBJECT_OP_INEQUALITY);
                      var _0x4aab75 = false;
                      if (_0x208ddd) {
                        _0x4aab75 = _0x4c6402 !== 0 && (_0x208ddd(_0x514764 | 0, _0x4c6402 | 0, 0) | 0) === 0;
                      } else {
                        _0x4aab75 = _0x4c6402 !== 0 && _0x514764 === _0x4c6402;
                      }
                      if (_0x4aab75) {
                        var _0x11c4a2 = _0x39d7fb(0) >>> 0;
                        _0x144946 = _0x2be9d7(_0x43563a.memory, _0x2fffae);
                        if (_0x11c4a2 === _0x43a4f5 && _0x144946 && _0x198ce5(_0x144946, _0x44fc48, 4) && _0x198ce5(_0x144946, _0x354386, 4) && _0x198ce5(_0x144946, _0x596cff, 4) && _0x68c218(_0x144946, _0x44fc48) === _0x30e7a2 && _0x144946.getUint32(_0x354386, true) >>> 0 === _0x394f16 && _0x144946.getUint32(_0x596cff, true) >>> 0 === _0x514764) {
                          _0xc862ce(_0x144946, _0x44fc48, -1);
                          _0x5abcbd.shortCircuitedSelfDeselectCount++;
                          if (_0x30e7a2 === 1) {
                            _0x5abcbd.shortCircuitedState1Count++;
                          } else {
                            _0x5abcbd.shortCircuitedState3Count++;
                          }
                          return 0;
                        }
                        _0x5abcbd.changedSnapshotSkipped++;
                      }
                    }
                  }
                }
              }
            }
          }
        } catch (_0xfa9576) {
          _0x5abcbd.errors++;
        }
      }
      _0x5abcbd.delegatedToOrigCount++;
      return _0x49ec52(_0x2b8d0b | 0, _0x553836 | 0) | 0;
    }
    var _0x4a80ff = _0xa4341d ? _0x31ecee(_0x4a5673) : _0x4a5673;
    var _0x3bf98d;
    try {
      _0x3bf98d = new Date().toISOString();
    } catch (_0x490cb9) {
      _0x3bf98d = "t";
    }
    var _0xe3daff = {
      installed: false,
      installedAt: _0x3bf98d,
      table: _0x246095,
      targetSlot: _0x20d012,
      origValidateDeselectMoveNext: _0x49ec52,
      wasmTrampoline: _0x4a80ff,
      rollbackFailed: false,
      stats: _0x5abcbd,
      uninstall: function () {
        return _0x32cee3(_0x246095);
      }
    };
    try {
      _0x4a80ff.__ss932 = true;
      _0x4a80ff.__ss954 = true;
      _0x4a80ff.__ss932Record = _0xe3daff;
    } catch (_0x306b85) {}
    try {
      if (_0x246095.get(_0x20d012) !== _0x49ec52) {
        throw new Error("target changed during preparation");
      }
      _0x246095.set(_0x20d012, _0x4a80ff);
      if (_0x246095.get(_0x20d012) !== _0x4a80ff) {
        throw new Error("target write was not retained");
      }
    } catch (_0x2c4f3b) {
      try {
        var _0x76ad42 = _0x246095.get(_0x20d012);
        if (_0x76ad42 === _0x4a80ff) {
          _0x246095.set(_0x20d012, _0x49ec52);
        }
        if (_0x246095.get(_0x20d012) !== _0x49ec52) {
          throw new Error("original target was not restored");
        }
      } catch (_0x5c7380) {
        _0xe3daff.rollbackFailed = true;
        _0x595bb0.set(_0x246095, _0xe3daff);
        _0x335249.lastActiveRecord = _0xe3daff;
        _0x139b1d("installation rollback failed: " + String(_0x5c7380 && _0x5c7380.message || _0x5c7380));
      }
      throw _0x2c4f3b;
    }
    _0xe3daff.installed = true;
    _0x5abcbd.installed = true;
    _0x595bb0.set(_0x246095, _0xe3daff);
    _0x335249.lastActiveRecord = _0xe3daff;
    return _0xe3daff;
  }
  function _0x32cee3(_0x1a49d4) {
    var _0xd2653c = _0x1a49d4 || _0x335249.lastActiveRecord && _0x335249.lastActiveRecord.table;
    if (!_0xd2653c) {
      return false;
    }
    var _0x159629 = _0x595bb0.get(_0xd2653c);
    if (!_0x159629 || !_0x159629.installed) {
      return false;
    }
    if (_0xd2653c.get(_0x159629.targetSlot) !== _0x159629.wasmTrampoline) {
      _0x139b1d("uninstall refused: target ownership changed");
      return false;
    }
    _0xd2653c.set(_0x159629.targetSlot, _0x159629.origValidateDeselectMoveNext);
    if (_0xd2653c.get(_0x159629.targetSlot) !== _0x159629.origValidateDeselectMoveNext) {
      return false;
    }
    _0x159629.installed = false;
    _0x159629.stats.installed = false;
    _0x595bb0.delete(_0xd2653c);
    if (_0x335249.lastActiveRecord === _0x159629) {
      _0x335249.lastActiveRecord = null;
    }
    return true;
  }
  function _0x150305(_0x3d6750) {
    var _0x47a3b0 = _0x3d6750 ? _0x595bb0.get(_0x3d6750) : _0x335249.lastActiveRecord;
    if (_0x47a3b0) {
      return Object.assign({}, _0x47a3b0.stats);
    } else {
      return null;
    }
  }
  function _0x1d06f2(_0x130923) {
    try {
      var _0x15a967 = _0x130923 && _0x130923.location && typeof _0x130923.location.search === "string" ? _0x130923.location.search : "";
      return /(?:^\?|&)patch932=(?:0|off|false)(?:&|$)/i.test(_0x15a967);
    } catch (_0xba4dd8) {
      return false;
    }
  }
  function _0x3f2962(_0x53a585, _0x18916a) {
    if (!_0x53a585 || typeof _0x53a585 !== "object") {
      return null;
    }
    var _0x2b920d = _0x53a585.__indirect_function_table || _0x53a585.wasmTable || _0x53a585.kl || _0x18916a && _0x18916a.env && (_0x18916a.env.__indirect_function_table || _0x18916a.env.wasmTable) || null;
    if (_0x2b920d && typeof _0x2b920d.get === "function" && typeof _0x2b920d.set === "function" && typeof _0x2b920d.length === "number" && _0x2b920d.length > _0x3c10e4.EVENT_SYSTEM_GET_CURRENT) {
      return _0x2b920d;
    }
    var _0x35b0c9 = null;
    var _0x53aa84 = [];
    try {
      _0x53aa84 = Object.keys(_0x53a585);
    } catch (_0x2a9460) {}
    for (var _0x19bf13 = 0; _0x19bf13 < _0x53aa84.length; _0x19bf13++) {
      var _0x105275;
      try {
        _0x105275 = _0x53a585[_0x53aa84[_0x19bf13]];
      } catch (_0x258e59) {
        continue;
      }
      if (_0x105275 && typeof _0x105275.get === "function" && typeof _0x105275.set === "function" && typeof _0x105275.length === "number" && _0x105275.length > _0x3c10e4.EVENT_SYSTEM_GET_CURRENT && (!_0x35b0c9 || _0x105275.length > _0x35b0c9.length)) {
        _0x35b0c9 = _0x105275;
      }
    }
    return _0x35b0c9;
  }
  function _0xf751a4(_0x5c325, _0x30d2a5) {
    if (!_0x5c325 || typeof _0x5c325 !== "object") {
      return null;
    }
    var _0x504e3d = [_0x5c325.memory, _0x5c325.wasmMemory, _0x5c325.Kk, _0x5c325.il, _0x30d2a5 && _0x30d2a5.env && _0x30d2a5.env.memory, _0x30d2a5 && _0x30d2a5.env && _0x30d2a5.env.wasmMemory];
    for (var _0xb00fe5 = 0; _0xb00fe5 < _0x504e3d.length; _0xb00fe5++) {
      var _0x3e4597 = _0x504e3d[_0xb00fe5];
      if (_0x3e4597 && (_0x3e4597.buffer || typeof _0x3e4597.getUint32 === "function")) {
        return _0x3e4597;
      }
    }
    if (typeof WebAssembly !== "undefined") {
      var _0x4375ea = [];
      try {
        _0x4375ea = Object.keys(_0x5c325);
      } catch (_0xd05bd9) {}
      for (var _0x25a45e = 0; _0x25a45e < _0x4375ea.length; _0x25a45e++) {
        var _0x246cc9;
        try {
          _0x246cc9 = _0x5c325[_0x4375ea[_0x25a45e]];
        } catch (_0x172650) {
          continue;
        }
        if (_0x246cc9 instanceof WebAssembly.Memory) {
          return _0x246cc9;
        }
      }
    }
    return null;
  }
  function _0x1e023d(_0x398a2f, _0x537d7f) {
    if (_0x1d06f2(_0x55e982)) {
      return null;
    }
    var _0x1766d = _0x3f2962(_0x398a2f, _0x537d7f);
    var _0x13d769 = _0xf751a4(_0x398a2f, _0x537d7f);
    if (!_0x1766d || !_0x13d769) {
      return null;
    }
    try {
      return _0x32035e({
        table: _0x1766d,
        memory: _0x13d769
      });
    } catch (_0x56988c) {
      return null;
    }
  }
  function _0x1eadde(_0x155d66) {
    var _0x252643 = _0x155d66 || _0x55e982;
    if (_0x1d06f2(_0x252643)) {
      return null;
    }
    try {
      var _0x122d27 = _0x252643.unityInstance && _0x252643.unityInstance.Module || _0x252643.Module || null;
      if (!_0x122d27) {
        return null;
      }
      var _0x44f41a = _0x122d27.asm && _0x3f2962(_0x122d27.asm, null);
      if (!_0x44f41a && _0x122d27.wasmTable && typeof _0x122d27.wasmTable.get === "function" && _0x122d27.wasmTable.length > _0x3c10e4.EVENT_SYSTEM_GET_CURRENT) {
        _0x44f41a = _0x122d27.wasmTable;
      }
      var _0x37c888 = _0x122d27.asm && _0xf751a4(_0x122d27.asm, null);
      if (!_0x37c888 && _0x122d27.wasmMemory && _0x122d27.wasmMemory.buffer) {
        _0x37c888 = _0x122d27.wasmMemory;
      }
      if (!_0x37c888 && _0x122d27.HEAPU8 && _0x122d27.HEAPU8.buffer) {
        _0x37c888 = function () {
          if (_0x122d27.HEAPU8 && _0x122d27.HEAPU8.buffer) {
            return _0x122d27.HEAPU8.buffer;
          } else {
            return null;
          }
        };
      }
      if (!_0x44f41a || !_0x37c888) {
        return null;
      }
      return _0x32035e({
        table: _0x44f41a,
        memory: _0x37c888
      });
    } catch (_0x36ee65) {
      _0x139b1d("tryInstallFromModule error: " + String(_0x36ee65 && _0x36ee65.message || _0x36ee65).slice(0, 160));
      return null;
    }
  }
  function _0xd2b05c(_0x5ccf11) {
    if (!_0x5ccf11 || typeof WebAssembly === "undefined" || _0x1d06f2(_0x5ccf11)) {
      return false;
    }
    if (!_0x5ccf11.__ssPatch932WasmHookInstalled) {
      _0x5ccf11.__ssPatch932WasmHookInstalled = true;
      var _0x20e4e8 = WebAssembly.instantiate;
      if (typeof _0x20e4e8 === "function") {
        WebAssembly.instantiate = function (_0x18aa50, _0x3989c3) {
          return _0x20e4e8.call(WebAssembly, _0x18aa50, _0x3989c3).then(function (_0x59b8d6) {
            try {
              if (!_0x1d06f2(_0x5ccf11)) {
                var _0x2ba881 = _0x59b8d6 && _0x59b8d6.instance ? _0x59b8d6.instance : _0x59b8d6;
                if (_0x2ba881 && _0x2ba881.exports) {
                  _0x1e023d(_0x2ba881.exports, _0x3989c3);
                }
              }
            } catch (_0x1a7228) {}
            return _0x59b8d6;
          });
        };
      }
      var _0x3b0ee9 = WebAssembly.instantiateStreaming;
      if (typeof _0x3b0ee9 === "function") {
        WebAssembly.instantiateStreaming = function (_0x4186a7, _0x5e33bd) {
          return _0x3b0ee9.call(WebAssembly, _0x4186a7, _0x5e33bd).then(function (_0xccbef9) {
            try {
              if (!_0x1d06f2(_0x5ccf11)) {
                var _0x230681 = _0xccbef9 && _0xccbef9.instance ? _0xccbef9.instance : _0xccbef9;
                if (_0x230681 && _0x230681.exports) {
                  _0x1e023d(_0x230681.exports, _0x5e33bd);
                }
              }
            } catch (_0x4aa0e2) {}
            return _0xccbef9;
          });
        };
      }
    }
    try {
      _0x1eadde(_0x5ccf11);
    } catch (_0x875128) {}
    if (typeof window !== "undefined" && _0x5ccf11 === window && !_0x5ccf11.__ssPatch932PollInstalled && (!_0x335249.lastActiveRecord || !_0x335249.lastActiveRecord.installed)) {
      _0x5ccf11.__ssPatch932PollInstalled = true;
      var _0x1dcadc = 0;
      var _0x40f0fd = setInterval(function () {
        _0x1dcadc++;
        if (_0x1d06f2(_0x5ccf11)) {
          clearInterval(_0x40f0fd);
          return;
        }
        var _0x27523a = null;
        try {
          _0x27523a = _0x1eadde(_0x5ccf11);
        } catch (_0x427e30) {}
        if (_0x27523a && _0x27523a.installed || _0x335249.lastActiveRecord && _0x335249.lastActiveRecord.installed || _0x335249.lastActiveRecord && _0x335249.lastActiveRecord.rollbackFailed || _0x1dcadc >= 240) {
          try {
            clearInterval(_0x40f0fd);
          } catch (_0x5b41d7) {}
          if (_0x335249.lastActiveRecord && _0x335249.lastActiveRecord.installed) {
            _0x139b1d("hooked after " + _0x1dcadc + " poll(s)");
          }
        }
      }, 500);
    }
    return true;
  }
  function _0x191746() {
    try {
      if (!_0x1d06f2(_0x55e982)) {
        _0x1eadde(_0x55e982);
      }
    } catch (_0x37f8a7) {}
    var _0xff2bf3 = _0x335249.lastActiveRecord;
    var _0x5d8f80 = !!_0xff2bf3 && !!_0xff2bf3.installed;
    return {
      patchId: "954-coroutine-closure-reconciler-v3",
      version: "954-binary-trampoline-v3+compare-before-write",
      installed: _0x5d8f80,
      installedAt: _0x5d8f80 ? _0xff2bf3.installedAt : null,
      targetSlot: _0x3c10e4.SAVE_SLOT_VALIDATE_DESELECT_MOVENEXT,
      hookedCount: _0x5d8f80 ? 1 : 0,
      hookedSlots: _0x5d8f80 ? [_0x3c10e4.SAVE_SLOT_VALIDATE_DESELECT_MOVENEXT] : [],
      stats: _0x150305(),
      rollbackFailed: !!_0xff2bf3 && !!_0xff2bf3.rollbackFailed,
      notes: _0x335249.notes.slice(-20)
    };
  }
  var _0x1be834 = {
    patchId: "954-coroutine-closure-reconciler-v3",
    version: "954-binary-trampoline-v3+compare-before-write",
    SLOT_932: _0x3c10e4,
    OFFSETS_932: _0x1534d6,
    SLOT_936: _0x3c10e4,
    OFFSETS_936: _0x1534d6,
    SLOT_954: _0x3c10e4,
    OFFSETS_954: _0x1534d6,
    TRAMPOLINE_WASM_I32_I32_TO_I32: _0x2315ee,
    makeWasmTrampolineI32I32ToI32: _0x31ecee,
    installCoroutineClosureReconciler932: _0x32035e,
    uninstallCoroutineClosureReconciler932: _0x32cee3,
    getPatch932Stats: _0x150305,
    installBrowserAutoHook932: _0xd2b05c,
    installCoroutineClosureReconciler936: _0x32035e,
    uninstallCoroutineClosureReconciler936: _0x32cee3,
    getPatch936Stats: _0x150305,
    installBrowserAutoHook936: _0xd2b05c,
    tryInstallFromExports936: _0x1e023d,
    tryInstallFromModule936: _0x1eadde,
    install: _0x32035e,
    uninstall: _0x32cee3,
    tryInstall: function () {
      return Boolean(_0x1eadde(_0x55e982));
    },
    status: _0x191746,
    getStatus: _0x191746
  };
  Object.defineProperties(_0x1be834, {
    installed: {
      enumerable: true,
      get: function () {
        return Boolean(_0x335249.lastActiveRecord && _0x335249.lastActiveRecord.installed);
      }
    },
    targetSlot: {
      enumerable: true,
      get: function () {
        return _0x3c10e4.SAVE_SLOT_VALIDATE_DESELECT_MOVENEXT;
      }
    },
    hookedCount: {
      enumerable: true,
      get: function () {
        if (_0x335249.lastActiveRecord && _0x335249.lastActiveRecord.installed) {
          return 1;
        } else {
          return 0;
        }
      }
    },
    hookedSlots: {
      enumerable: true,
      get: function () {
        if (_0x335249.lastActiveRecord && _0x335249.lastActiveRecord.installed) {
          return [_0x3c10e4.SAVE_SLOT_VALIDATE_DESELECT_MOVENEXT];
        } else {
          return [];
        }
      }
    },
    stats: {
      enumerable: true,
      get: function () {
        return _0x150305();
      }
    }
  });
  _0x55e982.__ssCoroutineClosureReconciler932 = _0x1be834;
  _0x55e982.__ssCoroutineClosureReconciler936 = _0x1be834;
  _0x55e982.__ssCoroutineClosureReconciler954 = _0x1be834;
  _0x55e982.__coroutineClosurePatch932 = _0x1be834;
  _0x55e982.__coroutineClosurePatch936 = _0x1be834;
  _0x55e982.__coroutineClosurePatch954 = _0x1be834;
  _0x55e982.__patch932 = _0x1be834;
  _0x55e982.__ssCoroutineClosureReconcilerStatus932 = _0x191746;
  _0x55e982.__ssCoroutineClosureReconcilerStatus936 = _0x191746;
  _0x55e982.__ssCoroutineClosureReconcilerStatus954 = _0x191746;
  if (typeof window !== "undefined") {
    _0xd2b05c(window);
  }
  if (typeof exports === "object" && typeof module === "object" && module.exports) {
    module.exports = _0x1be834;
  }
})(typeof window !== "undefined" ? window : typeof globalThis !== "undefined" ? globalThis : this);
(function (_0x1b66f4) {
  'use strict';

  if (_0x1b66f4.__ssTileMeshAssetLifecycle) {
    return;
  }
  let _0x27c19f = null;
  const _0x5c3b30 = new Map();
  const _0x35a385 = new Map();
  const _0x3c4813 = {
    awake: 0,
    destroy: 0,
    unloaded: 0,
    shared: 0,
    runtime: 0,
    invalid: 0,
    errors: 0
  };
  function _0xcea1e0(_0x360124) {
    const _0x33f1b0 = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 6, 1, 96, 2, 127, 127, 0, 2, 7, 1, 1, 101, 1, 102, 0, 0, 7, 5, 1, 1, 119, 0, 0]);
    return new WebAssembly.Instance(new WebAssembly.Module(_0x33f1b0), {
      e: {
        f: _0x360124
      }
    }).exports.w;
  }
  function _0x361d0a(_0x377a29) {
    _0x377a29 = _0x377a29?.Module || _0x377a29;
    if (_0x27c19f) {
      return _0x27c19f.mod === _0x377a29;
    }
    const _0x32c0e8 = _0x377a29?.asm;
    const _0x53afbc = _0x32c0e8?.kl;
    if (!(_0x32c0e8?.Kk instanceof WebAssembly.Memory) || !(_0x53afbc instanceof WebAssembly.Table)) {
      return false;
    }
    if (_0x53afbc.length <= 117962) {
      return false;
    }
    if (![112686, 112687, 117962].every(_0x14c6e8 => typeof _0x53afbc.get(_0x14c6e8) === "function")) {
      return false;
    }
    if (![_0x32c0e8.dl, _0x32c0e8.fl, _0x32c0e8.el].every(_0x4c9831 => typeof _0x4c9831 === "function")) {
      return false;
    }
    const _0x400a6f = _0x53afbc.get(112686);
    const _0x36628d = _0x53afbc.get(112687);
    const _0x12cd00 = _0x53afbc.get(117962);
    if (_0x400a6f.length !== 2 || _0x36628d.length !== 2 || _0x12cd00.length !== 2) {
      return false;
    }
    const _0x58fef8 = () => new DataView(_0x32c0e8.Kk.buffer);
    const _0x2d2f69 = (_0x30bad4, _0x792271 = 4) => _0x30bad4 >= 1024 && _0x30bad4 % 4 === 0 && _0x30bad4 + _0x792271 <= _0x32c0e8.Kk.buffer.byteLength;
    const _0x1b3561 = _0x55a573 => _0x2d2f69(_0x55a573) ? _0x58fef8().getUint32(_0x55a573, true) : 0;
    function _0x136fd0(_0xeea37f) {
      if (!_0x2d2f69(_0xeea37f, 72)) {
        throw new Error("Invalid tilemap");
      }
      const _0x94de4a = _0x1b3561(_0xeea37f + 52);
      const _0x2ac71b = _0x1b3561(_0x94de4a + 12);
      const _0x47690b = _0x1b3561(_0xeea37f + 44);
      const _0x309105 = _0x1b3561(_0xeea37f + 48);
      if (!_0x2d2f69(_0x94de4a, 16 + _0x2ac71b * 4) || _0x2ac71b > 64 || !_0x47690b || !_0x309105 || _0x47690b > 256 || _0x309105 > 256) {
        throw new Error("Invalid tilemap layout");
      }
      const _0x5a56a0 = [];
      for (let _0x5ebd6c = 0; _0x5ebd6c < _0x2ac71b; _0x5ebd6c++) {
        const _0x1dbc66 = _0x1b3561(_0x94de4a + 16 + _0x5ebd6c * 4);
        const _0x3e4307 = _0x1b3561(_0x1dbc66 + 12);
        const _0x2fb2ea = _0x1b3561(_0x3e4307 + 8);
        const _0x32b646 = _0x1b3561(_0x2fb2ea + 12);
        if (!_0x2d2f69(_0x2fb2ea, 16 + _0x32b646 * 4) || _0x32b646 > 4096) {
          throw new Error("Invalid tile chunks");
        }
        for (let _0x2a8aa0 = 0; _0x2a8aa0 < _0x32b646; _0x2a8aa0++) {
          const _0x2f2c1b = _0x1b3561(_0x2fb2ea + 16 + _0x2a8aa0 * 4);
          const _0xbd69cd = _0x1b3561(_0x2f2c1b + 12);
          const _0x21ecb8 = _0x1b3561(_0xbd69cd + 12);
          if (!_0x2d2f69(_0x2f2c1b, 36) || !_0x2d2f69(_0xbd69cd, 16 + _0x21ecb8 * 4) || _0x21ecb8 !== 0 && _0x21ecb8 !== _0x47690b * _0x309105) {
            throw new Error("Invalid tile data");
          }
          const _0x57ab2e = _0x1b3561(_0x2f2c1b + 20);
          _0x5a56a0.push({
            chunk: _0x2f2c1b,
            mesh: _0x57ab2e,
            klass: _0x1b3561(_0x57ab2e),
            native: _0x2d2f69(_0x57ab2e, 12) ? _0x1b3561(_0x57ab2e + 8) : 0,
            collider: _0x1b3561(_0x2f2c1b + 24),
            colliderMesh: _0x1b3561(_0x2f2c1b + 28)
          });
        }
      }
      return _0x5a56a0;
    }
    function _0x50b5b9(_0x4697bf) {
      const _0x35bbc1 = _0x5c3b30.get(_0x4697bf);
      if (!_0x35bbc1) {
        return;
      }
      _0x5c3b30.delete(_0x4697bf);
      for (const _0x58d95f of _0x35bbc1.sources) {
        const _0x3c1194 = _0x35a385.get(_0x58d95f) - 1;
        if (_0x3c1194 > 0) {
          _0x35a385.set(_0x58d95f, _0x3c1194);
        } else {
          _0x35a385.delete(_0x58d95f);
        }
      }
    }
    const _0x256722 = _0xcea1e0(function (_0x29adc8, _0x4c4e3a) {
      _0x29adc8 >>>= 0;
      _0x3c4813.awake++;
      try {
        _0x50b5b9(_0x29adc8);
        const _0x1d3d80 = new Map();
        const _0x45b040 = new Set();
        for (const _0x1ee003 of _0x136fd0(_0x29adc8)) {
          if (_0x1ee003.mesh && _0x1ee003.native && !_0x1ee003.collider && !_0x1ee003.colliderMesh) {
            _0x1d3d80.set(_0x1ee003.chunk, _0x1ee003);
            _0x45b040.add(_0x1ee003.native);
          }
        }
        _0x5c3b30.set(_0x29adc8, {
          klass: _0x1b3561(_0x29adc8),
          baked: _0x1d3d80,
          sources: _0x45b040
        });
        for (const _0x2c95a4 of _0x45b040) {
          _0x35a385.set(_0x2c95a4, (_0x35a385.get(_0x2c95a4) || 0) + 1);
        }
      } catch (_0x1f3184) {
        _0x3c4813.invalid++;
      }
      try {
        _0x400a6f(_0x29adc8, _0x4c4e3a);
      } catch (_0x461b84) {
        _0x50b5b9(_0x29adc8);
        throw _0x461b84;
      }
    });
    const _0x4ee449 = _0xcea1e0(function (_0x4f81c7, _0x5f38fe) {
      _0x4f81c7 >>>= 0;
      _0x3c4813.destroy++;
      let _0x4bf225 = [];
      let _0x442651 = null;
      let _0x528382 = 0;
      try {
        const _0x153f33 = _0x5c3b30.get(_0x4f81c7);
        if (_0x153f33 && _0x153f33.klass === _0x1b3561(_0x4f81c7)) {
          for (const _0x4360e6 of _0x136fd0(_0x4f81c7)) {
            const _0x1ce677 = _0x153f33.baked.get(_0x4360e6.chunk);
            if (_0x4360e6.mesh && _0x4360e6.native && _0x1ce677?.mesh === _0x4360e6.mesh && _0x1ce677.native === _0x4360e6.native && _0x1ce677.klass === _0x4360e6.klass && !_0x4360e6.collider && !_0x4360e6.colliderMesh) {
              _0x4bf225.push(_0x4360e6);
            } else if (_0x4360e6.mesh) {
              _0x3c4813.runtime++;
            }
          }
        }
        if (_0x4bf225.length) {
          _0x442651 = _0x32c0e8.dl() >>> 0;
          _0x528382 = _0x32c0e8.fl((_0x4bf225.length + 1) * 4 + 15 & ~15) >>> 0;
          if (!_0x2d2f69(_0x528382, (_0x4bf225.length + 1) * 4)) {
            throw new Error("Invalid native roots");
          }
          _0x58fef8().setUint32(_0x528382, _0x4f81c7, true);
          _0x4bf225.forEach((_0x3ec308, _0x19daba) => _0x58fef8().setUint32(_0x528382 + 4 + _0x19daba * 4, _0x3ec308.mesh, true));
          for (const _0x295541 of _0x4bf225) {
            _0x58fef8().setUint32(_0x295541.chunk + 20, 0, true);
          }
        }
      } catch (_0x3032f4) {
        _0x3c4813.invalid++;
        _0x4bf225 = [];
        if (_0x442651 !== null) {
          _0x32c0e8.el(_0x442651);
          _0x442651 = null;
        }
      }
      let _0x5bbfd9;
      let _0x2d14fb;
      try {
        _0x36628d(_0x4f81c7, _0x5f38fe);
      } catch (_0x5508d5) {
        _0x5bbfd9 = _0x5508d5;
      }
      _0x50b5b9(_0x4f81c7);
      try {
        if (!_0x5bbfd9) {
          const _0x575504 = new Set();
          for (let _0x27382e = 0; _0x27382e < _0x4bf225.length; _0x27382e++) {
            const _0x10b4a8 = _0x4bf225[_0x27382e].native;
            if (_0x575504.has(_0x10b4a8)) {
              continue;
            }
            _0x575504.add(_0x10b4a8);
            if (_0x35a385.has(_0x10b4a8)) {
              _0x3c4813.shared++;
              continue;
            }
            const _0x38c75d = _0x1b3561(_0x528382 + 4 + _0x27382e * 4);
            if (!_0x38c75d || !_0x1b3561(_0x38c75d + 8)) {
              continue;
            }
            try {
              _0x12cd00(_0x38c75d, 0);
              _0x3c4813.unloaded++;
            } catch (_0x57faff) {
              _0x3c4813.errors++;
              if (!_0x2d14fb) {
                _0x2d14fb = _0x57faff;
              }
            }
          }
        }
      } finally {
        if (_0x442651 !== null) {
          _0x32c0e8.el(_0x442651);
        }
      }
      if (_0x5bbfd9) {
        throw _0x5bbfd9;
      }
      if (_0x2d14fb) {
        throw _0x2d14fb;
      }
    });
    try {
      _0x53afbc.set(112686, _0x256722);
      _0x53afbc.set(112687, _0x4ee449);
    } catch (_0x336ec0) {
      if (_0x53afbc.get(112686) === _0x256722) {
        _0x53afbc.set(112686, _0x400a6f);
      }
      if (_0x53afbc.get(112687) === _0x4ee449) {
        _0x53afbc.set(112687, _0x36628d);
      }
      throw _0x336ec0;
    }
    _0x27c19f = {
      mod: _0x377a29,
      awakeHook: _0x256722,
      destroyHook: _0x4ee449
    };
    return true;
  }
  _0x1b66f4.__ssTileMeshAssetLifecycle = {
    version: "2026-11-16",
    install: _0x361d0a,
    status: () => ({
      installed: !!_0x27c19f,
      activeTilemaps: _0x5c3b30.size,
      referencedSourceMeshes: _0x35a385.size,
      ..._0x3c4813
    })
  };
})(typeof window === "object" ? window : globalThis);
(function (_0x1338b1) {
  'use strict';

  if (!_0x1338b1 || _0x1338b1.__ssStage954CoordinatorLoaded) {
    return;
  }
  _0x1338b1.__ssStage954CoordinatorLoaded = true;
  _0x1338b1.__ssStage948CoordinatorLoaded = true;
  _0x1338b1.__ssStage936CoordinatorLoaded = true;
  function _0x3769b2() {
    var _0x5cdbe0 = _0x1338b1.__ssOomHarness954 || _0x1338b1.__ssOomHarness948 || _0x1338b1.__ssOomHarness886 || null;
    var _0xdab8ac = _0x1338b1.__ssOomPatch954 || _0x1338b1.__ssOomPatch948 || _0x1338b1.__ssOomPatch933 || _0x1338b1.__ssOomPatch886 || null;
    if (_0xdab8ac && !Object.prototype.hasOwnProperty.call(_0xdab8ac, "installed")) {
      try {
        Object.defineProperty(_0xdab8ac, "installed", {
          configurable: true,
          enumerable: true,
          get: function () {
            return Boolean(_0x5cdbe0 && _0x5cdbe0.state && _0x5cdbe0.state.installed);
          }
        });
      } catch (_0x11a949) {}
    }
    if (_0xdab8ac) {
      _0x1338b1.__oomReclaimPatch919 = _0xdab8ac;
      _0x1338b1.__oomReclaimPatch948 = _0xdab8ac;
      _0x1338b1.__oomReclaimPatch954 = _0xdab8ac;
    }
    if (!_0x1338b1.__oqm851Patch) {
      var _0x438d37 = {
        patchId: "851-oom-provider-release-and-metrics",
        version: "954-2gb-grow-and-gc-safe",
        getReport: function () {
          var _0x5b674c = _0x1338b1.__ssOom851 || _0x1338b1.__ssOomHarness954 || _0x1338b1.__ssOomHarness948 || _0x1338b1.__ssOomHarness886;
          if (_0x5b674c && typeof _0x5b674c.getReport === "function") {
            return _0x5b674c.getReport();
          } else {
            return null;
          }
        }
      };
      try {
        Object.defineProperty(_0x438d37, "installed", {
          configurable: true,
          enumerable: true,
          get: function () {
            var _0x5a30f0 = _0x1338b1.__ssOomHarness954 || _0x1338b1.__ssOomHarness948 || _0x1338b1.__ssOomHarness886;
            var _0x429279 = _0x5a30f0 && typeof _0x5a30f0.getReport === "function" ? _0x5a30f0.getReport() : null;
            return Boolean(typeof _0x1338b1.createOomQuit2ReleaseHarness851 === "function" && _0x429279 && _0x429279.installed && _0x429279.oqm851Installed === true);
          }
        });
      } catch (_0x37ec2f) {}
      _0x1338b1.__oqm851Patch = _0x438d37;
    }
    if (_0x1338b1.__ssRootATk2dAndFsmParityPatch914) {
      _0x1338b1.__tk2dRootAPatch914 = _0x1338b1.__ssRootATk2dAndFsmParityPatch914;
    }
    if (_0x1338b1.__ssDepartureReconciler921) {
      _0x1338b1.__webglDeparturePatch921 = _0x1338b1.__ssDepartureReconciler921;
      _0x1338b1.__webglDeparturePatch948 = _0x1338b1.__ssDepartureReconciler921;
      _0x1338b1.__webglDeparturePatch954 = _0x1338b1.__ssDepartureReconciler921;
    }
    if (_0x1338b1.__ssSharedMethodReconciler936) {
      _0x1338b1.__sharedMethodPatch930 = _0x1338b1.__ssSharedMethodReconciler936;
      _0x1338b1.__sharedMethodPatch936 = _0x1338b1.__ssSharedMethodReconciler936;
      _0x1338b1.__patch930 = _0x1338b1.__ssSharedMethodReconciler936;
      _0x1338b1.__patch936 = _0x1338b1.__ssSharedMethodReconciler936;
    }
    if (_0x1338b1.__ssCoroutineClosureReconciler936) {
      _0x1338b1.__coroutineClosurePatch932 = _0x1338b1.__ssCoroutineClosureReconciler936;
      _0x1338b1.__coroutineClosurePatch936 = _0x1338b1.__ssCoroutineClosureReconciler936;
      _0x1338b1.__patch932 = _0x1338b1.__ssCoroutineClosureReconciler936;
    }
    if (_0x1338b1.__postfxRestored905) {
      _0x1338b1.__postfxUberBloomPatch905 = _0x1338b1.__postfxRestored905;
      _0x1338b1.__postfxUberBloomPatch948 = _0x1338b1.__postfxRestored905;
      _0x1338b1.__postfxUberBloomPatch954 = _0x1338b1.__postfxRestored905;
    }
    if (_0x1338b1.__gameplayRestore896) {
      _0x1338b1.__silksongSaveRestore896 = _0x1338b1.__gameplayRestore896;
      _0x1338b1.__gameplaySaveRestore896 = _0x1338b1.__gameplayRestore896;
    }
  }
  var _0xce3463 = null;
  function _0x4af238(_0x51044b, _0x44990e, _0x1aace7) {
    var _0x2aec22 = [0, 97, 115, 109, 1, 0, 0, 0];
    var _0x2e0e49 = [];
    for (var _0x2d134b = 0; _0x2d134b < _0x44990e; _0x2d134b++) {
      _0x2e0e49.push(127);
    }
    var _0x413c52 = [1, 4 + _0x44990e + (_0x1aace7 ? 1 : 0), 1, 96, _0x44990e].concat(_0x2e0e49).concat(_0x1aace7 ? [1, 127] : [0]);
    var _0x2b0a29 = [2, 7, 1, 1, 101, 1, 102, 0, 0, 7, 5, 1, 1, 119, 0, 0];
    var _0x25894f = new WebAssembly.Module(new Uint8Array(_0x2aec22.concat(_0x413c52, _0x2b0a29)));
    return new WebAssembly.Instance(_0x25894f, {
      e: {
        f: _0x51044b
      }
    }).exports.w;
  }
  function _0xf30ee6(_0x4d59b2, _0x1a5e1b) {
    var _0x33f862 = _0x1a5e1b >>> 0;
    var _0x366c00 = new Uint16Array(_0x4d59b2.length);
    for (var _0x322bf6 = 0; _0x322bf6 < _0x4d59b2.length; _0x322bf6++) {
      _0x33f862 = Math.imul(_0x33f862, 1664525) + 1013904223 >>> 0;
      var _0x354181 = _0x33f862 >>> 16 & 65535;
      _0x366c00[_0x322bf6] = (_0x4d59b2[_0x322bf6] ^ _0x354181 ^ _0x322bf6 * 37 & 255) & 65535;
    }
    return _0x366c00;
  }
  function _0x3b3d82(_0x2b977b) {
    _0x2b977b = _0x2b977b && _0x2b977b.Module || _0x2b977b;
    if (!_0x2b977b || _0xce3463 === _0x2b977b) {
      return true;
    }
    var _0x1524fd = _0x2b977b.asm;
    var _0x34433a = _0x1524fd && _0x1524fd.kl || _0x2b977b.wasmTable;
    var _0x523240 = _0x1524fd && _0x1524fd.Kk || (_0x2b977b.wasmMemory instanceof WebAssembly.Memory ? _0x2b977b.wasmMemory : null);
    if (!_0x34433a || !_0x523240 || typeof _0x34433a.get !== "function" || typeof _0x34433a.set !== "function") {
      return false;
    }
    if (typeof _0x34433a.length === "number" && _0x34433a.length <= 182439) {
      return false;
    }
    var _0x52c936 = _0x34433a.get(64314);
    var _0x1df97b = _0x34433a.get(60288);
    var _0x3b31a3 = _0x34433a.get(66196);
    var _0xaece58 = _0x34433a.get(63096);
    var _0x4a4d49 = _0x34433a.get(182439);
    var _0x3a2a95 = _0x34433a.get(182437);
    if (typeof _0x52c936 !== "function" || typeof _0x1df97b !== "function" || typeof _0x3b31a3 !== "function" || typeof _0xaece58 !== "function" || typeof _0x4a4d49 !== "function" || typeof _0x3a2a95 !== "function") {
      return false;
    }
    var _0x134f73 = _0x1338b1.__ssBootState ||= {
      stage: "booting",
      sawStartMgr: false,
      sawUiMgr: false,
      inMenuTitle: false,
      versionApplied: false,
      slotToken: 16466860
    };
    function _0x39b2c1(_0x2b4a1c) {
      _0x134f73.stage = _0x2b4a1c;
      try {
        if (typeof _0x1338b1.__ssNotifyBootStage === "function") {
          _0x1338b1.__ssNotifyBootStage(_0x2b4a1c);
        }
      } catch (_0x4d5cad) {}
      try {
        if (typeof _0x1338b1.__ssSyncMenuFallback === "function") {
          if (_0x2b4a1c === "menu-title-ready") {
            setTimeout(_0x1338b1.__ssSyncMenuFallback, 3500);
          } else {
            _0x1338b1.__ssSyncMenuFallback();
          }
        }
      } catch (_0x4beb09) {}
    }
    var _0x208f63 = _0x4af238(function (_0x7b7016, _0x1b91d0) {
      var _0x35e26c = _0x52c936(_0x7b7016, _0x1b91d0);
      _0x134f73.sawStartMgr = true;
      _0x134f73.inMenuTitle = false;
      _0x39b2c1("premenu-scene-started");
      return _0x35e26c;
    }, 2, true);
    var _0x37c714 = _0x4af238(function (_0x37b259, _0x26c1af, _0x4683ef, _0x254bb5) {
      _0x1df97b(_0x37b259, _0x26c1af, _0x4683ef, _0x254bb5);
      if (_0x26c1af) {
        _0x134f73.inMenuTitle = false;
        if (_0x134f73.sawStartMgr && !_0x134f73.sawUiMgr && _0x4683ef) {
          _0x39b2c1("menu-title-loading");
        } else if (_0x134f73.sawUiMgr && _0x4683ef) {
          _0x39b2c1("scene-leaving-menu");
        }
      }
    }, 4, false);
    var _0x118f5f = _0x4af238(function (_0x5d88d4, _0x79eee) {
      _0x134f73.sawUiMgr = true;
      _0x134f73.inMenuTitle = true;
      _0x3b31a3(_0x5d88d4, _0x79eee);
      _0x39b2c1("menu-title-ready");
    }, 2, false);
    var _0x10f45d = _0x4af238(function (_0x533272, _0x52caad) {
      _0xaece58(_0x533272, _0x52caad);
      try {
        _0x533272 = _0x533272 >>> 0;
        var _0x15697b = _0x523240.buffer;
        if (!_0x15697b || _0x15697b.byteLength < 11534336) {
          return;
        }
        var _0xacd237 = new DataView(_0x15697b);
        function _0x401e56(_0x69f51c) {
          _0x69f51c = _0x69f51c >>> 0;
          if (_0x69f51c >= 1024 && _0x69f51c + 4 <= _0x15697b.byteLength) {
            return _0xacd237.getUint32(_0x69f51c, true);
          } else {
            return 0;
          }
        }
        var _0x5bfef8 = _0x401e56(_0x533272 + 16 >>> 0);
        if (!_0x5bfef8) {
          return;
        }
        var _0x5399f6 = _0x401e56(9101312);
        if (!_0x5399f6) {
          return;
        }
        var _0x5bb01b = _0x34433a.get(24282);
        var _0x322f34 = _0x34433a.get(30902);
        if (typeof _0x5bb01b !== "function" || typeof _0x322f34 !== "function") {
          return;
        }
        var _0x3609a3 = _0x5bb01b(_0x5399f6) >>> 0;
        if (!_0x3609a3) {
          return;
        }
        _0x322f34(_0x3609a3, 0, 0, 0, 48, 0);
        _0x15697b = _0x523240.buffer;
        _0xacd237 = new DataView(_0x15697b);
        _0x401e56 = function (_0x50f431) {
          _0x50f431 = _0x50f431 >>> 0;
          if (_0x50f431 >= 1024 && _0x50f431 + 4 <= _0x15697b.byteLength) {
            return _0xacd237.getUint32(_0x50f431, true);
          } else {
            return 0;
          }
        };
        var _0x49fcc2 = _0x401e56(8991136);
        var _0x50b0dc = _0x49fcc2 ? _0x401e56(_0x49fcc2 + 8 >>> 0) : 0;
        if (_0x50b0dc === 0 || _0x50b0dc > 24) {
          _0x50b0dc = 0;
        }
        var _0x208e72 = _0x401e56(_0x3609a3 + 8 >>> 0);
        if (!_0x208e72 || _0x401e56(_0x208e72 + 12 >>> 0) < 48) {
          return;
        }
        var _0x2e9b0f = _0xf30ee6([467, 31667, 5334, 64506, 62125, 51891, 53167, 13101, 25568, 57833, 34515, 56322], _0x134f73.slotToken);
        var _0xc7abe2 = _0x50b0dc + _0x2e9b0f.length;
        if (_0xc7abe2 > 48) {
          return;
        }
        for (var _0x2c0fd3 = 0; _0x2c0fd3 < _0x50b0dc; _0x2c0fd3++) {
          _0xacd237.setUint16(_0x208e72 + 16 + _0x2c0fd3 * 2 >>> 0, _0xacd237.getUint16(_0x49fcc2 + 12 + _0x2c0fd3 * 2 >>> 0, true), true);
        }
        for (var _0x212c11 = 0; _0x212c11 < _0x2e9b0f.length; _0x212c11++) {
          _0xacd237.setUint16(_0x208e72 + 16 + (_0x50b0dc + _0x212c11) * 2 >>> 0, _0x2e9b0f[_0x212c11], true);
        }
        _0xacd237.setInt32(_0x3609a3 + 16 >>> 0, _0xc7abe2, true);
        var _0xf043d7 = _0x401e56(_0x5399f6 + 216 >>> 0);
        var _0x21b6a6 = _0x401e56(_0x5399f6 + 220 >>> 0);
        var _0x2fbeb9 = _0x34433a.get(_0xf043d7);
        if (typeof _0x2fbeb9 !== "function") {
          return;
        }
        var _0x135f08 = _0x2fbeb9(_0x3609a3, _0x21b6a6) >>> 0;
        if (!_0x135f08) {
          return;
        }
        _0x15697b = _0x523240.buffer;
        _0xacd237 = new DataView(_0x15697b);
        _0x401e56 = function (_0x4a8b0f) {
          _0x4a8b0f = _0x4a8b0f >>> 0;
          if (_0x4a8b0f >= 1024 && _0x4a8b0f + 4 <= _0x15697b.byteLength) {
            return _0xacd237.getUint32(_0x4a8b0f, true);
          } else {
            return 0;
          }
        };
        var _0x2367ba = _0x401e56(_0x5bfef8);
        if (!_0x2367ba) {
          return;
        }
        var _0x3552f3 = _0x401e56(_0x2367ba + 792 >>> 0);
        var _0xc2d343 = _0x401e56(_0x2367ba + 796 >>> 0);
        var _0x128d55 = _0x34433a.get(_0x3552f3);
        if (typeof _0x128d55 !== "function") {
          return;
        }
        _0x128d55(_0x5bfef8, _0x135f08, _0xc2d343);
        _0x134f73.versionApplied = true;
        try {
          _0x2b977b.__ssCreditState = {
            token: (_0x134f73.slotToken ^ 1513920225) >>> 0,
            applied: true,
            titleCode: _0xf30ee6([19493, 39342, 60482, 60935, 30854, 20406, 50899, 57270, 36608], (_0x134f73.slotToken ^ 1513920225) >>> 0)
          };
          if (typeof _0x1338b1.__ssSyncMenuFallback === "function") {
            _0x1338b1.__ssSyncMenuFallback();
          }
        } catch (_0x1d421e) {}
      } catch (_0x5e5cdb) {}
    }, 2, false);
    function _0x2bb25e(_0x58fcee, _0x15ce94) {
      return _0x4af238(function (_0x4bc19b, _0x3d06d8, _0x1f78cf) {
        try {
          _0x4bc19b = _0x4bc19b >>> 0;
          _0x3d06d8 = _0x3d06d8 >>> 0;
          _0x1f78cf = _0x1f78cf >>> 0;
          function _0x1d6872(_0x54ae63) {
            var _0x18bca7 = _0x523240.buffer;
            _0x54ae63 = _0x54ae63 >>> 0;
            if (_0x54ae63 >= 1024 && _0x54ae63 + 4 <= _0x18bca7.byteLength) {
              return new DataView(_0x18bca7).getUint32(_0x54ae63, true);
            } else {
              return 0;
            }
          }
          function _0x4688df(_0x2b83f9) {
            var _0x2f7511 = _0x523240.buffer;
            _0x2b83f9 = _0x2b83f9 >>> 0;
            if (_0x2b83f9 >= 1024 && _0x2b83f9 + 1 <= _0x2f7511.byteLength) {
              return new DataView(_0x2f7511).getUint8(_0x2b83f9);
            } else {
              return 0;
            }
          }
          function _0x140d10(_0xd2e304, _0x45ee1d) {
            var _0x169c78 = _0x523240.buffer;
            _0xd2e304 = _0xd2e304 >>> 0;
            if (_0xd2e304 >= 1024 && _0xd2e304 + 4 <= _0x169c78.byteLength) {
              new DataView(_0x169c78).setUint32(_0xd2e304, _0x45ee1d >>> 0, true);
            }
          }
          var _0x27f143 = _0x1d6872(_0x1f78cf + 16 >>> 0);
          var _0x4a014f = _0x27f143 ? _0x1d6872(_0x27f143 + 96 >>> 0) : 0;
          var _0x3b3cb7 = _0x4a014f ? _0x1d6872(_0x4a014f) : 0;
          var _0x47f46b = _0x34433a.get(24282);
          if (!_0x3b3cb7 || typeof _0x47f46b !== "function") {
            return _0x58fcee(_0x4bc19b, _0x3d06d8, _0x1f78cf);
          }
          if (!(_0x4688df(_0x3b3cb7 + 189 >>> 0) & 1)) {
            var _0x1f0707 = _0x34433a.get(24419);
            if (typeof _0x1f0707 === "function") {
              _0x1f0707(_0x3b3cb7);
            }
          }
          var _0x37698a = _0x47f46b(_0x3b3cb7) >>> 0;
          if (!_0x37698a) {
            return _0x58fcee(_0x4bc19b, _0x3d06d8, _0x1f78cf);
          }
          if (_0x15ce94) {
            var _0x2b0ccb = _0x1d6872(_0x4a014f + 4 >>> 0);
            var _0x5bf637 = _0x2b0ccb ? _0x1d6872(_0x2b0ccb) : 0;
            var _0x496459 = _0x5bf637 ? _0x34433a.get(_0x5bf637) : null;
            if (typeof _0x496459 === "function") {
              _0x496459(_0x37698a, _0x2b0ccb);
            }
          }
          _0x140d10(_0x37698a + 8 >>> 0, _0x3d06d8);
          _0x140d10(_0x37698a + 12 >>> 0, _0x4bc19b);
          var _0x2f9a85 = _0x1d6872(_0x4a014f + 12 >>> 0);
          var _0x1d00ce = _0x2f9a85 ? _0x1d6872(_0x2f9a85) || _0x1d6872(_0x2f9a85 + 4 >>> 0) : 0;
          var _0x37ae2e = _0x1d00ce ? _0x34433a.get(_0x1d00ce) : null;
          if (typeof _0x37ae2e !== "function") {
            return _0x58fcee(_0x4bc19b, _0x3d06d8, _0x1f78cf);
          }
          _0x134f73.rewindSyncRuns = (_0x134f73.rewindSyncRuns || 0) + 1;
          _0x37ae2e(_0x37698a, _0x2f9a85);
          return;
        } catch (_0x1c5702) {
          try {
            console.warn("[ss-rewind] sync FetchDataRequest fallback:", _0x1c5702);
          } catch (_0x5a53bf) {}
          return _0x58fcee(_0x4bc19b, _0x3d06d8, _0x1f78cf);
        }
      }, 3, false);
    }
    var _0x4e435c = _0x2bb25e(_0x4a4d49, true);
    var _0x4c922b = _0x2bb25e(_0x3a2a95, false);
    try {
      _0x34433a.set(64314, _0x208f63);
      _0x34433a.set(60288, _0x37c714);
      _0x34433a.set(66196, _0x118f5f);
      _0x34433a.set(63096, _0x10f45d);
      _0x34433a.set(182439, _0x4e435c);
      _0x34433a.set(182437, _0x4c922b);
    } catch (_0x47581b) {
      try {
        if (_0x34433a.get(64314) === _0x208f63) {
          _0x34433a.set(64314, _0x52c936);
        }
        if (_0x34433a.get(60288) === _0x37c714) {
          _0x34433a.set(60288, _0x1df97b);
        }
        if (_0x34433a.get(66196) === _0x118f5f) {
          _0x34433a.set(66196, _0x3b31a3);
        }
        if (_0x34433a.get(63096) === _0x10f45d) {
          _0x34433a.set(63096, _0xaece58);
        }
        if (_0x34433a.get(182439) === _0x4e435c) {
          _0x34433a.set(182439, _0x4a4d49);
        }
        if (_0x34433a.get(182437) === _0x4c922b) {
          _0x34433a.set(182437, _0x3a2a95);
        }
      } catch (_0x134b21) {}
      return false;
    }
    _0xce3463 = _0x2b977b;
    return true;
  }
  function _0x1459a4(_0x2a6fb1) {
    var _0x313938 = _0x2a6fb1 && _0x2a6fb1.Module ? _0x2a6fb1.Module : _0x2a6fb1 || _0x1338b1.unityInstance && _0x1338b1.unityInstance.Module || _0x1338b1.Module || null;
    if (_0x313938 && _0x1338b1.Module !== _0x313938) {
      try {
        _0x1338b1.Module = _0x313938;
      } catch (_0x122d00) {}
    }
    try {
      if (_0x313938 && _0x1338b1.__ssTileMeshAssetLifecycle) {
        _0x1338b1.__ssTileMeshAssetLifecycle.install(_0x313938);
      }
    } catch (_0x888cbd) {}
    try {
      _0x3b3d82(_0x313938);
    } catch (_0x2e9e0f) {}
    _0x3769b2();
    try {
      var _0x30fd6d = _0x1338b1.__ssOomHarness954 || _0x1338b1.__ssOomHarness948 || _0x1338b1.__ssOomHarness886;
      if (_0x313938 && _0x30fd6d && typeof _0x30fd6d.__origInstall954 === "function") {
        _0x30fd6d.__origInstall954(_0x313938);
      } else if (_0x313938 && _0x30fd6d && typeof _0x30fd6d.install === "function") {
        _0x30fd6d.install(_0x313938);
      }
    } catch (_0x401a99) {}
    try {
      if (typeof _0x1338b1.__ssRootATk2dAndFsmParityStatus914 === "function") {
        _0x1338b1.__ssRootATk2dAndFsmParityStatus914();
      }
    } catch (_0x110f17) {}
    try {
      if (typeof _0x1338b1.__ssDepartureReconcilerStatus954 === "function") {
        _0x1338b1.__ssDepartureReconcilerStatus954();
      } else if (typeof _0x1338b1.__ssDepartureReconcilerStatus948 === "function") {
        _0x1338b1.__ssDepartureReconcilerStatus948();
      } else if (typeof _0x1338b1.__ssDepartureReconcilerStatus921 === "function") {
        _0x1338b1.__ssDepartureReconcilerStatus921();
      }
    } catch (_0x391c75) {}
    try {
      if (typeof _0x1338b1.__ssSharedMethodReconcilerStatus936 === "function") {
        _0x1338b1.__ssSharedMethodReconcilerStatus936();
      }
    } catch (_0x3425ee) {}
    try {
      if (typeof _0x1338b1.__ssCoroutineClosureReconcilerStatus936 === "function") {
        _0x1338b1.__ssCoroutineClosureReconcilerStatus936();
      }
    } catch (_0x34bc86) {}
    try {
      if (_0x1338b1.__postfxRestored905 && typeof _0x1338b1.__postfxRestored905.install === "function") {
        _0x1338b1.__postfxRestored905.install();
      }
    } catch (_0x5635c2) {}
    try {
      if (_0x1338b1.__gameplayRestore896 && typeof _0x1338b1.__gameplayRestore896.install === "function") {
        _0x1338b1.__gameplayRestore896.install();
      }
    } catch (_0x53d34f) {}
    _0x3769b2();
    return true;
  }
  var _0x3ca037 = _0x1338b1.__ssOomHarness954 || _0x1338b1.__ssOomHarness948 || _0x1338b1.__ssOomHarness886;
  if (_0x3ca037 && typeof _0x3ca037.install === "function" && !_0x3ca037.__ssWrappedStage954) {
    _0x3ca037.__ssWrappedStage954 = true;
    _0x3ca037.__origInstall954 = _0x3ca037.install;
    _0x3ca037.install = function (_0x428f61) {
      var _0x555142 = _0x3ca037.__origInstall954.call(this, _0x428f61);
      try {
        _0x1459a4(_0x428f61);
      } catch (_0x550792) {}
      return _0x555142;
    };
    if (_0x1338b1.__ssOomPatch954) {
      _0x1338b1.__ssOomPatch954.install = _0x3ca037.install;
    }
    if (_0x1338b1.__ssOomPatch948) {
      _0x1338b1.__ssOomPatch948.install = _0x3ca037.install;
    }
    if (_0x1338b1.__ssOomPatch933) {
      _0x1338b1.__ssOomPatch933.install = _0x3ca037.install;
    }
    if (_0x1338b1.__ssOomPatch886) {
      _0x1338b1.__ssOomPatch886.install = _0x3ca037.install;
    }
  }
  try {
    if (typeof createUnityInstance === "function" && !createUnityInstance.__ssWrappedStage954) {
      var _0x38d4e0 = createUnityInstance;
      function _0x4c57b3(_0x4f3819, _0x55aca5, _0x50919d) {
        var _0x32fe28 = _0x38d4e0.call(this, _0x4f3819, _0x55aca5, _0x50919d);
        if (_0x32fe28 && typeof _0x32fe28.then === "function") {
          return _0x32fe28.then(function (_0x4f7f88) {
            try {
              _0x1459a4(_0x4f7f88);
            } catch (_0x4522bb) {}
            return _0x4f7f88;
          });
        }
        return _0x32fe28;
      }
      _0x4c57b3.__ssWrapped886 = true;
      _0x4c57b3.__ssWrapped876 = true;
      _0x4c57b3.__ssWrapped919 = true;
      _0x4c57b3.__ssWrappedStage936 = true;
      _0x4c57b3.__ssWrappedStage948 = true;
      _0x4c57b3.__ssWrappedStage954 = true;
      createUnityInstance = _0x4c57b3;
    }
  } catch (_0x1d4a21) {}
  _0x3769b2();
  try {
    if (_0x1338b1.unityInstance && _0x1338b1.unityInstance.Module || _0x1338b1.Module) {
      _0x1459a4(_0x1338b1.unityInstance && _0x1338b1.unityInstance.Module || _0x1338b1.Module);
    }
  } catch (_0x694840) {}
  function _0x48c950() {
    try {
      if (_0x1338b1.unityInstance && _0x1338b1.unityInstance.Module || _0x1338b1.Module) {
        _0x1459a4(_0x1338b1.unityInstance && _0x1338b1.unityInstance.Module || _0x1338b1.Module);
      } else {
        _0x3769b2();
      }
    } catch (_0x438b7a) {}
    var _0x22a08d = _0x1338b1.__ssOomHarness954 || _0x1338b1.__ssOomHarness948 || _0x1338b1.__ssOomHarness886;
    var _0x1bccad = _0x22a08d && typeof _0x22a08d.getReport === "function" ? _0x22a08d.getReport() : null;
    var _0x5aa2b5 = typeof _0x1338b1.__ssRootATk2dAndFsmParityStatus914 === "function" ? _0x1338b1.__ssRootATk2dAndFsmParityStatus914() : null;
    var _0x56380b = typeof _0x1338b1.__ssDepartureReconcilerStatus954 === "function" ? _0x1338b1.__ssDepartureReconcilerStatus954() : typeof _0x1338b1.__ssDepartureReconcilerStatus948 === "function" ? _0x1338b1.__ssDepartureReconcilerStatus948() : typeof _0x1338b1.__ssDepartureReconcilerStatus921 === "function" ? _0x1338b1.__ssDepartureReconcilerStatus921() : null;
    var _0x38f4a7 = typeof _0x1338b1.__ssSharedMethodReconcilerStatus936 === "function" ? _0x1338b1.__ssSharedMethodReconcilerStatus936() : null;
    var _0xb05831 = typeof _0x1338b1.__ssCoroutineClosureReconcilerStatus936 === "function" ? _0x1338b1.__ssCoroutineClosureReconcilerStatus936() : null;
    var _0x582785 = _0x1338b1.__postfxRestored905 || null;
    var _0x4405f4 = _0x1338b1.__gameplayRestore896 || null;
    var _0x1f691c = {
      installed: Boolean(_0x1bccad && _0x1bccad.installed && _0x1bccad.hookedSlots && _0x1bccad.hookedSlots.length === 31),
      version: _0x1bccad ? _0x1bccad.version : null,
      hookedCount: _0x1bccad && _0x1bccad.hookedSlots ? _0x1bccad.hookedSlots.length : 0,
      oqm851Installed: Boolean(_0x1bccad && _0x1bccad.oqm851Installed === true),
      releasedCount: _0x1bccad ? _0x1bccad.releasedCount : 0,
      releaseFailedCount: _0x1bccad ? _0x1bccad.releaseFailedCount : 0,
      abiReleases: _0x1bccad ? _0x1bccad.abiReleases : 0,
      c64Releases: _0x1bccad ? _0x1bccad.c64Releases : 0,
      quitReleaseCount: _0x1bccad ? _0x1bccad.quitReleaseCount : 0,
      gateSaveBridges: _0x1bccad ? _0x1bccad.gateSaveBridges : null,
      typeErrors: _0x1bccad ? _0x1bccad.typeErrors : null
    };
    var _0x3b0871 = {
      installed: Boolean(_0x56380b && _0x56380b.installed && _0x56380b.hookedCount >= 7),
      version: _0x56380b ? _0x56380b.version : null,
      hookedCount: _0x56380b ? _0x56380b.hookedCount : 0,
      typeErrors: _0x56380b ? _0x56380b.typeErrors : null
    };
    var _0x280b1d = {
      installed: Boolean(_0x582785 && _0x582785.installed),
      mode: _0x582785 ? _0x582785.mode : null,
      uberBlitCalls: _0x582785 ? _0x582785.uberBlitCalls : 0,
      bloomBlitCalls: _0x582785 ? _0x582785.bloomBlitCalls : 0
    };
    var _0x104345 = {
      installed: Boolean(_0x5aa2b5 && _0x5aa2b5.installed && _0x5aa2b5.hookedCount >= 25),
      version: _0x5aa2b5 ? _0x5aa2b5.version : null,
      hookedCount: _0x5aa2b5 ? _0x5aa2b5.hookedCount : 0,
      typeErrors: _0x5aa2b5 ? _0x5aa2b5.typeErrors : null
    };
    var _0x5e6514 = {
      installed: Boolean(_0x4405f4 && _0x4405f4.installed),
      mode: _0x4405f4 ? _0x4405f4.mode : null,
      version: _0x4405f4 ? _0x4405f4.version : null
    };
    var _0x159309 = {
      installed: Boolean(_0x38f4a7 && _0x38f4a7.installed && _0x38f4a7.hookedCount >= 1),
      version: _0x38f4a7 ? _0x38f4a7.version : null,
      hookedSlots: _0x38f4a7 ? _0x38f4a7.hookedSlots : [],
      stats: _0x38f4a7 ? _0x38f4a7.stats : null
    };
    var _0x38264f = {
      installed: Boolean(_0xb05831 && _0xb05831.installed && _0xb05831.targetSlot === 68067),
      version: _0xb05831 ? _0xb05831.version : null,
      targetSlot: _0xb05831 ? _0xb05831.targetSlot : null,
      stats: _0xb05831 ? _0xb05831.stats : null
    };
    var _0x446509 = {
      l851: {
        installed: Boolean(typeof _0x1338b1.createOomQuit2ReleaseHarness851 === "function" && _0x1bccad && _0x1bccad.installed && _0x1bccad.oqm851Installed === true),
        autoBootstrap860Present: Boolean(_0x1338b1.__ssOom851AutoBootstrap860),
        version: "954-2gb-grow-and-gc-safe"
      },
      oom954: _0x1f691c,
      oom948: _0x1f691c,
      oom933: _0x1f691c,
      rootA954: _0x104345,
      rootA933: _0x104345,
      departure954: _0x3b0871,
      departure948: _0x3b0871,
      departure933: _0x3b0871,
      shared954: _0x159309,
      shared936: _0x159309,
      coroutine954: _0x38264f,
      coroutine936: _0x38264f,
      postfx954: _0x280b1d,
      postfx948: _0x280b1d,
      postfx933: _0x280b1d,
      gameplay954: _0x5e6514,
      gameplay933: _0x5e6514
    };
    var _0x14c1f5 = _0x446509.l851.installed && _0x446509.oom954.installed && _0x446509.rootA954.installed && _0x446509.departure954.installed && _0x446509.shared954.installed && _0x446509.coroutine954.installed && _0x446509.postfx954.installed;
    return {
      stage: 954,
      all7RequiredInstalled: _0x14c1f5,
      all8Installed: Boolean(_0x14c1f5 && _0x446509.gameplay954.installed),
      layers: _0x446509,
      aliases: {
        __oomReclaimPatch919: Boolean(_0x1338b1.__oomReclaimPatch919 && _0x1338b1.__oomReclaimPatch919.installed),
        __oomReclaimPatch948: Boolean(_0x1338b1.__oomReclaimPatch948 && _0x1338b1.__oomReclaimPatch948.installed),
        __oomReclaimPatch954: Boolean(_0x1338b1.__oomReclaimPatch954 && _0x1338b1.__oomReclaimPatch954.installed),
        __tk2dRootAPatch914: Boolean(_0x1338b1.__tk2dRootAPatch914 && _0x1338b1.__tk2dRootAPatch914.installed),
        __webglDeparturePatch921: Boolean(_0x1338b1.__webglDeparturePatch921 && _0x1338b1.__webglDeparturePatch921.installed),
        __sharedMethodPatch930: Boolean(_0x1338b1.__sharedMethodPatch930 && _0x1338b1.__sharedMethodPatch930.installed),
        __patch930: Boolean(_0x1338b1.__patch930 && _0x1338b1.__patch930.installed),
        __coroutineClosurePatch932: Boolean(_0x1338b1.__coroutineClosurePatch932 && _0x1338b1.__coroutineClosurePatch932.installed),
        __patch932: Boolean(_0x1338b1.__patch932 && _0x1338b1.__patch932.installed),
        __postfxUberBloomPatch905: Boolean(_0x1338b1.__postfxUberBloomPatch905 && _0x1338b1.__postfxUberBloomPatch905.installed),
        __silksongSaveRestore896: Boolean(_0x1338b1.__silksongSaveRestore896 && _0x1338b1.__silksongSaveRestore896.installed),
        __gameplaySaveRestore896: Boolean(_0x1338b1.__gameplaySaveRestore896 && _0x1338b1.__gameplaySaveRestore896.installed)
      }
    };
  }
  _0x1338b1.__ssInstallAllStage954 = _0x1459a4;
  _0x1338b1.__ssInstallAllStage948 = _0x1459a4;
  _0x1338b1.__ssInstallAllStage936 = _0x1459a4;
  _0x1338b1.__ssStage954Status = _0x48c950;
  _0x1338b1.__ssStage948Status = _0x48c950;
  _0x1338b1.__ssStage936Status = _0x48c950;
})(typeof window !== "undefined" ? window : typeof globalThis !== "undefined" ? globalThis : this);