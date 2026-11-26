
(function () {
  'use strict';

  if (window.__ssSaveToolsInstalled) {
    return;
  }
  window.__ssSaveToolsInstalled = true;
  const _0x34d828 = 67108864;
  const _0x19583f = 50;
  const _0x54c3a8 = 2500;
  const _0xb4c633 = /^user\d+(?:_[\d.]+)?\.dat$/i;
  const _0x848036 = /^user\d+\.dat$/i;
  const _0x2be1d0 = function (_0x173086, _0x1fcf7c) {
    return Object.prototype.hasOwnProperty.call(_0x173086, _0x1fcf7c);
  };
  const _0x1354f8 = new TextEncoder();
  const _0x247852 = new TextDecoder("utf-8", {
    fatal: true
  });
  let _0x38f949 = false;
  function _0x42b343() {
    return window.unityInstance && window.unityInstance.Module || window.Module;
  }
  function _0x2eed7a() {
    const _0x4e23cf = _0x42b343();
    if (!_0x4e23cf) {
      throw new Error("Unity Module not found — is the application loaded?");
    }
    const _0x28a173 = _0x4e23cf.__unityIdbfsMount;
    if (!_0x28a173 || !_0x28a173.mount || !_0x28a173.mount.type) {
      throw new Error("__unityIdbfsMount not ready — the save filesystem isn't mounted yet. Get past the title screen and try again.");
    }
    return _0x28a173;
  }
  function _0x4661f2(_0x54cdb0) {
    return Boolean(_0x54cdb0 && _0x54cdb0.contents != null && typeof _0x54cdb0.contents === "object" && !ArrayBuffer.isView(_0x54cdb0.contents) && !(_0x54cdb0.contents instanceof ArrayBuffer) && !Array.isArray(_0x54cdb0.contents));
  }
  function _0x1c371(_0xebf7c5) {
    if (!_0xebf7c5 || !_0xebf7c5.contents) {
      return new Uint8Array(0);
    }
    const _0x14e97c = _0xebf7c5.contents;
    let _0x321e39;
    if (_0x14e97c instanceof Uint8Array) {
      _0x321e39 = _0x14e97c;
    } else if (_0x14e97c instanceof ArrayBuffer) {
      _0x321e39 = new Uint8Array(_0x14e97c);
    } else if (ArrayBuffer.isView(_0x14e97c)) {
      _0x321e39 = new Uint8Array(_0x14e97c.buffer, _0x14e97c.byteOffset, _0x14e97c.byteLength);
    } else if (Array.isArray(_0x14e97c)) {
      _0x321e39 = new Uint8Array(_0x14e97c);
    } else {
      throw new Error("Save file does not contain a byte array.");
    }
    const _0x12678c = Number.isInteger(_0xebf7c5.usedBytes) && _0xebf7c5.usedBytes >= 0 ? Math.min(_0xebf7c5.usedBytes, _0x321e39.length) : _0x321e39.length;
    return _0x321e39.subarray(0, _0x12678c);
  }
  const _0x5ad7b8 = function () {
    const _0xe03b7d = new Uint8Array(256);
    const _0xdb228d = new Uint8Array(256);
    const _0x44e406 = [1, 2, 4, 8, 16, 32, 64, 128, 27, 54, 108, 216, 171, 77];
    (function _0x4d99f() {
      let _0x403054 = 1;
      let _0x24e0aa = 1;
      do {
        _0x403054 = _0x403054 ^ _0x403054 << 1 ^ (_0x403054 & 128 ? 283 : 0);
        _0x403054 &= 255;
        _0x24e0aa ^= _0x24e0aa << 1;
        _0x24e0aa ^= _0x24e0aa << 2;
        _0x24e0aa ^= _0x24e0aa << 4;
        _0x24e0aa &= 255;
        if (_0x24e0aa & 128) {
          _0x24e0aa ^= 9;
        }
        _0x24e0aa &= 255;
        const _0x65eb45 = _0x24e0aa ^ (_0x24e0aa << 1 | _0x24e0aa >> 7) & 255 ^ (_0x24e0aa << 2 | _0x24e0aa >> 6) & 255 ^ (_0x24e0aa << 3 | _0x24e0aa >> 5) & 255 ^ (_0x24e0aa << 4 | _0x24e0aa >> 4) & 255;
        const _0xb54738 = (_0x65eb45 ^ 99) & 255;
        _0xe03b7d[_0x403054] = _0xb54738;
        _0xdb228d[_0xb54738] = _0x403054;
      } while (_0x403054 !== 1);
      _0xe03b7d[0] = 99;
      _0xdb228d[99] = 0;
    })();
    function _0x5db18b(_0x2682dd) {
      return (_0x2682dd << 1 ^ (_0x2682dd & 128 ? 27 : 0)) & 255;
    }
    function _0x579fa0(_0x568fd0, _0x274926) {
      let _0x402712 = 0;
      for (let _0x1437cf = 0; _0x1437cf < 8; _0x1437cf++) {
        if (_0x274926 & 1) {
          _0x402712 ^= _0x568fd0;
        }
        const _0x45d9fc = _0x568fd0 & 128;
        _0x568fd0 = _0x568fd0 << 1 & 255;
        if (_0x45d9fc) {
          _0x568fd0 ^= 27;
        }
        _0x274926 >>= 1;
      }
      return _0x402712 & 255;
    }
    function _0x5f2e57(_0x2e4338) {
      const _0x4b222a = new Array(60);
      for (let _0x3efb75 = 0; _0x3efb75 < 8; _0x3efb75++) {
        _0x4b222a[_0x3efb75] = _0x2e4338[_0x3efb75 * 4] << 24 | _0x2e4338[_0x3efb75 * 4 + 1] << 16 | _0x2e4338[_0x3efb75 * 4 + 2] << 8 | _0x2e4338[_0x3efb75 * 4 + 3];
      }
      for (let _0x5747e3 = 8; _0x5747e3 < 60; _0x5747e3++) {
        let _0x168ebd = _0x4b222a[_0x5747e3 - 1];
        if (_0x5747e3 % 8 === 0) {
          _0x168ebd = (_0x168ebd << 8 | _0x168ebd >>> 24) >>> 0;
          _0x168ebd = _0xe03b7d[_0x168ebd >>> 24 & 255] << 24 ^ _0xe03b7d[_0x168ebd >>> 16 & 255] << 16 ^ _0xe03b7d[_0x168ebd >>> 8 & 255] << 8 ^ _0xe03b7d[_0x168ebd & 255];
          _0x168ebd ^= _0x44e406[_0x5747e3 / 8 - 1] << 24;
        } else if (_0x5747e3 % 8 === 4) {
          _0x168ebd = _0xe03b7d[_0x168ebd >>> 24 & 255] << 24 ^ _0xe03b7d[_0x168ebd >>> 16 & 255] << 16 ^ _0xe03b7d[_0x168ebd >>> 8 & 255] << 8 ^ _0xe03b7d[_0x168ebd & 255];
        }
        _0x4b222a[_0x5747e3] = (_0x4b222a[_0x5747e3 - 8] ^ _0x168ebd) >>> 0;
      }
      return _0x4b222a;
    }
    function _0x480f9f(_0x3dc9b5, _0x4d7ff7, _0x1f4765) {
      for (let _0x23e41e = 0; _0x23e41e < 4; _0x23e41e++) {
        const _0x15c35c = _0x4d7ff7[_0x1f4765 * 4 + _0x23e41e];
        _0x3dc9b5[_0x23e41e] ^= _0x15c35c >>> 24 & 255;
        _0x3dc9b5[4 + _0x23e41e] ^= _0x15c35c >>> 16 & 255;
        _0x3dc9b5[8 + _0x23e41e] ^= _0x15c35c >>> 8 & 255;
        _0x3dc9b5[12 + _0x23e41e] ^= _0x15c35c & 255;
      }
    }
    function _0x1196ba(_0x147245) {
      let _0x4bfc4f;
      _0x4bfc4f = _0x147245[4];
      _0x147245[4] = _0x147245[5];
      _0x147245[5] = _0x147245[6];
      _0x147245[6] = _0x147245[7];
      _0x147245[7] = _0x4bfc4f;
      _0x4bfc4f = _0x147245[8];
      _0x147245[8] = _0x147245[10];
      _0x147245[10] = _0x4bfc4f;
      _0x4bfc4f = _0x147245[9];
      _0x147245[9] = _0x147245[11];
      _0x147245[11] = _0x4bfc4f;
      _0x4bfc4f = _0x147245[15];
      _0x147245[15] = _0x147245[14];
      _0x147245[14] = _0x147245[13];
      _0x147245[13] = _0x147245[12];
      _0x147245[12] = _0x4bfc4f;
    }
    function _0x219029(_0x19b98b) {
      let _0x1cd062;
      _0x1cd062 = _0x19b98b[7];
      _0x19b98b[7] = _0x19b98b[6];
      _0x19b98b[6] = _0x19b98b[5];
      _0x19b98b[5] = _0x19b98b[4];
      _0x19b98b[4] = _0x1cd062;
      _0x1cd062 = _0x19b98b[8];
      _0x19b98b[8] = _0x19b98b[10];
      _0x19b98b[10] = _0x1cd062;
      _0x1cd062 = _0x19b98b[9];
      _0x19b98b[9] = _0x19b98b[11];
      _0x19b98b[11] = _0x1cd062;
      _0x1cd062 = _0x19b98b[12];
      _0x19b98b[12] = _0x19b98b[13];
      _0x19b98b[13] = _0x19b98b[14];
      _0x19b98b[14] = _0x19b98b[15];
      _0x19b98b[15] = _0x1cd062;
    }
    function _0x3f2c1f(_0x5b337d) {
      for (let _0x54b0b4 = 0; _0x54b0b4 < 4; _0x54b0b4++) {
        const _0x1e2406 = _0x5b337d[_0x54b0b4];
        const _0x1d4c86 = _0x5b337d[4 + _0x54b0b4];
        const _0x3d8ecd = _0x5b337d[8 + _0x54b0b4];
        const _0x23dfbf = _0x5b337d[12 + _0x54b0b4];
        _0x5b337d[_0x54b0b4] = _0x5db18b(_0x1e2406) ^ (_0x5db18b(_0x1d4c86) ^ _0x1d4c86) ^ _0x3d8ecd ^ _0x23dfbf;
        _0x5b337d[4 + _0x54b0b4] = _0x1e2406 ^ _0x5db18b(_0x1d4c86) ^ (_0x5db18b(_0x3d8ecd) ^ _0x3d8ecd) ^ _0x23dfbf;
        _0x5b337d[8 + _0x54b0b4] = _0x1e2406 ^ _0x1d4c86 ^ _0x5db18b(_0x3d8ecd) ^ (_0x5db18b(_0x23dfbf) ^ _0x23dfbf);
        _0x5b337d[12 + _0x54b0b4] = _0x5db18b(_0x1e2406) ^ _0x1e2406 ^ _0x1d4c86 ^ _0x3d8ecd ^ _0x5db18b(_0x23dfbf);
      }
    }
    function _0xd9d008(_0x3beb8d) {
      for (let _0x498d2b = 0; _0x498d2b < 4; _0x498d2b++) {
        const _0xed42b6 = _0x3beb8d[_0x498d2b];
        const _0x5dcb0f = _0x3beb8d[4 + _0x498d2b];
        const _0x307bf1 = _0x3beb8d[8 + _0x498d2b];
        const _0x33f693 = _0x3beb8d[12 + _0x498d2b];
        _0x3beb8d[_0x498d2b] = _0x579fa0(_0xed42b6, 14) ^ _0x579fa0(_0x5dcb0f, 11) ^ _0x579fa0(_0x307bf1, 13) ^ _0x579fa0(_0x33f693, 9);
        _0x3beb8d[4 + _0x498d2b] = _0x579fa0(_0xed42b6, 9) ^ _0x579fa0(_0x5dcb0f, 14) ^ _0x579fa0(_0x307bf1, 11) ^ _0x579fa0(_0x33f693, 13);
        _0x3beb8d[8 + _0x498d2b] = _0x579fa0(_0xed42b6, 13) ^ _0x579fa0(_0x5dcb0f, 9) ^ _0x579fa0(_0x307bf1, 14) ^ _0x579fa0(_0x33f693, 11);
        _0x3beb8d[12 + _0x498d2b] = _0x579fa0(_0xed42b6, 11) ^ _0x579fa0(_0x5dcb0f, 13) ^ _0x579fa0(_0x307bf1, 9) ^ _0x579fa0(_0x33f693, 14);
      }
    }
    function _0x5d3d77(_0x499d40, _0x4412a5) {
      const _0x572a23 = new Uint8Array(16);
      for (let _0x2bbced = 0; _0x2bbced < 16; _0x2bbced++) {
        _0x572a23[_0x2bbced % 4 * 4 + Math.floor(_0x2bbced / 4)] = _0x499d40[_0x2bbced];
      }
      _0x480f9f(_0x572a23, _0x4412a5, 0);
      for (let _0x11c1d9 = 1; _0x11c1d9 < 14; _0x11c1d9++) {
        for (let _0x58c61e = 0; _0x58c61e < 16; _0x58c61e++) {
          _0x572a23[_0x58c61e] = _0xe03b7d[_0x572a23[_0x58c61e]];
        }
        _0x1196ba(_0x572a23);
        _0x3f2c1f(_0x572a23);
        _0x480f9f(_0x572a23, _0x4412a5, _0x11c1d9);
      }
      for (let _0x55f499 = 0; _0x55f499 < 16; _0x55f499++) {
        _0x572a23[_0x55f499] = _0xe03b7d[_0x572a23[_0x55f499]];
      }
      _0x1196ba(_0x572a23);
      _0x480f9f(_0x572a23, _0x4412a5, 14);
      const _0x100b0a = new Uint8Array(16);
      for (let _0x383745 = 0; _0x383745 < 16; _0x383745++) {
        _0x100b0a[_0x383745] = _0x572a23[_0x383745 % 4 * 4 + Math.floor(_0x383745 / 4)];
      }
      return _0x100b0a;
    }
    function _0x98ef97(_0x500510, _0x23cab8) {
      const _0x5560b9 = new Uint8Array(16);
      for (let _0x27bd67 = 0; _0x27bd67 < 16; _0x27bd67++) {
        _0x5560b9[_0x27bd67 % 4 * 4 + Math.floor(_0x27bd67 / 4)] = _0x500510[_0x27bd67];
      }
      _0x480f9f(_0x5560b9, _0x23cab8, 14);
      for (let _0x3940b3 = 13; _0x3940b3 >= 1; _0x3940b3--) {
        _0x219029(_0x5560b9);
        for (let _0x1562f7 = 0; _0x1562f7 < 16; _0x1562f7++) {
          _0x5560b9[_0x1562f7] = _0xdb228d[_0x5560b9[_0x1562f7]];
        }
        _0x480f9f(_0x5560b9, _0x23cab8, _0x3940b3);
        _0xd9d008(_0x5560b9);
      }
      _0x219029(_0x5560b9);
      for (let _0x13d69a = 0; _0x13d69a < 16; _0x13d69a++) {
        _0x5560b9[_0x13d69a] = _0xdb228d[_0x5560b9[_0x13d69a]];
      }
      _0x480f9f(_0x5560b9, _0x23cab8, 0);
      const _0x3f5c81 = new Uint8Array(16);
      for (let _0x5c63a3 = 0; _0x5c63a3 < 16; _0x5c63a3++) {
        _0x3f5c81[_0x5c63a3] = _0x5560b9[_0x5c63a3 % 4 * 4 + Math.floor(_0x5c63a3 / 4)];
      }
      return _0x3f5c81;
    }
    return {
      ecbEncrypt: function (_0x198ee2, _0x442432) {
        if (!_0x198ee2.length || _0x198ee2.length % 16) {
          throw new Error("Invalid AES block length.");
        }
        const _0x5c33f2 = _0x5f2e57(_0x442432);
        const _0x400036 = new Uint8Array(_0x198ee2.length);
        for (let _0x125bfb = 0; _0x125bfb < _0x198ee2.length; _0x125bfb += 16) {
          _0x400036.set(_0x5d3d77(_0x198ee2.subarray(_0x125bfb, _0x125bfb + 16), _0x5c33f2), _0x125bfb);
        }
        return _0x400036;
      },
      ecbDecrypt: function (_0x169440, _0x71b728) {
        if (!_0x169440.length || _0x169440.length % 16) {
          throw new Error("Invalid AES ciphertext length.");
        }
        const _0x914f9e = _0x5f2e57(_0x71b728);
        const _0x16a4c6 = new Uint8Array(_0x169440.length);
        for (let _0x4e985c = 0; _0x4e985c < _0x169440.length; _0x4e985c += 16) {
          _0x16a4c6.set(_0x98ef97(_0x169440.subarray(_0x4e985c, _0x4e985c + 16), _0x914f9e), _0x4e985c);
        }
        return _0x16a4c6;
      }
    };
  }();
  const _0x3a913e = _0x1354f8.encode("UKu52ePUBwetZ9wNX88o54dnfKRu0T1l");
  const _0x2cc837 = [0, 1, 0, 0, 0, 255, 255, 255, 255, 1, 0, 0, 0, 0, 0, 0, 0, 6, 1, 0, 0, 0];
  function _0x3d8b90(_0x2a848b) {
    const _0x2e5b54 = [];
    for (let _0x3df10b = 0; _0x3df10b < _0x2a848b.length; _0x3df10b += 32768) {
      _0x2e5b54.push(String.fromCharCode.apply(null, _0x2a848b.subarray(_0x3df10b, _0x3df10b + 32768)));
    }
    return btoa(_0x2e5b54.join(""));
  }
  function _0x2c005c(_0x1b89b9) {
    const _0x4425b2 = atob(_0x1b89b9);
    const _0x134098 = new Uint8Array(_0x4425b2.length);
    for (let _0x5b6fc2 = 0; _0x5b6fc2 < _0x4425b2.length; _0x5b6fc2++) {
      _0x134098[_0x5b6fc2] = _0x4425b2.charCodeAt(_0x5b6fc2);
    }
    return _0x134098;
  }
  function _0x366d68(_0x1a68d8) {
    const _0x1d24ef = 16 - _0x1a68d8.length % 16;
    const _0x364b15 = new Uint8Array(_0x1a68d8.length + _0x1d24ef);
    _0x364b15.set(_0x1a68d8);
    _0x364b15.fill(_0x1d24ef, _0x1a68d8.length);
    return _0x364b15;
  }
  function _0x487a80(_0x3bb6dc) {
    if (!_0x3bb6dc.length || _0x3bb6dc.length % 16) {
      throw new Error("Invalid padded plaintext length.");
    }
    const _0x331f74 = _0x3bb6dc[_0x3bb6dc.length - 1];
    if (_0x331f74 < 1 || _0x331f74 > 16 || _0x331f74 > _0x3bb6dc.length) {
      throw new Error("Corrupt save: invalid PKCS7 padding.");
    }
    for (let _0x5d48d5 = _0x3bb6dc.length - _0x331f74; _0x5d48d5 < _0x3bb6dc.length; _0x5d48d5++) {
      if (_0x3bb6dc[_0x5d48d5] !== _0x331f74) {
        throw new Error("Corrupt save: inconsistent PKCS7 padding.");
      }
    }
    return _0x3bb6dc.subarray(0, _0x3bb6dc.length - _0x331f74);
  }
  function _0x446886(_0x2a4e3b) {
    if (!Number.isSafeInteger(_0x2a4e3b) || _0x2a4e3b < 0 || _0x2a4e3b > _0x34d828) {
      throw new Error("Save base64 payload exceeds the 64 MiB limit.");
    }
    const _0x831a55 = [];
    do {
      const _0x4febc4 = _0x2a4e3b % 128;
      _0x2a4e3b = Math.floor(_0x2a4e3b / 128);
      _0x831a55.push(_0x4febc4 | (_0x2a4e3b ? 128 : 0));
    } while (_0x2a4e3b);
    return _0x831a55;
  }
  function _0xa2bf25(_0x12ce99) {
    if (!_0x12ce99 || _0x12ce99.length < _0x2cc837.length + 3) {
      return false;
    }
    for (let _0x275ffc = 0; _0x275ffc < _0x2cc837.length; _0x275ffc++) {
      if (_0x12ce99[_0x275ffc] !== _0x2cc837[_0x275ffc]) {
        return false;
      }
    }
    return _0x12ce99[_0x12ce99.length - 1] === 11;
  }
  function _0x145692(_0x63b068) {
    if (!_0x63b068 || _0x63b068.length < _0x2cc837.length + 1 + 24 + 1) {
      throw new Error("Save file is too short.");
    }
    for (let _0x2fef74 = 0; _0x2fef74 < _0x2cc837.length; _0x2fef74++) {
      if (_0x63b068[_0x2fef74] !== _0x2cc837[_0x2fef74]) {
        throw new Error("Invalid save header.");
      }
    }
    const _0x234731 = _0x63b068.length - 1;
    if (_0x63b068[_0x234731] !== 11) {
      throw new Error("Missing save terminator.");
    }
    let _0x13d810 = _0x2cc837.length;
    let _0x4cff76 = 0;
    let _0x10206d = false;
    for (let _0x52cb5c = 0; _0x52cb5c < 5; _0x52cb5c++) {
      if (_0x13d810 >= _0x234731) {
        throw new Error("Truncated save length prefix.");
      }
      const _0x46fc6c = _0x63b068[_0x13d810++];
      _0x4cff76 += (_0x46fc6c & 127) * Math.pow(128, _0x52cb5c);
      if (!(_0x46fc6c & 128)) {
        _0x10206d = true;
        break;
      }
    }
    if (!_0x10206d) {
      throw new Error("Invalid save length prefix.");
    }
    if (_0x4cff76 > _0x34d828) {
      throw new Error("Save base64 payload exceeds the 64 MiB limit.");
    }
    if (_0x4cff76 !== _0x234731 - _0x13d810) {
      throw new Error("Save base64 byte count does not match its length prefix.");
    }
    if (!_0x4cff76 || _0x4cff76 % 4) {
      throw new Error("Invalid save base64 length.");
    }
    const _0x4e8259 = _0x247852.decode(_0x63b068.subarray(_0x13d810, _0x234731));
    if (/[^A-Za-z0-9+/=]/.test(_0x4e8259)) {
      throw new Error("Invalid save base64 characters.");
    }
    const _0x372d02 = _0x4e8259.indexOf("=");
    if (_0x372d02 !== -1 && (_0x372d02 < _0x4e8259.length - 2 || !/^={1,2}$/.test(_0x4e8259.slice(_0x372d02)))) {
      throw new Error("Invalid save base64 padding.");
    }
    let _0xc7f52;
    try {
      _0xc7f52 = _0x2c005c(_0x4e8259);
    } catch (_0x5ed556) {
      throw new Error("Invalid save base64 encoding.");
    }
    if (!_0xc7f52.length || _0xc7f52.length % 16) {
      throw new Error("Corrupt save: AES ciphertext is not a whole number of blocks.");
    }
    return _0x247852.decode(_0x487a80(_0x5ad7b8.ecbDecrypt(_0xc7f52, _0x3a913e)));
  }
  function _0x181455(_0x3d305b) {
    if (typeof _0x3d305b !== "string") {
      throw new Error("Save payload must serialize to a JSON string.");
    }
    if (_0x3d305b.length > _0x34d828) {
      throw new Error("Save base64 payload exceeds the 64 MiB limit.");
    }
    const _0x3acd09 = _0x1354f8.encode(_0x3d305b);
    const _0x243c52 = _0x3acd09.length + 16 - _0x3acd09.length % 16;
    if (Math.ceil(_0x243c52 / 3) * 4 > _0x34d828) {
      throw new Error("Save base64 payload exceeds the 64 MiB limit.");
    }
    const _0x21d753 = _0x5ad7b8.ecbEncrypt(_0x366d68(_0x3acd09), _0x3a913e);
    const _0x82a625 = _0x3d8b90(_0x21d753);
    if (_0x82a625.length > _0x34d828) {
      throw new Error("Save base64 payload exceeds the 64 MiB limit.");
    }
    const _0x1ef69c = _0x1354f8.encode(_0x82a625);
    const _0x1edb92 = _0x446886(_0x1ef69c.length);
    const _0x404c70 = new Uint8Array(_0x2cc837.length + _0x1edb92.length + _0x1ef69c.length + 1);
    let _0x310bc9 = 0;
    _0x404c70.set(_0x2cc837, _0x310bc9);
    _0x310bc9 += _0x2cc837.length;
    _0x404c70.set(_0x1edb92, _0x310bc9);
    _0x310bc9 += _0x1edb92.length;
    _0x404c70.set(_0x1ef69c, _0x310bc9);
    _0x310bc9 += _0x1ef69c.length;
    _0x404c70[_0x310bc9] = 11;
    return _0x404c70;
  }
  function _0x33139f() {
    const _0x4da2b3 = _0x2eed7a();
    const _0x4b932a = [];
    function _0x345a44(_0x9558ca, _0x3a238d, _0x4dbfa8) {
      if (_0x4dbfa8 > 6 || !_0x4661f2(_0x9558ca)) {
        return;
      }
      for (const _0x4d6671 in _0x9558ca.contents) {
        if (!_0x2be1d0(_0x9558ca.contents, _0x4d6671) || _0x4d6671 === "." || _0x4d6671 === "..") {
          continue;
        }
        const _0x2a24ef = _0x9558ca.contents[_0x4d6671];
        const _0x47c913 = _0x3a238d + "/" + _0x4d6671;
        if (_0x4661f2(_0x2a24ef)) {
          if (/restore_?points|backup/i.test(_0x4d6671)) {
            continue;
          }
          _0x345a44(_0x2a24ef, _0x47c913, _0x4dbfa8 + 1);
        } else if (_0x2a24ef && _0xb4c633.test(_0x4d6671)) {
          _0x4b932a.push({
            path: _0x47c913,
            node: _0x2a24ef,
            parent: _0x9558ca,
            name: _0x4d6671
          });
        }
      }
    }
    _0x345a44(_0x4da2b3, "/idbfs", 0);
    _0x4b932a.sort(function (_0x17ef7d, _0x441aaa) {
      return _0x17ef7d.name.localeCompare(_0x441aaa.name, undefined, {
        numeric: true
      });
    });
    return _0x4b932a;
  }
  function _0x102deb(_0x12c870) {
    const _0x315c5a = _0x33139f();
    if (!_0x315c5a.length) {
      throw new Error("No player-slot saves (userN.dat) found under /idbfs. Create/enter a save slot first, then retry.");
    }
    if (_0x12c870 == null || _0x12c870 === "") {
      return _0x315c5a.find(function (_0x17c118) {
        return _0x848036.test(_0x17c118.name);
      }) || _0x315c5a[0];
    }
    if (typeof _0x12c870 !== "string") {
      throw new Error("Save name/path must be a string.");
    }
    const _0x47613a = _0x12c870.replace(/\\/g, "/");
    const _0x308fbf = _0x47613a.lastIndexOf("/");
    const _0x446c31 = _0x47613a.slice(_0x308fbf + 1).toLowerCase();
    const _0x2ad1f2 = _0x308fbf >= 0 ? _0x47613a.slice(0, _0x308fbf).toLowerCase() : null;
    function _0x4632bf(_0x3cf847) {
      return _0x2ad1f2 === null || _0x3cf847.path.slice(0, _0x3cf847.path.lastIndexOf("/")).toLowerCase() === _0x2ad1f2;
    }
    let _0x4191b5 = _0x315c5a.filter(function (_0x313688) {
      return _0x4632bf(_0x313688) && _0x313688.name.toLowerCase() === _0x446c31;
    });
    if (!_0x4191b5.length && _0x848036.test(_0x446c31)) {
      const _0x455690 = _0x446c31.replace(/\.dat$/i, "");
      const _0x59887f = new RegExp("^" + _0x455690 + "_[\\d.]+\\.dat$", "i");
      _0x4191b5 = _0x315c5a.filter(function (_0x290538) {
        return _0x4632bf(_0x290538) && _0x59887f.test(_0x290538.name);
      });
    }
    if (!_0x4191b5.length) {
      throw new Error("Save '" + _0x12c870 + "' not found. Available slots:\n  " + _0x315c5a.map(function (_0x1c1c73) {
        return _0x1c1c73.path;
      }).join("\n  "));
    }
    if (new Set(_0x4191b5.map(function (_0x139a57) {
      return _0x139a57.parent;
    })).size > 1) {
      throw new Error("Save directory is ambiguous; pass a full save path.");
    }
    return _0x4191b5[0];
  }
  function _0x4c941d(_0x322214) {
    const _0xc56d11 = _0x33139f();
    const _0x31393c = Array.from(new Set(_0xc56d11.map(function (_0x51371) {
      return _0x51371.parent;
    })));
    if (_0x322214 != null && typeof _0x322214 !== "string") {
      throw new Error("Save name/path must be a string.");
    }
    const _0x89f416 = (_0x322214 || "").replace(/\\/g, "/");
    const _0x243eb2 = _0x89f416.indexOf("/") !== -1;
    if (!_0x243eb2 && _0x31393c.length > 1) {
      throw new Error("Save directory is ambiguous; pass an existing full bare-slot path.");
    }
    if (_0x243eb2) {
      const _0x16c0a9 = _0xc56d11.find(function (_0x3d9e52) {
        return _0x3d9e52.path.toLowerCase() === _0x89f416.toLowerCase();
      });
      if (_0x16c0a9) {
        if (!_0x848036.test(_0x16c0a9.name)) {
          throw new Error("Choose an existing full bare-slot path or a bare slot such as user1.dat.");
        }
        return {
          path: _0x16c0a9.path,
          name: _0x16c0a9.name,
          parent: _0x16c0a9.parent,
          node: _0x16c0a9.node,
          directoryPlan: null
        };
      }
      const _0xcc4ec1 = _0x89f416.replace(/\/+/g, "/");
      const _0x2ca688 = _0xcc4ec1.lastIndexOf("/");
      const _0x172803 = _0xcc4ec1.slice(0, _0x2ca688);
      const _0x202458 = _0xcc4ec1.slice(_0x2ca688 + 1);
      if (_0x848036.test(_0x202458) && /^user[1-4]\.dat$/i.test(_0x202458)) {
        const _0x21049b = _0xc56d11.find(function (_0x38e4c2) {
          const _0x3c830c = _0x38e4c2.path.slice(0, _0x38e4c2.path.lastIndexOf("/"));
          return _0x848036.test(_0x38e4c2.name) && _0x3c830c.toLowerCase() === _0x172803.toLowerCase();
        }) || _0xc56d11.find(function (_0x28e996) {
          const _0x2179fe = _0x28e996.path.slice(0, _0x28e996.path.lastIndexOf("/"));
          return _0x2179fe.toLowerCase() === _0x172803.toLowerCase();
        });
        if (_0x21049b) {
          const _0x28260d = _0x21049b.path.slice(0, _0x21049b.path.lastIndexOf("/"));
          const _0x7d5492 = _0x202458.toLowerCase();
          return {
            path: _0x28260d + "/" + _0x7d5492,
            name: _0x7d5492,
            parent: _0x21049b.parent,
            node: null,
            directoryPlan: null
          };
        }
      }
      throw new Error("Choose an existing full bare-slot path or a bare slot such as user1.dat.");
    }
    let _0x1229ef = _0x89f416;
    if (!_0x1229ef && _0xc56d11.length) {
      _0x1229ef = _0x102deb().name.replace(/(_[\d.]+)?\.dat$/i, ".dat");
    }
    _0x1229ef = _0x1229ef || "user1.dat";
    if (!_0x848036.test(_0x1229ef)) {
      throw new Error("Choose a bare player slot, e.g. user1.dat.");
    }
    const _0x2ccdae = _0xc56d11.find(function (_0x2706f6) {
      return _0x2706f6.name.toLowerCase() === _0x1229ef.toLowerCase();
    });
    if (_0x2ccdae) {
      return {
        path: _0x2ccdae.path,
        name: _0x2ccdae.name,
        parent: _0x2ccdae.parent,
        node: _0x2ccdae.node,
        directoryPlan: null
      };
    }
    if (!/^user[1-4]\.dat$/i.test(_0x1229ef)) {
      throw new Error("Choose user1.dat, user2.dat, user3.dat or user4.dat.");
    }
    _0x1229ef = _0x1229ef.toLowerCase();
    if (_0x31393c.length === 1) {
      const _0x2daaab = _0xc56d11[0].path.slice(0, _0xc56d11[0].path.lastIndexOf("/"));
      return {
        path: _0x2daaab + "/" + _0x1229ef,
        name: _0x1229ef,
        parent: _0x31393c[0],
        node: null,
        directoryPlan: null
      };
    }
    const _0x3bdb82 = _0x2eed7a();
    const _0x2ccee6 = Object.keys(_0x3bdb82.contents).filter(function (_0xe16bd1) {
      return _0xe16bd1 !== "." && _0xe16bd1 !== "..";
    });
    if (_0x2ccee6.length !== 1 || !/^[0-9a-f]{32}$/i.test(_0x2ccee6[0]) || !_0x4661f2(_0x3bdb82.contents[_0x2ccee6[0]])) {
      throw new Error("Save directory is ambiguous or not ready; no slot was created.");
    }
    const _0x591aaf = _0x3bdb82.contents[_0x2ccee6[0]];
    const _0x27e49e = "/idbfs/" + _0x2ccee6[0];
    const _0x34a129 = _0x591aaf.contents.default;
    if (_0x34a129 && !_0x4661f2(_0x34a129)) {
      throw new Error("Save destination is not a directory.");
    }
    return {
      path: _0x27e49e + "/default/" + _0x1229ef,
      name: _0x1229ef,
      parent: _0x34a129 || null,
      node: null,
      directoryPlan: _0x34a129 ? null : {
        parent: _0x591aaf,
        path: _0x27e49e,
        name: "default"
      }
    };
  }
  function _0x51ca75(_0x219d7c, _0x52c76f, _0x5e51af) {
    if (_0x219d7c && typeof _0x219d7c[_0x52c76f] === "function") {
      return _0x219d7c[_0x52c76f].bind(_0x219d7c);
    }
    if (_0x219d7c && _0x219d7c.FS && typeof _0x219d7c.FS[_0x5e51af] === "function") {
      return _0x219d7c.FS[_0x5e51af].bind(_0x219d7c.FS);
    }
    return null;
  }
  function _0x53720d() {
    const _0x2fa51a = [];
    function _0x2981e7(_0x1e1a2f, _0x26f7f0, _0x5c543c, _0xd69607) {
      const _0x38fa08 = _0x2fa51a.find(function (_0x454d68) {
        return _0x454d68.parent === _0x1e1a2f && _0x454d68.name === _0x26f7f0;
      });
      if (_0x38fa08) {
        return _0x38fa08;
      }
      const _0x31f3f4 = _0x2be1d0(_0x1e1a2f.contents, _0x26f7f0);
      const _0x10b9e2 = _0x31f3f4 ? _0x1e1a2f.contents[_0x26f7f0] : null;
      if (_0x31f3f4 && (!_0x10b9e2 || _0x4661f2(_0x10b9e2))) {
        throw new Error("Import target '" + _0x26f7f0 + "' is not a file.");
      }
      const _0x1f8129 = {
        existed: _0x31f3f4,
        prevContents: _0x31f3f4 ? _0x1c371(_0x10b9e2).slice() : null,
        usedBytes: _0x31f3f4 ? _0x10b9e2.usedBytes : undefined,
        timestamp: _0x31f3f4 ? _0x10b9e2.timestamp : undefined,
        isModified: _0x31f3f4 ? _0x10b9e2.isModified : undefined,
        parent: _0x1e1a2f,
        name: _0x26f7f0,
        fullPath: typeof _0x5c543c === "string" ? _0x5c543c : null,
        expectDir: Boolean(_0xd69607),
        node: _0x10b9e2,
        entryDescriptor: Object.getOwnPropertyDescriptor(_0x1e1a2f.contents, _0x26f7f0),
        descriptors: {}
      };
      if (_0x31f3f4) {
        ["contents", "usedBytes", "timestamp", "isModified"].forEach(function (_0x4a50a8) {
          _0x1f8129.descriptors[_0x4a50a8] = Object.getOwnPropertyDescriptor(_0x10b9e2, _0x4a50a8);
        });
      }
      _0x2fa51a.push(_0x1f8129);
      return _0x1f8129;
    }
    function _0x101dd5(_0xd0c5e7, _0x5b8ba2) {
      const _0x337c38 = _0xd0c5e7.descriptors[_0x5b8ba2];
      if (!_0x337c38) {
        delete _0xd0c5e7.node[_0x5b8ba2];
        return;
      }
      const _0x326a49 = Object.assign({}, _0x337c38);
      if ("value" in _0x326a49) {
        if (_0x5b8ba2 === "contents") {
          _0x326a49.value = _0x337c38.writable || _0x337c38.configurable ? _0xd0c5e7.prevContents : _0x337c38.value;
        } else {
          _0x326a49.value = _0xd0c5e7[_0x5b8ba2];
        }
      }
      Object.defineProperty(_0xd0c5e7.node, _0x5b8ba2, _0x326a49);
    }
    function _0x37a3de() {
      let _0x23bf57 = null;
      for (let _0x171bc6 = _0x2fa51a.length - 1; _0x171bc6 >= 0; _0x171bc6--) {
        const _0x16cba5 = _0x2fa51a[_0x171bc6];
        if (!_0x16cba5.existed) {
          try {
            if (_0x16cba5.fullPath && _0x2be1d0(_0x16cba5.parent.contents, _0x16cba5.name)) {
              const _0x4f67c3 = _0x42b343();
              const _0x251632 = _0x16cba5.expectDir ? _0x51ca75(_0x4f67c3, "FS_rmdir", "rmdir") : _0x51ca75(_0x4f67c3, "FS_unlink", "unlink");
              if (_0x251632) {
                try {
                  _0x251632(_0x16cba5.fullPath);
                } catch (_0x401697) {}
              }
            }
            if (_0x2be1d0(_0x16cba5.parent.contents, _0x16cba5.name)) {
              delete _0x16cba5.parent.contents[_0x16cba5.name];
            }
            try {
              const _0x1bccf4 = _0x2eed7a().mount;
              if (_0x1bccf4 && _0x16cba5.fullPath) {
                if (_0x1bccf4.__ssDirtyPaths) {
                  _0x1bccf4.__ssDirtyPaths.delete(_0x16cba5.fullPath);
                }
                if (_0x1bccf4.__ssDeletedPaths) {
                  _0x1bccf4.__ssDeletedPaths.delete(_0x16cba5.fullPath);
                }
              }
            } catch (_0xd76685) {}
          } catch (_0x1f2216) {
            if (!_0x23bf57) {
              _0x23bf57 = _0x1f2216;
            }
          }
          continue;
        }
        ["contents", "usedBytes", "timestamp", "isModified"].forEach(function (_0x3219bb) {
          try {
            _0x101dd5(_0x16cba5, _0x3219bb);
          } catch (_0x3eb641) {
            if (!_0x23bf57) {
              _0x23bf57 = _0x3eb641;
            }
          }
        });
        try {
          Object.defineProperty(_0x16cba5.parent.contents, _0x16cba5.name, _0x16cba5.entryDescriptor);
        } catch (_0x134acb) {
          if (!_0x23bf57) {
            _0x23bf57 = _0x134acb;
          }
        }
        try {
          const _0xc418f2 = _0x2eed7a().mount;
          if (_0xc418f2 && _0x16cba5.fullPath) {
            if (_0xc418f2.__ssDirtyPaths) {
              _0xc418f2.__ssDirtyPaths.delete(_0x16cba5.fullPath);
            }
            if (_0xc418f2.__ssDeletedPaths) {
              _0xc418f2.__ssDeletedPaths.delete(_0x16cba5.fullPath);
            }
          }
        } catch (_0x39f1fe) {}
      }
      if (_0x23bf57) {
        throw _0x23bf57;
      }
    }
    return {
      snapshot: _0x2981e7,
      rollback: _0x37a3de
    };
  }
  function _0x11b89d(_0x572f97, _0x20fe89, _0x20bfc1) {
    const _0x58e282 = new Blob([_0x572f97], {
      type: _0x20bfc1 || "application/octet-stream"
    });
    const _0x53ce67 = document.createElement("a");
    const _0x551872 = URL.createObjectURL(_0x58e282);
    try {
      _0x53ce67.href = _0x551872;
      _0x53ce67.download = _0x20fe89;
      (document.body || document.documentElement).appendChild(_0x53ce67);
      _0x53ce67.click();
    } finally {
      _0x53ce67.remove();
      setTimeout(function () {
        try {
          URL.revokeObjectURL(_0x551872);
        } catch (_0x552b12) {}
      }, 60000);
    }
  }
  function _0x1d018b(_0x519787) {
    return Boolean(_0x519787.mount.idbPersistState || _0x519787.mount.syncing);
  }
  function _0x33924a(_0x2a7330, _0x2d3d61) {
    const _0x2aee78 = _0x2a7330.mount;
    if (typeof _0x2aee78.type.syncfs !== "function") {
      throw new Error("IDBFS.syncfs not available on mount.type — cannot persist.");
    }
    _0x2aee78.type.syncfs(_0x2aee78, false, _0x2d3d61);
  }
  function _0xc62aa7(_0x535bc7) {
    return _0x535bc7 !== null && typeof _0x535bc7 === "object";
  }
  function _0x1c9a7a(_0x2a8233) {
    let _0x29cb51;
    if (_0x2a8233 instanceof Uint8Array || _0x2a8233 instanceof ArrayBuffer) {
      const _0x3649ba = _0x2a8233 instanceof Uint8Array ? _0x2a8233 : new Uint8Array(_0x2a8233);
      _0x29cb51 = JSON.parse(_0xa2bf25(_0x3649ba) ? _0x145692(_0x3649ba) : _0x247852.decode(_0x3649ba));
    } else if (_0xc62aa7(_0x2a8233)) {
      _0x29cb51 = _0x2a8233;
    } else if (typeof _0x2a8233 === "string") {
      try {
        _0x29cb51 = JSON.parse(_0x2a8233);
      } catch (_0x2d3ea3) {
        throw new Error("Input is not valid JSON: " + _0x2d3ea3.message);
      }
    } else {
      throw new Error("Unsupported import input type: " + typeof _0x2a8233);
    }
    if (!_0xc62aa7(_0x29cb51)) {
      throw new Error("This doesn't look like a valid save — expected a {playerData, sceneData} object.");
    }
    if (typeof _0x29cb51.data === "string" && _0x29cb51.data.length > 32) {
      let _0x1b5146 = null;
      try {
        _0x1b5146 = _0x2c005c(_0x29cb51.data);
      } catch (_0x3a45fa) {}
      if (_0x1b5146 && _0xa2bf25(_0x1b5146)) {
        console.log("[ssSave] input is a .dat wrapper — decrypting its embedded save.");
        _0x29cb51 = JSON.parse(_0x145692(_0x1b5146));
      }
    }
    if (_0xc62aa7(_0x29cb51) && _0xc62aa7(_0x29cb51.saveGameData)) {
      console.log("[ssSave] unwrapping saveGameData -> bare slot save.");
      _0x29cb51 = _0x29cb51.saveGameData;
    }
    if (_0x29cb51 === null || typeof _0x29cb51 !== "object" || _0x29cb51.playerData === null || typeof _0x29cb51.playerData !== "object") {
      throw new Error("This doesn't look like a valid save — expected a {playerData, sceneData} object (optionally wrapped in saveGameData).");
    }
    console.log("[ssSave] re-encrypting normalized player save.");
    return _0x181455(JSON.stringify(_0x29cb51));
  }
  function _0x2bd1e6(_0x4f15d4, _0x432a11, _0x36da43) {
    const _0x3c595d = typeof _0x36da43 === "function" ? _0x36da43 : null;
    const _0x135075 = performance.now();
    const _0x588a24 = [];
    let _0x56531b = false;
    let _0x516c01 = false;
    let _0x4ce95f = false;
    let _0x7db5f4 = false;
    let _0x51831e = null;
    function _0x5a0e31(_0x49dd3d, _0x29206b) {
      if (_0x516c01) {
        return;
      }
      _0x516c01 = true;
      let _0x1888b0 = _0x49dd3d ? _0x49dd3d instanceof Error ? _0x49dd3d : new Error(String(_0x49dd3d)) : null;
      try {
        if (_0x1888b0 && _0x51831e) {
          _0x51831e.rollback();
        }
      } catch (_0x3d12eb) {
        const _0x39a1da = new Error("Import failed and MEMFS rollback reported an error: " + _0x3d12eb.message);
        _0x39a1da.cause = _0x1888b0;
        _0x39a1da.rollbackError = _0x3d12eb;
        _0x1888b0 = _0x39a1da;
      } finally {
        if (_0x7db5f4) {
          window.__ssSaveImporting = Math.max(0, (Number(window.__ssSaveImporting) || 1) - 1);
          _0x7db5f4 = false;
        }
        if (_0x4ce95f) {
          _0x38f949 = false;
          _0x4ce95f = false;
        }
      }
      if (_0x1888b0) {
        console.error("[ssSave] import failed:", _0x1888b0);
      } else {
        console.log("[ssSave] ✓ flushed to IndexedDB. RELOAD the application (or return to title) to load the imported save.");
      }
      if (_0x3c595d) {
        try {
          _0x3c595d(_0x1888b0, _0x588a24.slice());
        } catch (_0x275a37) {
          console.error("[ssSave] onComplete error:", _0x275a37);
        }
      } else if (_0x1888b0 && _0x29206b) {
        throw _0x1888b0;
      }
    }
    function _0x3695db(_0xb1b59c) {
      if (_0x516c01) {
        return;
      }
      try {
        if (_0x56531b && performance.now() - _0x135075 >= _0x54c3a8) {
          throw new Error("Save filesystem remained busy for 2500 ms; import was not started.");
        }
        const _0x4bc448 = _0x2eed7a();
        if (_0x38f949 || _0x1d018b(_0x4bc448)) {
          if (!_0x3c595d) {
            throw new Error("Save filesystem is busy flushing/populating or another import is in flight. Retry when idle, or supply an onComplete callback to wait briefly.");
          }
          _0x56531b = true;
          setTimeout(function () {
            _0x3695db(false);
          }, _0x19583f);
          return;
        }
        _0x38f949 = true;
        _0x4ce95f = true;
        window.__ssSaveImporting = (Number(window.__ssSaveImporting) || 0) + 1;
        _0x7db5f4 = true;
        if (typeof _0x4bc448.mount.type.syncfs !== "function") {
          throw new Error("IDBFS.syncfs not available on mount.type — cannot persist.");
        }
        const _0x426d01 = _0x1c9a7a(_0x4f15d4);
        const _0x46061b = _0x4c941d(_0x432a11);
        const _0x3d8848 = _0x42b343();
        const _0x4a8890 = _0x51ca75(_0x3d8848, "FS_createDataFile", "createDataFile");
        if (!_0x46061b.node && !_0x4a8890) {
          throw new Error("Save filesystem cannot create a slot yet.");
        }
        _0x51831e = _0x53720d();
        if (_0x46061b.directoryPlan) {
          const _0x28f00d = _0x46061b.directoryPlan;
          const _0x34c6c3 = _0x51ca75(_0x3d8848, "FS_createPath", "createPath");
          if (!_0x34c6c3) {
            throw new Error("Save filesystem cannot create its directory yet.");
          }
          _0x51831e.snapshot(_0x28f00d.parent, _0x28f00d.name, _0x28f00d.path + "/" + _0x28f00d.name, true);
          _0x34c6c3(_0x28f00d.path, _0x28f00d.name, true, true);
          _0x46061b.parent = _0x28f00d.parent.contents[_0x28f00d.name];
          if (!_0x4661f2(_0x46061b.parent)) {
            throw new Error("Save directory creation failed.");
          }
        }
        const _0x248669 = _0x46061b.parent;
        if (!_0x4661f2(_0x248669) || !_0x848036.test(_0x46061b.name)) {
          throw new Error("Refusing to write outside a bare player slot.");
        }
        const _0x352dd0 = _0x46061b.name.replace(/\.dat$/i, "");
        const _0x585b69 = new RegExp("^" + _0x352dd0.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(_[\\d.]+)?\\.dat$", "i");
        const _0x273877 = Object.keys(_0x248669.contents).filter(function (_0x4732e6) {
          return _0x585b69.test(_0x4732e6);
        });
        if (!_0x273877.includes(_0x46061b.name)) {
          _0x273877.push(_0x46061b.name);
        }
        const _0x3dfd91 = _0x46061b.path.slice(0, _0x46061b.path.lastIndexOf("/"));
        _0x273877.forEach(function (_0x1dfb80) {
          _0x51831e.snapshot(_0x248669, _0x1dfb80, _0x3dfd91 + "/" + _0x1dfb80, false);
        });
        if (!_0x2be1d0(_0x248669.contents, _0x46061b.name)) {
          const _0x1359b3 = _0x46061b.path.slice(0, _0x46061b.path.lastIndexOf("/"));
          _0x4a8890(_0x1359b3, _0x46061b.name, _0x426d01.slice(), true, true);
        }
        const _0x3085d6 = _0x273877.map(function (_0x378e66) {
          const _0x331aef = _0x248669.contents[_0x378e66];
          if (!_0x331aef || _0x4661f2(_0x331aef)) {
            throw new Error("Save slot creation/lookup failed: " + _0x378e66);
          }
          return {
            name: _0x378e66,
            node: _0x331aef
          };
        });
        _0x3085d6.forEach(function (_0xf4ac27) {
          _0x588a24.push(_0xf4ac27.name);
        });
        _0x3085d6.forEach(function (_0x40a19c) {
          _0x40a19c.node.contents = _0x426d01.slice();
          _0x40a19c.node.usedBytes = _0x426d01.length;
          _0x40a19c.node.timestamp = Date.now();
          if (_0x40a19c.node.mount) {
            _0x40a19c.node.isModified = true;
          }
          if (_0x4bc448.mount && _0x4bc448.mount.type && typeof _0x4bc448.mount.type.__ssNoteDirty === "function") {
            _0x4bc448.mount.type.__ssNoteDirty(_0x4bc448.mount, _0x3dfd91 + "/" + _0x40a19c.name);
          }
          console.log("[ssSave] wrote " + _0x426d01.length + " bytes -> " + _0x40a19c.name);
        });
        _0x33924a(_0x4bc448, function (_0x14748c) {
          _0x5a0e31(_0x14748c || null, false);
        });
      } catch (_0x3f2799) {
        if (_0x516c01) {
          throw _0x3f2799;
        }
        _0x5a0e31(_0x3f2799, _0xb1b59c);
      }
    }
    _0x3695db(true);
    return _0x588a24;
  }
  window.ssSave = {
    list: function () {
      const _0x3216c1 = _0x33139f();
      if (!_0x3216c1.length) {
        console.log("[ssSave] no .dat files found under /idbfs");
        return [];
      }
      console.log("[ssSave] found " + _0x3216c1.length + " file(s):");
      _0x3216c1.forEach(function (_0x283a7d) {
        console.log("   " + _0x283a7d.path + "   (" + _0x1c371(_0x283a7d.node).length + " bytes)");
      });
      return _0x3216c1.map(function (_0x302ce6) {
        return _0x302ce6.path;
      });
    },
    read: function (_0x4c0505) {
      const _0x562f2a = _0x102deb(_0x4c0505);
      const _0x39c095 = _0x145692(_0x1c371(_0x562f2a.node));
      console.log("[ssSave] decoded " + _0x562f2a.path + " (" + _0x39c095.length + " chars). Preview:");
      console.log(_0x39c095.slice(0, 300) + (_0x39c095.length > 300 ? " …" : ""));
      return _0x39c095;
    },
    readRaw: function (_0x2fd319) {
      const _0xc878cc = _0x102deb(_0x2fd319);
      return {
        name: _0xc878cc.name,
        path: _0xc878cc.path,
        bytes: _0x1c371(_0xc878cc.node).slice()
      };
    },
    download: function (_0x1d90ff) {
      const _0x18373c = _0x102deb(_0x1d90ff);
      const _0x1dd37c = _0x145692(_0x1c371(_0x18373c.node));
      const _0x41999b = _0x18373c.name.replace(/\.dat$/i, "");
      _0x11b89d(_0x1dd37c, _0x41999b + ".json", "application/json");
      console.log("[ssSave] downloaded " + _0x41999b + ".json (" + _0x1dd37c.length + " chars) from " + _0x18373c.path);
      return _0x1dd37c;
    },
    downloadRaw: function (_0x2a998b) {
      const _0x4f9e4b = _0x102deb(_0x2a998b);
      _0x11b89d(_0x1c371(_0x4f9e4b.node).slice(), _0x4f9e4b.name + ".bak", "application/octet-stream");
      console.log("[ssSave] backed up raw " + _0x4f9e4b.path + " -> " + _0x4f9e4b.name + ".bak");
    },
    import: _0x2bd1e6
  };
  const _0x9a3d17 = "ABSENT";
  function _0x5d33bd(_0x41edda, _0x1c98c9) {
    if (!_0x41edda || typeof _0x41edda !== "object" || !_0x2be1d0(_0x41edda, _0x1c98c9)) {
      return _0x9a3d17;
    }
    const _0xa76213 = _0x41edda[_0x1c98c9];
    if (typeof _0xa76213 === "boolean" || typeof _0xa76213 === "number") {
      return _0xa76213;
    } else {
      return "TYPE_MISMATCH";
    }
  }
  window.ssUiState = function (_0xb1bdbb) {
    if (_0xb1bdbb !== undefined && typeof _0xb1bdbb !== "string") {
      return {
        ok: false,
        code: "NOT_STRING"
      };
    }
    try {
      _0x2eed7a();
    } catch (_0x39eefe) {
      return {
        ok: false,
        code: "NO_BRIDGE"
      };
    }
    let _0x443946;
    try {
      _0x443946 = _0x102deb(_0xb1bdbb);
    } catch (_0x604ce7) {
      return {
        ok: false,
        code: "NO_SLOT"
      };
    }
    let _0x12e2f6;
    try {
      _0x12e2f6 = _0x145692(_0x1c371(_0x443946.node));
    } catch (_0x5cb364) {
      return {
        ok: false,
        code: "DECODE_FAIL"
      };
    }
    if (typeof _0x12e2f6 !== "string" || _0x12e2f6.length > 15000000) {
      return {
        ok: false,
        code: "OVERSIZED"
      };
    }
    let _0x15fbc0;
    try {
      _0x15fbc0 = JSON.parse(_0x12e2f6);
    } catch (_0x15acc3) {
      return {
        ok: false,
        code: "PARSE_FAIL"
      };
    }
    if (!_0xc62aa7(_0x15fbc0) || !_0xc62aa7(_0x15fbc0.playerData)) {
      return {
        ok: false,
        code: "NO_PLAYERDATA"
      };
    }
    const _0x557e99 = _0x15fbc0.playerData;
    return {
      ok: true,
      slot: _0x443946.name,
      hasDash: _0x5d33bd(_0x557e99, "hasDash"),
      seenDash: _0x5d33bd(_0x557e99, "HasSeenDash"),
      nails: _0x5d33bd(_0x557e99, "nailUpgrades"),
      hearts: _0x5d33bd(_0x557e99, "heartPieces"),
      maxHearts: _0x5d33bd(_0x557e99, "maxHealthBase")
    };
  };
  console.log("%c[ssSave] ready. Task 956 (serialized imports, MEMFS rollback, slot-safe)", "color:#0f0;font-weight:bold");
  console.log("  ssSave.list()                 — show save files");
  console.log("  ssSave.download()             — export first save as .json");
  console.log("  ssSave.read('user1.dat')       — print decrypted JSON");
  console.log("  ssSave.readRaw('user1.dat')    — copy encrypted bytes without decrypting");
  console.log("  ssSave.import(input, slot, cb) — normalize, encrypt, write and flush");
})();