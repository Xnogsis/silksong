
(function () {
  'use strict';

  const _0x59efe6 = "X-SS-Offline-Bytes";
  const _0x11da14 = "X-SS-Offline-Manifest-SHA256";
  const _0x26e570 = "X-SS-Offline-Verified";
  const _0x447ead = "sha256-v1";
  const _0x56eb11 = /^[a-z0-9!#$&^_.+-]+\/[a-z0-9!#$&^_.+-]+$/i;
  const _0xffb451 = 37748736;
  const _0x2f6c3f = new Set([408, 425, 429, 500, 502, 503, 504]);
  function _0x2ed51e(_0x427c34) {
    let _0x1bf9b3 = _0x427c34;
    for (let _0x2ac9dd = 0; _0x1bf9b3.includes("%"); _0x2ac9dd++) {
      if (_0x2ac9dd === 8 || /%(?:2f|5c)/i.test(_0x1bf9b3)) {
        throw new TypeError("Unsafe encoded path");
      }
      _0x1bf9b3 = decodeURIComponent(_0x1bf9b3);
    }
    return _0x1bf9b3;
  }
  function _0x3a5f48(_0x40ea2e) {
    if (typeof _0x40ea2e !== "string" || !_0x40ea2e || _0x40ea2e.trim() !== _0x40ea2e) {
      throw new TypeError("Expected a nonempty clean URL or path");
    }
    const _0x382d49 = _0x2ed51e(_0x40ea2e);
    if (/[?#\\\u0000-\u0020\u007f-\u009f]/.test(_0x382d49) || _0x382d49.split("/").includes("..")) {
      throw new TypeError("Queries, fragments, traversal, and unsafe characters are forbidden");
    }
    return _0x382d49;
  }
  function _0x53b593(_0xc87f6e) {
    const _0x1fda30 = ["localhost", "127.0.0.1", "[::1]"].includes(_0xc87f6e.hostname);
    if (_0xc87f6e.username || _0xc87f6e.password || _0xc87f6e.protocol !== "https:" && (_0xc87f6e.protocol !== "http:" || !_0x1fda30)) {
      throw new TypeError("Only HTTPS or localhost HTTP URLs without credentials are allowed");
    }
  }
  function _0x108977(_0x2b1853) {
    const _0x2099bf = _0x2ed51e(_0x2b1853);
    if (/[\\\u0000-\u001f\u007f-\u009f]/.test(_0x2099bf) || _0x2099bf.split("/").includes("..")) {
      throw new TypeError("Unsafe page pathname");
    }
  }
  function _0xae4fdc(_0x54d046) {
    const _0x36d252 = new URL(_0x54d046);
    _0x53b593(_0x36d252);
    _0x36d252.search = "";
    _0x36d252.hash = "";
    _0x108977(_0x36d252.pathname);
    _0x108977(String(_0x54d046).split(/[?#]/, 1)[0]);
    return new URL(".", _0x36d252);
  }
  function _0x17a6fc(_0x489693, _0x2efb59, _0x4f18f8 = false) {
    const _0x5c72c3 = _0x3a5f48(_0x489693);
    const _0x540e37 = /^https?:\/\//i.test(_0x5c72c3);
    if (_0x5c72c3.startsWith("/") || _0x4f18f8 && _0x540e37 || !_0x540e37 && _0x5c72c3.includes(":")) {
      throw new TypeError("Expected a relative runtime path or explicit approved URL");
    }
    const _0x18be6a = new URL(_0x5c72c3, _0x2efb59);
    _0x53b593(_0x18be6a);
    if (!_0x540e37 && (_0x18be6a.origin !== _0x2efb59.origin || !_0x18be6a.pathname.startsWith(_0x2efb59.pathname))) {
      throw new TypeError("Relative asset escapes the base directory");
    }
    return _0x18be6a.href;
  }
  function _0x81104f(_0x43c7f4, _0x537f2e) {
    const _0x5807e7 = _0xae4fdc(_0x537f2e);
    if (!Array.isArray(_0x43c7f4)) {
      throw new TypeError("Manifest entries must be an array");
    }
    const _0x40591b = new Set();
    const _0x26fcce = new Set();
    let _0x421088 = 0;
    const _0x5b0714 = _0x43c7f4.map(_0x2f16c5 => {
      if (!_0x2f16c5 || !Number.isSafeInteger(_0x2f16c5.bytes) || _0x2f16c5.bytes < 0 || typeof _0x2f16c5.sha256 !== "string" || !/^[a-f0-9]{64}$/i.test(_0x2f16c5.sha256) || typeof _0x2f16c5.mime !== "string" || !_0x56eb11.test(_0x2f16c5.mime)) {
        throw new TypeError("Invalid asset size, SHA-256 field, or MIME type");
      }
      const _0x4bf2aa = _0x17a6fc(_0x2f16c5.path, _0x5807e7, true);
      const _0x225974 = _0x17a6fc(_0x2f16c5.url, _0x5807e7);
      if (_0x40591b.has(_0x4bf2aa) || _0x26fcce.has(_0x225974)) {
        throw new TypeError("Duplicate asset path or URL");
      }
      _0x40591b.add(_0x4bf2aa);
      _0x26fcce.add(_0x225974);
      _0x421088 += _0x2f16c5.bytes;
      if (!Number.isSafeInteger(_0x421088)) {
        throw new TypeError("Asset total exceeds safe integer range");
      }
      const _0x5b0280 = new URL(_0x225974).origin !== _0x5807e7.origin;
      return {
        entry: _0x2f16c5,
        url: _0x225974,
        crossOrigin: _0x5b0280
      };
    });
    return {
      prepared: _0x5b0714,
      totalBytes: _0x421088,
      base: _0x5807e7
    };
  }
  function _0x2e95b5(_0x34a828, _0x119de1) {
    if (!_0x34a828 || _0x34a828.schema !== 1 || typeof _0x34a828.version !== "string" || !/^[a-f0-9]+$/i.test(_0x34a828.version) || !Number.isSafeInteger(_0x34a828.totalBytes) || _0x34a828.totalBytes < 0) {
      throw new TypeError("Invalid manifest schema, version, or totalBytes");
    }
    if (_0x34a828.scope !== undefined && (typeof _0x34a828.scope !== "string" || !_0x34a828.scope || _0x34a828.scope.trim() !== _0x34a828.scope)) {
      throw new TypeError("Invalid optional manifest scope");
    }
    const {
      totalBytes: _0x25ac9a
    } = _0x81104f(_0x34a828.entries, _0x119de1);
    if (_0x25ac9a !== _0x34a828.totalBytes) {
      throw new TypeError("Manifest totalBytes is inconsistent");
    }
    return _0x34a828;
  }
  const _0xc40885 = new Uint32Array([1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298]);
  const _0x983caa = (_0x35dc15, _0x4d4232) => _0x35dc15 >>> _0x4d4232 | _0x35dc15 << 32 - _0x4d4232;
  class _0x1b98e7 {
    constructor() {
      this.h = new Uint32Array([1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225]);
      this.buffer = new Uint8Array(64);
      this.w = new Uint32Array(64);
      this.length = 0;
      this.used = 0;
    }
    compress(_0x552234, _0x3d7922 = 0) {
      const _0x4ce2d3 = this.w;
      for (let _0xff1224 = 0; _0xff1224 < 16; _0xff1224++) {
        const _0x5b6992 = _0x3d7922 + _0xff1224 * 4;
        _0x4ce2d3[_0xff1224] = _0x552234[_0x5b6992] << 24 | _0x552234[_0x5b6992 + 1] << 16 | _0x552234[_0x5b6992 + 2] << 8 | _0x552234[_0x5b6992 + 3];
      }
      for (let _0x552695 = 16; _0x552695 < 64; _0x552695++) {
        const _0x3b9c98 = _0x4ce2d3[_0x552695 - 15];
        const _0x1fff07 = _0x4ce2d3[_0x552695 - 2];
        _0x4ce2d3[_0x552695] = _0x4ce2d3[_0x552695 - 16] + (_0x983caa(_0x3b9c98, 7) ^ _0x983caa(_0x3b9c98, 18) ^ _0x3b9c98 >>> 3) + _0x4ce2d3[_0x552695 - 7] + (_0x983caa(_0x1fff07, 17) ^ _0x983caa(_0x1fff07, 19) ^ _0x1fff07 >>> 10) >>> 0;
      }
      const _0x40aaa1 = this.h;
      let _0x378e42 = _0x40aaa1[0];
      let _0x2a6092 = _0x40aaa1[1];
      let _0x774f20 = _0x40aaa1[2];
      let _0x39b55b = _0x40aaa1[3];
      let _0x217ef1 = _0x40aaa1[4];
      let _0x2abd63 = _0x40aaa1[5];
      let _0x24b815 = _0x40aaa1[6];
      let _0x29cbab = _0x40aaa1[7];
      for (let _0x1b4836 = 0; _0x1b4836 < 64; _0x1b4836++) {
        const _0x535b3d = _0x29cbab + (_0x983caa(_0x217ef1, 6) ^ _0x983caa(_0x217ef1, 11) ^ _0x983caa(_0x217ef1, 25)) + (_0x217ef1 & _0x2abd63 ^ ~_0x217ef1 & _0x24b815) + _0xc40885[_0x1b4836] + _0x4ce2d3[_0x1b4836] >>> 0;
        const _0x245a77 = (_0x983caa(_0x378e42, 2) ^ _0x983caa(_0x378e42, 13) ^ _0x983caa(_0x378e42, 22)) + (_0x378e42 & _0x2a6092 ^ _0x378e42 & _0x774f20 ^ _0x2a6092 & _0x774f20) >>> 0;
        _0x29cbab = _0x24b815;
        _0x24b815 = _0x2abd63;
        _0x2abd63 = _0x217ef1;
        _0x217ef1 = _0x39b55b + _0x535b3d >>> 0;
        _0x39b55b = _0x774f20;
        _0x774f20 = _0x2a6092;
        _0x2a6092 = _0x378e42;
        _0x378e42 = _0x535b3d + _0x245a77 >>> 0;
      }
      this.h[0] = this.h[0] + _0x378e42 >>> 0;
      this.h[1] = this.h[1] + _0x2a6092 >>> 0;
      this.h[2] = this.h[2] + _0x774f20 >>> 0;
      this.h[3] = this.h[3] + _0x39b55b >>> 0;
      this.h[4] = this.h[4] + _0x217ef1 >>> 0;
      this.h[5] = this.h[5] + _0x2abd63 >>> 0;
      this.h[6] = this.h[6] + _0x24b815 >>> 0;
      this.h[7] = this.h[7] + _0x29cbab >>> 0;
    }
    update(_0x106643) {
      this.length += _0x106643.byteLength;
      for (let _0x35041b = 0; _0x35041b < _0x106643.byteLength;) {
        if (this.used === 0 && _0x35041b + 64 <= _0x106643.byteLength) {
          this.compress(_0x106643, _0x35041b);
          _0x35041b += 64;
        } else {
          const _0x3dc6e0 = Math.min(64 - this.used, _0x106643.byteLength - _0x35041b);
          this.buffer.set(_0x106643.subarray(_0x35041b, _0x35041b + _0x3dc6e0), this.used);
          this.used += _0x3dc6e0;
          _0x35041b += _0x3dc6e0;
          if (this.used === 64) {
            this.compress(this.buffer);
            this.used = 0;
          }
        }
      }
    }
    digestHex() {
      let _0x335398 = this.used;
      this.buffer[_0x335398++] = 128;
      if (_0x335398 > 56) {
        this.buffer.fill(0, _0x335398);
        this.compress(this.buffer);
        _0x335398 = 0;
      }
      this.buffer.fill(0, _0x335398, 56);
      const _0x2655e7 = new DataView(this.buffer.buffer);
      _0x2655e7.setUint32(56, Math.floor(this.length / 536870912), false);
      _0x2655e7.setUint32(60, this.length * 8 >>> 0, false);
      this.compress(this.buffer);
      return Array.from(this.h, _0x53ce14 => _0x53ce14.toString(16).padStart(8, "0")).join("");
    }
  }
  function _0x4b8c40(_0xcd1037, _0x53453e = false) {
    return _0xcd1037 && _0xcd1037.status === 200 && (_0x53453e || !_0xcd1037.redirected) && !["opaque", "opaqueredirect", "error"].includes(_0xcd1037.type) && _0xcd1037.body && !_0xcd1037.bodyUsed && !_0xcd1037.body.locked;
  }
  function _0x25e0a0(_0x1d800f) {
    const _0x16d6a5 = String(_0x1d800f || "").split(";")[0].trim().toLowerCase();
    if (_0x16d6a5 === "image/vnd.microsoft.icon") {
      return "image/x-icon";
    }
    if (_0x16d6a5 === "text/javascript") {
      return "application/javascript";
    }
    if (_0x16d6a5 === "application/vnd.unity") {
      return "application/octet-stream";
    }
    return _0x16d6a5;
  }
  function _0x17e581(_0x1c53ec, _0x3ce0da, _0x5282b0 = false) {
    const _0x1143e1 = _0x25e0a0(_0x1c53ec.headers.get("Content-Type"));
    const _0x1f40c7 = _0x25e0a0(_0x3ce0da.mime);
    if (_0x1143e1 === _0x1f40c7) {
      return true;
    }
    if (_0x5282b0 && _0x1f40c7 !== "text/html" && _0x1f40c7 !== "application/xhtml+xml" && (_0x1143e1 === "application/octet-stream" || _0x1143e1 === "text/plain" || _0x1143e1 === "")) {
      return true;
    }
    return false;
  }
  async function _0x3152a1(_0x24a796) {
    if (_0x24a796 && _0x24a796.body && !_0x24a796.body.locked) {
      try {
        await _0x24a796.body.cancel();
      } catch {}
    }
  }
  function _0x5c84d7(_0x235bb4, _0xd583f2) {
    return Boolean(_0x4b8c40(_0x235bb4) && _0x17e581(_0x235bb4, _0xd583f2) && _0x235bb4.headers.get(_0x59efe6) === String(_0xd583f2.bytes) && _0x235bb4.headers.get(_0x11da14) === _0xd583f2.sha256.toLowerCase() && _0x235bb4.headers.get(_0x26e570) === _0x447ead && _0x235bb4.headers.get("Content-Length") === String(_0xd583f2.bytes));
  }
  async function _0x2256b6(_0xc8d2d0, _0xff038d) {
    const _0x26dca6 = _0x5c84d7(_0xc8d2d0, _0xff038d);
    await _0x3152a1(_0xc8d2d0);
    return _0x26dca6;
  }
  function _0x180df4(_0x5b1155, _0x53a34b) {
    const _0xc20708 = new URL(_0x5b1155);
    _0xc20708.searchParams.set("__ss_cache_sha256", _0x53a34b.sha256.toLowerCase());
    return _0xc20708.href;
  }
  async function _0x30a38c(_0x5f0b3d, _0x14aa36, _0x21e3a3) {
    for (const _0x1bb98f of [_0x180df4(_0x14aa36, _0x21e3a3), _0x14aa36]) {
      const _0x3c16e3 = await _0x5f0b3d.match(_0x1bb98f, {
        ignoreVary: true
      });
      if (_0x5c84d7(_0x3c16e3, _0x21e3a3)) {
        return _0x3c16e3;
      }
      await _0x3152a1(_0x3c16e3);
    }
    return null;
  }
  async function _0xcef90e(_0x1cae77, _0x6bb87, _0x321a47) {
    const _0xc0c7ef = [];
    let _0x33b8d1 = 0;
    let _0x3a41f4 = 0;
    const _0x4eb7e5 = Math.min(16, Math.max(1, _0x6bb87.length));
    const _0x1d7a07 = new Array(_0x6bb87.length);
    let _0x4ea179 = 0;
    await Promise.all(Array.from({
      length: _0x4eb7e5
    }, async () => {
      while (true) {
        const _0x3f7c64 = _0x4ea179++;
        if (_0x3f7c64 >= _0x6bb87.length) {
          return;
        }
        const _0x4ff0e4 = _0x6bb87[_0x3f7c64];
        const _0x539d4f = _0x321a47 ? await _0x30a38c(_0x1cae77, _0x4ff0e4.url, _0x4ff0e4.entry) : await _0x1cae77.match(new Request(_0x4ff0e4.url), {
          ignoreVary: true
        });
        _0x1d7a07[_0x3f7c64] = await _0x2256b6(_0x539d4f, _0x4ff0e4.entry);
      }
    }));
    for (let _0x42bba4 = 0; _0x42bba4 < _0x6bb87.length; _0x42bba4++) {
      if (_0x1d7a07[_0x42bba4]) {
        _0x33b8d1 += _0x6bb87[_0x42bba4].entry.bytes;
        _0x3a41f4++;
      } else {
        _0xc0c7ef.push(_0x6bb87[_0x42bba4].entry);
      }
    }
    return {
      missing: _0xc0c7ef,
      completedBytes: _0x33b8d1,
      completedCount: _0x3a41f4,
      totalCount: _0x6bb87.length
    };
  }
  async function _0x45ab55({
    cache: _0x3512e5,
    entries: _0x29f9b0,
    baseURL: _0x2691fe,
    contentAddressed = false
  }) {
    const {
      prepared: _0x1fe7bd,
      totalBytes: _0xe1b139
    } = _0x81104f(_0x29f9b0, _0x2691fe);
    const _0x1054bd = await _0xcef90e(_0x3512e5, _0x1fe7bd, contentAddressed);
    return {
      ..._0x1054bd,
      totalBytes: _0xe1b139
    };
  }
  function _0x4d2389(_0x341719, {
    crossOrigin = false
  } = {}) {
    const _0x3df634 = new Headers();
    for (const _0x389799 of ["Content-Type", "Content-Language", "ETag", "Last-Modified", "Cache-Control", "Expires", "Accept-Ranges", "Access-Control-Allow-Origin", "Access-Control-Expose-Headers", "Timing-Allow-Origin", "Content-Security-Policy", "Cross-Origin-Opener-Policy", "Cross-Origin-Embedder-Policy", "Cross-Origin-Resource-Policy", "Referrer-Policy", "X-Content-Type-Options"]) {
      if (_0x341719.headers.has(_0x389799)) {
        _0x3df634.set(_0x389799, _0x341719.headers.get(_0x389799));
      }
    }
    if (crossOrigin) {
      if (!_0x3df634.has("Access-Control-Allow-Origin")) {
        _0x3df634.set("Access-Control-Allow-Origin", "*");
      }
      const _0x55ca7b = ["Content-Range", "Content-Length", "Accept-Ranges", "ETag", "Last-Modified"];
      const _0x489a56 = (_0x3df634.get("Access-Control-Expose-Headers") || "").split(",").map(_0x299598 => _0x299598.trim()).filter(Boolean);
      if (!_0x489a56.includes("*")) {
        const _0x12e18d = Array.from(new Set([..._0x489a56, ..._0x55ca7b]));
        _0x3df634.set("Access-Control-Expose-Headers", _0x12e18d.join(", "));
      }
    }
    _0x3df634.set("Accept-Ranges", "bytes");
    return _0x3df634;
  }
  async function _0x2a344a({
    cache: _0x5392ee,
    entry: _0x47bb38,
    url: _0x34e188,
    response: _0x5f5df5,
    crossOrigin = false,
    contentAddressed = false,
    signal: _0x2341b1,
    onChunkBytes: _0x42f036
  }) {
    if (!_0x4b8c40(_0x5f5df5, crossOrigin) || !_0x17e581(_0x5f5df5, _0x47bb38, crossOrigin)) {
      await _0x3152a1(_0x5f5df5);
      throw new Error("Invalid asset response: " + _0x47bb38.path);
    }
    let _0x264034 = 0;
    let _0x1c7170 = "";
    const _0x56beb4 = new _0x1b98e7();
    let _0x3556d3 = 0;
    const _0x207095 = ["text/html", "application/xhtml+xml"].includes(_0x47bb38.mime.toLowerCase());
    const _0x13d65c = new TransformStream({
      async transform(_0x28b08b, _0x4bd689) {
        if (_0x2341b1 && _0x2341b1.aborted) {
          throw _0x2341b1.reason || new DOMException("Aborted", "AbortError");
        }
        _0x264034 += _0x28b08b.byteLength;
        if (_0x264034 > _0x47bb38.bytes) {
          throw new Error("Asset exceeds expected size: " + _0x47bb38.path);
        }
        if (!_0x207095 && _0x1c7170.length < 256) {
          _0x1c7170 += String.fromCharCode(..._0x28b08b.subarray(0, 256 - _0x1c7170.length));
          if (/^\s*(?:<!doctype\s+html\b|<html\b)/i.test(_0x1c7170)) {
            throw new Error("HTML received for a non-HTML asset: " + _0x47bb38.path);
          }
        }
        if (typeof window === "undefined") {
          _0x56beb4.update(_0x28b08b);
        } else {
          for (let _0x30f988 = 0; _0x30f988 < _0x28b08b.byteLength; _0x30f988 += 65536) {
            if (_0x2341b1 && _0x2341b1.aborted) {
              throw _0x2341b1.reason || new DOMException("Aborted", "AbortError");
            }
            const _0x121629 = performance.now();
            _0x56beb4.update(_0x28b08b.subarray(_0x30f988, _0x30f988 + 65536));
            _0x3556d3 += performance.now() - _0x121629;
            if (_0x3556d3 >= 4) {
              await new Promise(_0x2474fe => setTimeout(_0x2474fe, 0));
              _0x3556d3 = 0;
            }
          }
        }
        if (_0x42f036) {
          _0x42f036(_0x264034);
        }
        _0x4bd689.enqueue(_0x28b08b);
      },
      flush() {
        if (_0x264034 !== _0x47bb38.bytes) {
          throw new Error("Asset has incorrect byte length: " + _0x47bb38.path);
        }
        if (_0x56beb4.digestHex() !== _0x47bb38.sha256.toLowerCase()) {
          throw new Error("Asset SHA-256 mismatch: " + _0x47bb38.path);
        }
      }
    });
    const _0xb5d411 = _0x4d2389(_0x5f5df5, {
      crossOrigin: crossOrigin
    });
    _0xb5d411.set("Content-Type", _0x47bb38.mime);
    _0xb5d411.set("Content-Length", String(_0x47bb38.bytes));
    _0xb5d411.set(_0x59efe6, String(_0x47bb38.bytes));
    _0xb5d411.set(_0x11da14, _0x47bb38.sha256.toLowerCase());
    _0xb5d411.set(_0x26e570, _0x447ead);
    const _0xeed382 = new AbortController();
    const _0x3c9311 = () => _0xeed382.abort(_0x2341b1.reason || new DOMException("Aborted", "AbortError"));
    if (_0x2341b1) {
      if (_0x2341b1.aborted) {
        _0x3c9311();
      } else {
        _0x2341b1.addEventListener("abort", _0x3c9311, {
          once: true
        });
      }
    }
    const _0x53f47c = new Request(contentAddressed ? _0x180df4(_0x34e188, _0x47bb38) : _0x34e188);
    const _0x4e8145 = _0x5f5df5.body.pipeTo(_0x13d65c.writable, {
      signal: _0xeed382.signal
    });
    const _0x5e9272 = Promise.resolve().then(() => _0x5392ee.put(_0x53f47c, new Response(_0x13d65c.readable, {
      headers: _0xb5d411
    })));
    try {
      await Promise.all([_0x4e8145, _0x5e9272]);
    } catch (_0x23b2c0) {
      _0xeed382.abort(_0x23b2c0);
      if (!_0x13d65c.readable.locked) {
        await _0x13d65c.readable.cancel(_0x23b2c0).catch(() => {});
      }
      await Promise.allSettled([_0x4e8145, _0x5e9272]);
      throw _0x23b2c0;
    } finally {
      if (_0x2341b1) {
        _0x2341b1.removeEventListener("abort", _0x3c9311);
      }
    }
  }
  function _0x462c35(_0x5aebd5, _0x3fe585) {
    if (_0x3fe585) {
      return new Request(_0x5aebd5, {
        cache: "no-store",
        redirect: "follow",
        mode: "cors",
        credentials: "omit"
      });
    }
    return new Request(_0x5aebd5, {
      cache: "no-store",
      redirect: "error",
      mode: "cors",
      credentials: "same-origin",
      headers: {
        "X-SS-Offline-Bypass": "1"
      }
    });
  }
  function _0x100808(_0x8288e5, _0x2a7cbb) {
    if (!_0x8288e5 || _0x8288e5 <= 0) {
      return Promise.resolve();
    }
    return new Promise((_0x5b6c17, _0x332183) => {
      if (_0x2a7cbb && _0x2a7cbb.aborted) {
        _0x332183(_0x2a7cbb.reason || new DOMException("Aborted", "AbortError"));
        return;
      }
      const _0x661f20 = () => {
        clearTimeout(_0x29243d);
        _0x332183(_0x2a7cbb.reason || new DOMException("Aborted", "AbortError"));
      };
      const _0x29243d = setTimeout(() => {
        if (_0x2a7cbb) {
          _0x2a7cbb.removeEventListener("abort", _0x661f20);
        }
        _0x5b6c17();
      }, _0x8288e5);
      if (_0x2a7cbb) {
        _0x2a7cbb.addEventListener("abort", _0x661f20, {
          once: true
        });
      }
    });
  }
  function _0x5cda0f(_0x55e22c) {
    if (!_0x55e22c) {
      return false;
    }
    if (_0x55e22c.name === "AbortError" || _0x55e22c.name === "QuotaExceededError") {
      return false;
    }
    if (_0x55e22c.retryable === true) {
      return true;
    }
    if (_0x55e22c instanceof TypeError) {
      return true;
    }
    const _0x246d0e = String(_0x55e22c.message || "");
    return /Failed to fetch|network|fetch|reset|interrupted|incorrect byte length|terminated/i.test(_0x246d0e);
  }
  function _0x5af837(_0x2cfdd9, _0x16d43b, _0x336cc9, _0x1a8864) {
    if (!_0x336cc9 || _0x336cc9.name === "AbortError" || _0x336cc9.name === "QuotaExceededError" || _0x1a8864 <= 1) {
      return _0x336cc9;
    }
    const _0x1e1466 = String(_0x2cfdd9 && _0x2cfdd9.path ? _0x2cfdd9.path : _0x16d43b).split("/").pop() || "asset";
    const _0x1ee2b1 = String(_0x336cc9 && _0x336cc9.message || _0x336cc9 || "Network error");
    if (_0x336cc9 instanceof TypeError || /Failed to fetch/i.test(_0x1ee2b1)) {
      let _0xf25cae = "";
      try {
        _0xf25cae = " from " + new URL(_0x16d43b).host;
      } catch {}
      const _0x22f2d1 = new Error("Failed to fetch " + _0x1e1466 + _0xf25cae + " after " + _0x1a8864 + " attempts (check connection or ad-blocker/firewall)");
      _0x22f2d1.cause = _0x336cc9;
      return _0x22f2d1;
    }
    return _0x336cc9;
  }
  async function _0x2773c9({
    cache: _0x5da86c,
    entries: _0x2189c4,
    baseURL: _0x401919,
    contentAddressed = false,
    fetcher = globalThis.fetch,
    concurrency = 1,
    maxRetries = 0,
    retryDelaysMs = [600, 1600, 3600],
    signal: _0x331980,
    onProgress: _0xa94fa
  }) {
    const {
      prepared: _0x49d317,
      totalBytes: _0x23b143
    } = _0x81104f(_0x2189c4, _0x401919);
    const _0x407925 = await _0xcef90e(_0x5da86c, _0x49d317, contentAddressed);
    const _0x4ab945 = new Set(_0x407925.missing);
    const _0x6a2f9d = _0x49d317.filter(_0x1d606b => _0x4ab945.has(_0x1d606b.entry));
    const _0x281972 = _0x49d317.length;
    let _0x53abc9 = _0x407925.completedCount;
    let _0xa86264 = _0x407925.completedBytes;
    const _0x5be8ef = new Map();
    const _0x38bf34 = () => {
      let _0x326410 = 0;
      for (const _0x4f044a of _0x5be8ef.values()) {
        _0x326410 += _0x4f044a;
      }
      return Math.min(_0x23b143, _0xa86264 + _0x326410);
    };
    const _0x75aa9c = _0x1417f9 => {
      if (_0xa94fa) {
        _0xa94fa({
          completedBytes: _0xa86264,
          downloadedBytes: _0x38bf34(),
          totalBytes: _0x23b143,
          completedCount: _0x53abc9,
          totalCount: _0x281972,
          path: _0x1417f9
        });
      }
    };
    _0x75aa9c(null);
    if (!_0x6a2f9d.length) {
      return;
    }
    if (_0x331980 && _0x331980.aborted) {
      throw _0x331980.reason || new DOMException("Aborted", "AbortError");
    }
    const _0x3bf146 = Math.min(Math.max(1, Math.trunc(Number(concurrency) || 1)), _0x6a2f9d.length);
    const _0x8017fa = Math.max(0, Math.min(6, Math.trunc(Number(maxRetries) || 0)));
    const _0x59a769 = _0x6a2f9d.filter(_0xc70c1 => _0xc70c1.entry.bytes < _0xffb451);
    const _0x355d58 = _0x6a2f9d.filter(_0x56f673 => _0x56f673.entry.bytes >= _0xffb451);
    let _0x42efe9 = false;
    let _0x262579 = null;
    const _0x1c1eb1 = new AbortController();
    const _0xc06ecb = () => _0x1c1eb1.abort(_0x331980.reason || new DOMException("Aborted", "AbortError"));
    if (_0x331980) {
      _0x331980.addEventListener("abort", _0xc06ecb, {
        once: true
      });
    }
    function _0x5661e5() {
      if (!_0x42efe9 && _0x355d58.length && (!_0x59a769.length || _0x3bf146 === 1)) {
        _0x42efe9 = true;
        return {
          item: _0x355d58.shift(),
          isLarge: true
        };
      }
      if (_0x59a769.length) {
        return {
          item: _0x59a769.shift(),
          isLarge: false
        };
      }
      if (!_0x42efe9 && _0x355d58.length) {
        _0x42efe9 = true;
        return {
          item: _0x355d58.shift(),
          isLarge: true
        };
      }
      return null;
    }
    let _0x360272 = [];
    function _0x43b187() {
      const _0x47ff00 = _0x360272;
      _0x360272 = [];
      for (const _0x56be54 of _0x47ff00) {
        _0x56be54();
      }
    }
    async function _0x38c56f() {
      while (true) {
        if (_0x262579) {
          return;
        }
        if (_0x1c1eb1.signal.aborted) {
          _0x262579 = _0x1c1eb1.signal.reason || new DOMException("Aborted", "AbortError");
          return;
        }
        const _0x5d9e86 = _0x5661e5();
        if (!_0x5d9e86) {
          if (!_0x59a769.length && !_0x355d58.length) {
            return;
          }
          await new Promise(_0x5e4807 => _0x360272.push(_0x5e4807));
          continue;
        }
        const {
          item: _0x3f5850,
          isLarge: _0x46ba8a
        } = _0x5d9e86;
        const {
          entry: _0x25c173,
          url: _0x54d7b5,
          crossOrigin: _0x5bf155
        } = _0x3f5850;
        let _0x22d18a = 0;
        try {
          while (true) {
            _0x22d18a++;
            try {
              const _0x2125ef = _0x462c35(_0x54d7b5, _0x5bf155);
              const _0x9f9d6 = await (_0x331980 || _0x3bf146 > 1 || _0x8017fa > 0 ? fetcher(_0x2125ef, {
                signal: _0x1c1eb1.signal
              }) : fetcher(_0x2125ef));
              if (_0x9f9d6 && _0x2f6c3f.has(_0x9f9d6.status)) {
                const _0x46dd79 = new Error("Asset HTTP " + _0x9f9d6.status + ": " + _0x25c173.path);
                _0x46dd79.retryable = true;
                await _0x3152a1(_0x9f9d6);
                throw _0x46dd79;
              }
              await _0x2a344a({
                cache: _0x5da86c,
                entry: _0x25c173,
                url: _0x54d7b5,
                response: _0x9f9d6,
                crossOrigin: _0x5bf155,
                contentAddressed: contentAddressed,
                signal: _0x1c1eb1.signal,
                onChunkBytes(_0x2dba7b) {
                  _0x5be8ef.set(_0x54d7b5, _0x2dba7b);
                  _0x75aa9c(_0x25c173.path);
                }
              });
              break;
            } catch (_0x57df97) {
              _0x5be8ef.delete(_0x54d7b5);
              if (_0x22d18a <= _0x8017fa && !_0x1c1eb1.signal.aborted && (!_0x331980 || !_0x331980.aborted) && _0x5cda0f(_0x57df97)) {
                try {
                  _0x75aa9c(_0x25c173.path);
                } catch {}
                const _0x395930 = Array.isArray(retryDelaysMs) && retryDelaysMs.length ? retryDelaysMs[Math.min(_0x22d18a - 1, retryDelaysMs.length - 1)] : _0x22d18a * 1000;
                await _0x100808(_0x395930, _0x1c1eb1.signal);
                continue;
              }
              throw _0x5af837(_0x25c173, _0x54d7b5, _0x57df97, _0x22d18a);
            }
          }
          _0x5be8ef.delete(_0x54d7b5);
          _0xa86264 += _0x25c173.bytes;
          _0x53abc9++;
          _0x75aa9c(_0x25c173.path);
        } catch (_0x1a8d81) {
          _0x5be8ef.delete(_0x54d7b5);
          if (!_0x262579) {
            _0x262579 = _0x1a8d81;
            _0x1c1eb1.abort(_0x1a8d81);
          }
          try {
            _0x75aa9c(_0x25c173.path);
          } catch {}
          return;
        } finally {
          if (_0x46ba8a) {
            _0x42efe9 = false;
            _0x43b187();
          }
        }
      }
    }
    try {
      await Promise.all(Array.from({
        length: _0x3bf146
      }, () => _0x38c56f()));
    } finally {
      if (_0x331980) {
        _0x331980.removeEventListener("abort", _0xc06ecb);
      }
      _0x43b187();
    }
    if (_0x262579) {
      throw _0x262579;
    }
  }
  async function _0x2a20ab({
    cache: _0x51182d,
    entries: _0x3634eb,
    baseURL: _0x20d18c,
    retained = []
  }) {
    const _0x27cc1a = new Set();
    for (const _0x41e052 of [_0x3634eb, ...retained]) {
      const {
        prepared: _0x3d4e1a
      } = _0x81104f(_0x41e052, _0x20d18c);
      for (const {
        url: _0x278bee,
        entry: _0x17ed90
      } of _0x3d4e1a) {
        _0x27cc1a.add(_0x278bee);
        _0x27cc1a.add(_0x180df4(_0x278bee, _0x17ed90));
      }
    }
    let _0x5390d8 = 0;
    for (const _0xaef56f of await _0x51182d.keys()) {
      if (!_0x27cc1a.has(_0xaef56f.url) && (await _0x51182d.delete(_0xaef56f))) {
        _0x5390d8++;
      }
    }
    return _0x5390d8;
  }
  async function _0x412110(_0x1e450b, _0x351ab3, {
    head = false
  } = {}) {
    if (_0x351ab3 == null) {
      return _0x1e450b;
    }
    if (!_0x4b8c40(_0x1e450b)) {
      throw new TypeError("Ranges require a complete readable 200 response");
    }
    const _0x11e1cc = _0x1e450b.headers.get(_0x59efe6);
    const _0x1819a4 = _0x11e1cc !== null && /^(?:0|[1-9]\d*)$/.test(_0x11e1cc) ? Number(_0x11e1cc) : NaN;
    let _0x9a8bc7 = null;
    let _0x124e35;
    if (head && Number.isSafeInteger(_0x1819a4) && _0x1819a4 >= 0) {
      _0x124e35 = _0x1819a4;
      await _0x3152a1(_0x1e450b);
    } else {
      _0x9a8bc7 = await _0x1e450b.blob();
      _0x124e35 = _0x9a8bc7.size;
    }
    const _0x33f134 = _0x1e450b.headers.has("Access-Control-Allow-Origin");
    const _0x4ea625 = _0x4d2389(_0x1e450b, {
      crossOrigin: _0x33f134
    });
    _0x4ea625.set("Accept-Ranges", "bytes");
    const _0x11d59b = typeof _0x351ab3 === "string" && /^bytes=(\d*)-(\d*)$/i.exec(_0x351ab3);
    let _0x2a9b31;
    let _0x478196;
    if (_0x11d59b && (_0x11d59b[1] || _0x11d59b[2])) {
      if (_0x11d59b[1]) {
        _0x2a9b31 = Number(_0x11d59b[1]);
        _0x478196 = _0x11d59b[2] ? Number(_0x11d59b[2]) : _0x124e35 - 1;
      } else {
        const _0x33ef5e = Number(_0x11d59b[2]);
        if (Number.isSafeInteger(_0x33ef5e) && _0x33ef5e > 0) {
          _0x2a9b31 = Math.max(0, _0x124e35 - _0x33ef5e);
          _0x478196 = _0x124e35 - 1;
        }
      }
    }
    if (!Number.isSafeInteger(_0x2a9b31) || !Number.isSafeInteger(_0x478196) || _0x2a9b31 < 0 || _0x2a9b31 >= _0x124e35 || _0x478196 < _0x2a9b31) {
      _0x4ea625.set("Content-Range", "bytes */" + _0x124e35);
      _0x4ea625.set("Content-Length", "0");
      return new Response(null, {
        status: 416,
        headers: _0x4ea625
      });
    }
    _0x478196 = Math.min(_0x478196, _0x124e35 - 1);
    _0x4ea625.set("Content-Range", "bytes " + _0x2a9b31 + "-" + _0x478196 + "/" + _0x124e35);
    _0x4ea625.set("Content-Length", String(_0x478196 - _0x2a9b31 + 1));
    return new Response(head ? null : _0x9a8bc7.slice(_0x2a9b31, _0x478196 + 1, _0x9a8bc7.type), {
      status: 206,
      headers: _0x4ea625
    });
  }
  const _0x389d46 = {
    cacheAssets: _0x2773c9,
    verifyCache: _0x45ab55,
    putVerifiedResponse: _0x2a344a,
    pruneContentCache: _0x2a20ab,
    matchContentEntry: _0x30a38c,
    savedEntryComplete: _0x2256b6,
    prepareEntries: _0x81104f,
    rangeResponse: _0x412110,
    validateManifest: _0x2e95b5,
    pageDirectoryURL: _0xae4fdc
  };
  Object.defineProperty(_0x389d46, "schemaVersion", {
    value: 2,
    enumerable: false
  });
  globalThis.SSOfflineCore = _0x389d46;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = _0x389d46;
  }
})();