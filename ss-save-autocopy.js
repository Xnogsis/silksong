
(function () {
  'use strict';

  const _0x1d20d7 = typeof WorkerGlobalScope !== "undefined" && self instanceof WorkerGlobalScope;
  if (!_0x1d20d7) {
    if (window.__ssAutoCopyInstalled) {
      return;
    }
    window.__ssAutoCopyInstalled = true;
  }
  const _0x4c7b87 = [0, 1, 0, 0, 0, 255, 255, 255, 255, 1, 0, 0, 0, 0, 0, 0, 0, 6, 1, 0, 0, 0];
  const _0x55a3e2 = /^user(\d+)(?:_[\d.]+)?\.dat$/i;
  const _0x6ddbc1 = /^(?:NODEL)?restoreData(\d+)\.dat$/i;
  const _0x44089e = 800;
  const _0x2291c8 = 5000;
  const _0x1b8632 = 67108864;
  const _0x5dc0dd = 20;
  const _0x44c8e7 = "1.0.29315";
  const _0x4992c5 = new TextEncoder();
  const _0x3e505c = new TextDecoder("utf-8", {
    fatal: true
  });
  const _0x42eb3f = function () {
    const _0x532390 = new Uint8Array(256);
    const _0x7f1066 = new Uint8Array(256);
    const _0x2da0c6 = [1, 2, 4, 8, 16, 32, 64, 128, 27, 54, 108, 216, 171, 77];
    (function _0x23b4cb() {
      let _0x4f67e7 = 1;
      let _0x47da92 = 1;
      do {
        _0x4f67e7 = _0x4f67e7 ^ _0x4f67e7 << 1 ^ (_0x4f67e7 & 128 ? 283 : 0);
        _0x4f67e7 &= 255;
        _0x47da92 ^= _0x47da92 << 1;
        _0x47da92 ^= _0x47da92 << 2;
        _0x47da92 ^= _0x47da92 << 4;
        _0x47da92 &= 255;
        if (_0x47da92 & 128) {
          _0x47da92 ^= 9;
        }
        _0x47da92 &= 255;
        const _0x2a474b = _0x47da92 ^ (_0x47da92 << 1 | _0x47da92 >> 7) & 255 ^ (_0x47da92 << 2 | _0x47da92 >> 6) & 255 ^ (_0x47da92 << 3 | _0x47da92 >> 5) & 255 ^ (_0x47da92 << 4 | _0x47da92 >> 4) & 255;
        const _0x4cacb4 = (_0x2a474b ^ 99) & 255;
        _0x532390[_0x4f67e7] = _0x4cacb4;
        _0x7f1066[_0x4cacb4] = _0x4f67e7;
      } while (_0x4f67e7 !== 1);
      _0x532390[0] = 99;
      _0x7f1066[99] = 0;
    })();
    function _0x203bbe(_0x248ccf) {
      return (_0x248ccf << 1 ^ (_0x248ccf & 128 ? 27 : 0)) & 255;
    }
    function _0x377e4f(_0x163fb7, _0x68f678) {
      let _0x1e5835 = 0;
      for (let _0x3f7175 = 0; _0x3f7175 < 8; _0x3f7175++) {
        if (_0x68f678 & 1) {
          _0x1e5835 ^= _0x163fb7;
        }
        const _0x374c73 = _0x163fb7 & 128;
        _0x163fb7 = _0x163fb7 << 1 & 255;
        if (_0x374c73) {
          _0x163fb7 ^= 27;
        }
        _0x68f678 >>= 1;
      }
      return _0x1e5835 & 255;
    }
    function _0x516c1b(_0x5f59ae) {
      const _0xbf1e70 = new Array(60);
      for (let _0x19b1e2 = 0; _0x19b1e2 < 8; _0x19b1e2++) {
        _0xbf1e70[_0x19b1e2] = _0x5f59ae[_0x19b1e2 * 4] << 24 | _0x5f59ae[_0x19b1e2 * 4 + 1] << 16 | _0x5f59ae[_0x19b1e2 * 4 + 2] << 8 | _0x5f59ae[_0x19b1e2 * 4 + 3];
      }
      for (let _0xf4ac7 = 8; _0xf4ac7 < 60; _0xf4ac7++) {
        let _0x441abb = _0xbf1e70[_0xf4ac7 - 1];
        if (_0xf4ac7 % 8 === 0) {
          _0x441abb = (_0x441abb << 8 | _0x441abb >>> 24) >>> 0;
          _0x441abb = _0x532390[_0x441abb >>> 24 & 255] << 24 ^ _0x532390[_0x441abb >>> 16 & 255] << 16 ^ _0x532390[_0x441abb >>> 8 & 255] << 8 ^ _0x532390[_0x441abb & 255];
          _0x441abb ^= _0x2da0c6[_0xf4ac7 / 8 - 1] << 24;
        } else if (_0xf4ac7 % 8 === 4) {
          _0x441abb = _0x532390[_0x441abb >>> 24 & 255] << 24 ^ _0x532390[_0x441abb >>> 16 & 255] << 16 ^ _0x532390[_0x441abb >>> 8 & 255] << 8 ^ _0x532390[_0x441abb & 255];
        }
        _0xbf1e70[_0xf4ac7] = (_0xbf1e70[_0xf4ac7 - 8] ^ _0x441abb) >>> 0;
      }
      return _0xbf1e70;
    }
    function _0x21c586(_0x5cceb5, _0x2d9c11, _0x275cd7) {
      for (let _0x31d51f = 0; _0x31d51f < 4; _0x31d51f++) {
        const _0x3372db = _0x2d9c11[_0x275cd7 * 4 + _0x31d51f];
        _0x5cceb5[_0x31d51f] ^= _0x3372db >>> 24 & 255;
        _0x5cceb5[4 + _0x31d51f] ^= _0x3372db >>> 16 & 255;
        _0x5cceb5[8 + _0x31d51f] ^= _0x3372db >>> 8 & 255;
        _0x5cceb5[12 + _0x31d51f] ^= _0x3372db & 255;
      }
    }
    function _0xeb858b(_0x2b40a6) {
      let _0x3adfb;
      _0x3adfb = _0x2b40a6[4];
      _0x2b40a6[4] = _0x2b40a6[5];
      _0x2b40a6[5] = _0x2b40a6[6];
      _0x2b40a6[6] = _0x2b40a6[7];
      _0x2b40a6[7] = _0x3adfb;
      _0x3adfb = _0x2b40a6[8];
      _0x2b40a6[8] = _0x2b40a6[10];
      _0x2b40a6[10] = _0x3adfb;
      _0x3adfb = _0x2b40a6[9];
      _0x2b40a6[9] = _0x2b40a6[11];
      _0x2b40a6[11] = _0x3adfb;
      _0x3adfb = _0x2b40a6[15];
      _0x2b40a6[15] = _0x2b40a6[14];
      _0x2b40a6[14] = _0x2b40a6[13];
      _0x2b40a6[13] = _0x2b40a6[12];
      _0x2b40a6[12] = _0x3adfb;
    }
    function _0x2ecf48(_0x5d1c0a) {
      let _0x149d8f;
      _0x149d8f = _0x5d1c0a[7];
      _0x5d1c0a[7] = _0x5d1c0a[6];
      _0x5d1c0a[6] = _0x5d1c0a[5];
      _0x5d1c0a[5] = _0x5d1c0a[4];
      _0x5d1c0a[4] = _0x149d8f;
      _0x149d8f = _0x5d1c0a[8];
      _0x5d1c0a[8] = _0x5d1c0a[10];
      _0x5d1c0a[10] = _0x149d8f;
      _0x149d8f = _0x5d1c0a[9];
      _0x5d1c0a[9] = _0x5d1c0a[11];
      _0x5d1c0a[11] = _0x149d8f;
      _0x149d8f = _0x5d1c0a[12];
      _0x5d1c0a[12] = _0x5d1c0a[13];
      _0x5d1c0a[13] = _0x5d1c0a[14];
      _0x5d1c0a[14] = _0x5d1c0a[15];
      _0x5d1c0a[15] = _0x149d8f;
    }
    function _0x9c9c67(_0x101847) {
      for (let _0x2f9c5d = 0; _0x2f9c5d < 4; _0x2f9c5d++) {
        const _0x4ed928 = _0x101847[_0x2f9c5d];
        const _0x5a7573 = _0x101847[4 + _0x2f9c5d];
        const _0x23f63b = _0x101847[8 + _0x2f9c5d];
        const _0x26e10d = _0x101847[12 + _0x2f9c5d];
        _0x101847[_0x2f9c5d] = _0x203bbe(_0x4ed928) ^ (_0x203bbe(_0x5a7573) ^ _0x5a7573) ^ _0x23f63b ^ _0x26e10d;
        _0x101847[4 + _0x2f9c5d] = _0x4ed928 ^ _0x203bbe(_0x5a7573) ^ (_0x203bbe(_0x23f63b) ^ _0x23f63b) ^ _0x26e10d;
        _0x101847[8 + _0x2f9c5d] = _0x4ed928 ^ _0x5a7573 ^ _0x203bbe(_0x23f63b) ^ (_0x203bbe(_0x26e10d) ^ _0x26e10d);
        _0x101847[12 + _0x2f9c5d] = _0x203bbe(_0x4ed928) ^ _0x4ed928 ^ _0x5a7573 ^ _0x23f63b ^ _0x203bbe(_0x26e10d);
      }
    }
    function _0x390e2e(_0xd0ecbf) {
      for (let _0x31bc42 = 0; _0x31bc42 < 4; _0x31bc42++) {
        const _0x3aefff = _0xd0ecbf[_0x31bc42];
        const _0xfbd7e = _0xd0ecbf[4 + _0x31bc42];
        const _0x516413 = _0xd0ecbf[8 + _0x31bc42];
        const _0x2c9fd5 = _0xd0ecbf[12 + _0x31bc42];
        _0xd0ecbf[_0x31bc42] = _0x377e4f(_0x3aefff, 14) ^ _0x377e4f(_0xfbd7e, 11) ^ _0x377e4f(_0x516413, 13) ^ _0x377e4f(_0x2c9fd5, 9);
        _0xd0ecbf[4 + _0x31bc42] = _0x377e4f(_0x3aefff, 9) ^ _0x377e4f(_0xfbd7e, 14) ^ _0x377e4f(_0x516413, 11) ^ _0x377e4f(_0x2c9fd5, 13);
        _0xd0ecbf[8 + _0x31bc42] = _0x377e4f(_0x3aefff, 13) ^ _0x377e4f(_0xfbd7e, 9) ^ _0x377e4f(_0x516413, 14) ^ _0x377e4f(_0x2c9fd5, 11);
        _0xd0ecbf[12 + _0x31bc42] = _0x377e4f(_0x3aefff, 11) ^ _0x377e4f(_0xfbd7e, 13) ^ _0x377e4f(_0x516413, 9) ^ _0x377e4f(_0x2c9fd5, 14);
      }
    }
    function _0x147fef(_0x4582fb, _0x230289) {
      const _0x355e6a = new Uint8Array(16);
      for (let _0x36b419 = 0; _0x36b419 < 16; _0x36b419++) {
        _0x355e6a[_0x36b419 % 4 * 4 + Math.floor(_0x36b419 / 4)] = _0x4582fb[_0x36b419];
      }
      _0x21c586(_0x355e6a, _0x230289, 0);
      for (let _0xa97e6d = 1; _0xa97e6d < 14; _0xa97e6d++) {
        for (let _0x2b54fc = 0; _0x2b54fc < 16; _0x2b54fc++) {
          _0x355e6a[_0x2b54fc] = _0x532390[_0x355e6a[_0x2b54fc]];
        }
        _0xeb858b(_0x355e6a);
        _0x9c9c67(_0x355e6a);
        _0x21c586(_0x355e6a, _0x230289, _0xa97e6d);
      }
      for (let _0x2b9e42 = 0; _0x2b9e42 < 16; _0x2b9e42++) {
        _0x355e6a[_0x2b9e42] = _0x532390[_0x355e6a[_0x2b9e42]];
      }
      _0xeb858b(_0x355e6a);
      _0x21c586(_0x355e6a, _0x230289, 14);
      const _0x41622c = new Uint8Array(16);
      for (let _0xb86f0e = 0; _0xb86f0e < 16; _0xb86f0e++) {
        _0x41622c[_0xb86f0e] = _0x355e6a[_0xb86f0e % 4 * 4 + Math.floor(_0xb86f0e / 4)];
      }
      return _0x41622c;
    }
    function _0x448a9d(_0x2fe485, _0x259776) {
      const _0x3bde03 = new Uint8Array(16);
      for (let _0x18f65c = 0; _0x18f65c < 16; _0x18f65c++) {
        _0x3bde03[_0x18f65c % 4 * 4 + Math.floor(_0x18f65c / 4)] = _0x2fe485[_0x18f65c];
      }
      _0x21c586(_0x3bde03, _0x259776, 14);
      for (let _0x1a5a50 = 13; _0x1a5a50 >= 1; _0x1a5a50--) {
        _0x2ecf48(_0x3bde03);
        for (let _0x1d1a5a = 0; _0x1d1a5a < 16; _0x1d1a5a++) {
          _0x3bde03[_0x1d1a5a] = _0x7f1066[_0x3bde03[_0x1d1a5a]];
        }
        _0x21c586(_0x3bde03, _0x259776, _0x1a5a50);
        _0x390e2e(_0x3bde03);
      }
      _0x2ecf48(_0x3bde03);
      for (let _0x26b420 = 0; _0x26b420 < 16; _0x26b420++) {
        _0x3bde03[_0x26b420] = _0x7f1066[_0x3bde03[_0x26b420]];
      }
      _0x21c586(_0x3bde03, _0x259776, 0);
      const _0x2ea65b = new Uint8Array(16);
      for (let _0xfddd77 = 0; _0xfddd77 < 16; _0xfddd77++) {
        _0x2ea65b[_0xfddd77] = _0x3bde03[_0xfddd77 % 4 * 4 + Math.floor(_0xfddd77 / 4)];
      }
      return _0x2ea65b;
    }
    return {
      ecbEncrypt: function (_0x1168a2, _0x5a5f33) {
        if (!_0x1168a2.length || _0x1168a2.length % 16) {
          throw new Error("Invalid AES block length.");
        }
        const _0x2fb898 = _0x516c1b(_0x5a5f33);
        const _0x197dfd = new Uint8Array(_0x1168a2.length);
        for (let _0x434dc9 = 0; _0x434dc9 < _0x1168a2.length; _0x434dc9 += 16) {
          _0x197dfd.set(_0x147fef(_0x1168a2.subarray(_0x434dc9, _0x434dc9 + 16), _0x2fb898), _0x434dc9);
        }
        return _0x197dfd;
      },
      ecbDecrypt: function (_0x867cb9, _0x5295f8) {
        if (!_0x867cb9.length || _0x867cb9.length % 16) {
          throw new Error("Invalid AES ciphertext length.");
        }
        const _0x26495e = _0x516c1b(_0x5295f8);
        const _0x310c29 = new Uint8Array(_0x867cb9.length);
        for (let _0x25795e = 0; _0x25795e < _0x867cb9.length; _0x25795e += 16) {
          _0x310c29.set(_0x448a9d(_0x867cb9.subarray(_0x25795e, _0x25795e + 16), _0x26495e), _0x25795e);
        }
        return _0x310c29;
      }
    };
  }();
  const _0x4427fc = _0x4992c5.encode("UKu52ePUBwetZ9wNX88o54dnfKRu0T1l");
  function _0x2235fd(_0x1b9d18) {
    const _0x3b8419 = atob(_0x1b9d18);
    const _0x288cfa = new Uint8Array(_0x3b8419.length);
    for (let _0x4dc0a7 = 0; _0x4dc0a7 < _0x3b8419.length; _0x4dc0a7++) {
      _0x288cfa[_0x4dc0a7] = _0x3b8419.charCodeAt(_0x4dc0a7);
    }
    return _0x288cfa;
  }
  function _0x8c1707(_0x540bd0) {
    const _0xbb96f3 = [];
    for (let _0x39fe30 = 0; _0x39fe30 < _0x540bd0.length; _0x39fe30 += 32768) {
      _0xbb96f3.push(String.fromCharCode.apply(null, _0x540bd0.subarray(_0x39fe30, _0x39fe30 + 32768)));
    }
    return btoa(_0xbb96f3.join(""));
  }
  function _0x15a790(_0x46462d) {
    const _0x2949f0 = 16 - _0x46462d.length % 16;
    const _0x390641 = new Uint8Array(_0x46462d.length + _0x2949f0);
    _0x390641.set(_0x46462d);
    _0x390641.fill(_0x2949f0, _0x46462d.length);
    return _0x390641;
  }
  function _0x3cc834(_0x5dab78) {
    if (!_0x5dab78.length || _0x5dab78.length % 16) {
      throw new Error("Invalid padded plaintext length.");
    }
    const _0x3ea0ce = _0x5dab78[_0x5dab78.length - 1];
    if (_0x3ea0ce < 1 || _0x3ea0ce > 16 || _0x3ea0ce > _0x5dab78.length) {
      throw new Error("Invalid PKCS7 padding.");
    }
    for (let _0x29d7ed = _0x5dab78.length - _0x3ea0ce; _0x29d7ed < _0x5dab78.length; _0x29d7ed++) {
      if (_0x5dab78[_0x29d7ed] !== _0x3ea0ce) {
        throw new Error("Inconsistent PKCS7 padding.");
      }
    }
    return _0x5dab78.subarray(0, _0x5dab78.length - _0x3ea0ce);
  }
  function _0x292467(_0x1c47f0) {
    const _0x1d330b = [];
    let _0x128a04 = _0x1c47f0 >>> 0;
    do {
      const _0x21e92f = _0x128a04 & 127;
      _0x128a04 >>>= 7;
      _0x1d330b.push(_0x21e92f | (_0x128a04 ? 128 : 0));
    } while (_0x128a04);
    return _0x1d330b;
  }
  function _0x38e571(_0x53ebeb) {
    if (!_0x53ebeb || _0x53ebeb.length < _0x4c7b87.length + 1 + 24 + 1 || _0x53ebeb[_0x53ebeb.length - 1] !== 11) {
      return false;
    }
    for (let _0x5a7838 = 0; _0x5a7838 < _0x4c7b87.length; _0x5a7838++) {
      if (_0x53ebeb[_0x5a7838] !== _0x4c7b87[_0x5a7838]) {
        return false;
      }
    }
    return true;
  }
  function _0x118372(_0x2471b0) {
    try {
      if (!_0x38e571(_0x2471b0)) {
        return null;
      }
      const _0xb76f03 = _0x2471b0.length - 1;
      let _0x54e7ac = _0x4c7b87.length;
      let _0x6939ca = 0;
      let _0x25323d = false;
      for (let _0x5e41b5 = 0; _0x5e41b5 < 5; _0x5e41b5++) {
        if (_0x54e7ac >= _0xb76f03) {
          return null;
        }
        const _0x4065c3 = _0x2471b0[_0x54e7ac++];
        _0x6939ca += (_0x4065c3 & 127) * Math.pow(128, _0x5e41b5);
        if (!(_0x4065c3 & 128)) {
          _0x25323d = true;
          break;
        }
      }
      if (!_0x25323d || !_0x6939ca || _0x6939ca > _0x1b8632 || _0x6939ca !== _0xb76f03 - _0x54e7ac || _0x6939ca % 4) {
        return null;
      }
      const _0x1ae1b4 = _0x3e505c.decode(_0x2471b0.subarray(_0x54e7ac, _0xb76f03));
      if (/[^A-Za-z0-9+/=]/.test(_0x1ae1b4)) {
        return null;
      }
      const _0x393804 = _0x2235fd(_0x1ae1b4);
      if (!_0x393804.length || _0x393804.length % 16) {
        return null;
      }
      return _0x3e505c.decode(_0x3cc834(_0x42eb3f.ecbDecrypt(_0x393804, _0x4427fc)));
    } catch (_0x164d09) {
      return null;
    }
  }
  function _0x441b47(_0x4585fd) {
    const _0x5b13fc = _0x4992c5.encode(_0x4585fd);
    const _0xe180a4 = _0x42eb3f.ecbEncrypt(_0x15a790(_0x5b13fc), _0x4427fc);
    const _0x58cb11 = _0x4992c5.encode(_0x8c1707(_0xe180a4));
    const _0x152833 = _0x292467(_0x58cb11.length);
    const _0xe21e08 = new Uint8Array(_0x4c7b87.length + _0x152833.length + _0x58cb11.length + 1);
    _0xe21e08.set(_0x4c7b87, 0);
    _0xe21e08.set(_0x152833, _0x4c7b87.length);
    _0xe21e08.set(_0x58cb11, _0x4c7b87.length + _0x152833.length);
    _0xe21e08[_0xe21e08.length - 1] = 11;
    return _0xe21e08;
  }
  function _0x4db650(_0x2f0e8d) {
    const _0x49e91d = new Date(Number.isFinite(_0x2f0e8d) ? _0x2f0e8d : Date.now());
    const _0x7d572e = String(_0x49e91d.getFullYear());
    const _0x5136a7 = String(_0x49e91d.getMonth() + 1).padStart(2, "0");
    const _0x55b46a = String(_0x49e91d.getDate()).padStart(2, "0");
    const _0x57f573 = String(_0x49e91d.getHours()).padStart(2, "0");
    const _0x10e0a6 = String(_0x49e91d.getMinutes()).padStart(2, "0");
    return {
      dateOnly: _0x7d572e + "/" + _0x5136a7 + "/" + _0x55b46a,
      dateTime: _0x7d572e + "/" + _0x5136a7 + "/" + _0x55b46a + " " + _0x57f573 + ":" + _0x10e0a6
    };
  }
  function _0x55f283(_0x405010, _0x4e3558, _0x1956eb) {
    const _0x1fa416 = _0x118372(_0x405010);
    if (!_0x1fa416) {
      return null;
    }
    let _0x539e01;
    try {
      _0x539e01 = JSON.parse(_0x1fa416);
    } catch (_0xb0b93c) {
      return null;
    }
    if (!_0x539e01 || typeof _0x539e01 !== "object" || !_0x539e01.playerData || typeof _0x539e01.playerData !== "object") {
      return null;
    }
    const _0x138163 = _0x539e01.playerData;
    const _0x5d3724 = typeof _0x138163.version === "string" && _0x138163.version.trim() ? _0x138163.version.trim() : _0x44c8e7;
    const _0x587279 = _0x4db650(_0x1956eb);
    const _0x24b282 = {
      saveGameData: {
        playerData: _0x138163,
        sceneData: _0x539e01.sceneData && typeof _0x539e01.sceneData === "object" ? _0x539e01.sceneData : {}
      },
      date: _0x587279.dateOnly,
      version: _0x5d3724,
      autoSaveName: 0
    };
    const _0x2bb488 = _0x441b47(JSON.stringify(_0x24b282));
    const _0x4282e8 = {
      data: _0x8c1707(_0x2bb488),
      date: _0x587279.dateOnly,
      version: _0x5d3724,
      number: Number.isFinite(_0x4e3558) && _0x4e3558 > 0 ? Math.floor(_0x4e3558) : 1,
      identifier: "NONE"
    };
    const _0x3ffe32 = _0x441b47(JSON.stringify(_0x4282e8));
    return {
      wrapperBytes: _0x3ffe32,
      scene: typeof _0x138163.respawnScene === "string" ? _0x138163.respawnScene : null,
      version: _0x5d3724
    };
  }
  if (_0x1d20d7) {
    self.addEventListener("message", function (_0x53c2a9) {
      const _0x44a2a6 = _0x53c2a9.data || {};
      const _0x2b0329 = _0x55f283(_0x44a2a6.bytes, _0x44a2a6.number, _0x44a2a6.timestampMs);
      if (_0x2b0329 && _0x2b0329.wrapperBytes) {
        self.postMessage(_0x2b0329, [_0x2b0329.wrapperBytes.buffer]);
      } else {
        self.postMessage(null);
      }
    });
    return;
  }
  const _0xdfdfca = document.currentScript?.src;
  let _0x990f0b = null;
  let _0x2a9954 = !_0xdfdfca || typeof Worker !== "function";
  function _0x189fe0(_0x1c3898, _0x5734ef, _0x5b564c, _0x457b83 = true) {
    if (_0x2a9954) {
      return Promise.resolve(_0x55f283(_0x1c3898, _0x5734ef, _0x5b564c));
    }
    return new Promise(function (_0x4c7bfb) {
      let _0x1e9753 = false;
      const _0x40f4cb = setTimeout(function () {
        if (!_0x81fdb7()) {
          return;
        }
        _0x990f0b?.terminate();
        _0x990f0b = null;
        _0x4c7bfb(_0x457b83 ? _0x189fe0(_0x1c3898, _0x5734ef, _0x5b564c, false) : null);
      }, _0x2291c8);
      function _0x81fdb7() {
        if (_0x1e9753) {
          return false;
        }
        _0x1e9753 = true;
        clearTimeout(_0x40f4cb);
        if (_0x990f0b) {
          _0x990f0b.onerror = null;
          _0x990f0b.onmessageerror = null;
          _0x990f0b.onmessage = null;
        }
        return true;
      }
      function _0x52b344(_0x27da81) {
        _0x27da81?.preventDefault();
        if (!_0x81fdb7()) {
          return;
        }
        _0x990f0b?.terminate();
        _0x990f0b = null;
        _0x2a9954 = true;
        _0x4c7bfb(_0x55f283(_0x1c3898, _0x5734ef, _0x5b564c));
      }
      try {
        if (!_0x990f0b) {
          _0x990f0b = new Worker(_0xdfdfca);
        }
        _0x990f0b.onerror = _0x52b344;
        _0x990f0b.onmessageerror = _0x52b344;
        _0x990f0b.onmessage = function (_0x19b91b) {
          if (_0x81fdb7()) {
            _0x4c7bfb(_0x19b91b.data);
          }
        };
        const _0x490f12 = _0x1c3898.slice();
        _0x990f0b.postMessage({
          bytes: _0x490f12,
          number: _0x5734ef,
          timestampMs: _0x5b564c
        }, [_0x490f12.buffer]);
      } catch (_0x4a7208) {
        _0x52b344();
      }
    });
  }
  function _0x293065(_0x2f5229) {
    const _0x339be6 = _0x2f5229 && _0x2f5229.contents;
    const _0xb44102 = _0x339be6 ?? _0x2f5229;
    if (_0xb44102 instanceof Uint8Array) {
      return _0xb44102;
    }
    if (_0xb44102 instanceof ArrayBuffer) {
      return new Uint8Array(_0xb44102);
    }
    if (ArrayBuffer.isView(_0xb44102)) {
      return new Uint8Array(_0xb44102.buffer, _0xb44102.byteOffset, _0xb44102.byteLength);
    }
    return null;
  }
  function _0x80e45c(_0x3ebd9a) {
    if (typeof _0x3ebd9a !== "string") {
      return null;
    }
    const _0x5849e0 = _0x3ebd9a.split("/").pop();
    const _0xd9a188 = _0x55a3e2.exec(_0x5849e0);
    if (!_0xd9a188) {
      return null;
    }
    const _0x39ddb7 = parseInt(_0xd9a188[1], 10);
    if (!Number.isFinite(_0x39ddb7) || _0x39ddb7 < 1 || _0x39ddb7 > 4) {
      return null;
    }
    const _0x4398a2 = _0x3ebd9a.slice(0, _0x3ebd9a.lastIndexOf("/"));
    return {
      name: _0x5849e0,
      base: "user" + _0x39ddb7,
      slotNum: _0x39ddb7,
      dir: _0x4398a2
    };
  }
  function _0x1ab468(_0x51e29c) {
    let _0x63f7c2 = 2166136261;
    for (let _0x46b7b6 = 0; _0x46b7b6 < _0x51e29c.length; _0x46b7b6++) {
      _0x63f7c2 = Math.imul(_0x63f7c2 ^ _0x51e29c[_0x46b7b6], 16777619);
    }
    return (_0x63f7c2 >>> 0).toString(16);
  }
  function _0x22d8d2(_0x3578d3, _0x7faf84) {
    if (!_0x3578d3 || !_0x7faf84 || _0x3578d3.length !== _0x7faf84.length) {
      return false;
    }
    for (let _0x23af67 = 0; _0x23af67 < _0x3578d3.length; _0x23af67++) {
      if (_0x3578d3[_0x23af67] !== _0x7faf84[_0x23af67]) {
        return false;
      }
    }
    return true;
  }
  const _0x3fb973 = function (_0x447064, _0x28052f) {
    return Object.prototype.hasOwnProperty.call(_0x447064, _0x28052f);
  };
  function _0x20d8ba(_0x2c2dab) {
    return Boolean(_0x2c2dab && _0x2c2dab.contents != null && typeof _0x2c2dab.contents === "object" && !ArrayBuffer.isView(_0x2c2dab.contents) && !(_0x2c2dab.contents instanceof ArrayBuffer) && !Array.isArray(_0x2c2dab.contents));
  }
  function _0x1e49f2(_0x2eeac6, _0x417232, _0x3cd8a3) {
    if (_0x2eeac6 && typeof _0x2eeac6[_0x417232] === "function") {
      return _0x2eeac6[_0x417232].bind(_0x2eeac6);
    }
    if (_0x2eeac6 && _0x2eeac6.FS && typeof _0x2eeac6.FS[_0x3cd8a3] === "function") {
      return _0x2eeac6.FS[_0x3cd8a3].bind(_0x2eeac6.FS);
    }
    return null;
  }
  function _0x26435b() {
    const _0x44af30 = window.unityInstance && window.unityInstance.Module || window.Module;
    const _0x38b8e2 = _0x44af30 && _0x44af30.__unityIdbfsMount;
    if (!_0x38b8e2 || !_0x38b8e2.mount || !_0x38b8e2.mount.type) {
      return null;
    }
    return {
      mod: _0x44af30,
      root: _0x38b8e2,
      mount: _0x38b8e2.mount,
      idbfs: _0x38b8e2.mount.type,
      mountpoint: String(_0x38b8e2.mount.mountpoint || "/idbfs").replace(/\/+$/, "")
    };
  }
  function _0x2b8a4f(_0x299716, _0x2a1e98) {
    if (!_0x299716 || !_0x2a1e98) {
      return null;
    }
    const _0x1de0b3 = String(_0x2a1e98).replace(/\/+/g, "/").replace(/\/$/, "");
    const _0x548895 = _0x299716.mountpoint;
    if (_0x1de0b3 === _0x548895) {
      return _0x299716.root;
    }
    if (_0x1de0b3.indexOf(_0x548895 + "/") !== 0) {
      return null;
    }
    const _0x20ff2a = _0x1de0b3.slice(_0x548895.length + 1).split("/").filter(Boolean);
    let _0x35275c = _0x299716.root;
    for (let _0x3ca350 = 0; _0x3ca350 < _0x20ff2a.length; _0x3ca350++) {
      if (!_0x20d8ba(_0x35275c) || !_0x3fb973(_0x35275c.contents, _0x20ff2a[_0x3ca350])) {
        return null;
      }
      _0x35275c = _0x35275c.contents[_0x20ff2a[_0x3ca350]];
    }
    return _0x35275c;
  }
  function _0x581fcd(_0x5e7601, _0x3a3ac8) {
    const _0x414168 = _0x2b8a4f(_0x5e7601, _0x3a3ac8);
    if (_0x20d8ba(_0x414168)) {
      return _0x414168;
    }
    if (!_0x5e7601 || !_0x3a3ac8) {
      return null;
    }
    const _0x45f83f = _0x1e49f2(_0x5e7601.mod, "FS_createPath", "createPath");
    if (!_0x45f83f) {
      return null;
    }
    const _0x4bb135 = String(_0x3a3ac8).replace(/\/+/g, "/").replace(/\/$/, "");
    const _0x3e09a9 = _0x5e7601.mountpoint;
    if (_0x4bb135.indexOf(_0x3e09a9 + "/") !== 0) {
      return null;
    }
    const _0x16bdae = _0x4bb135.slice(_0x3e09a9.length + 1).split("/").filter(Boolean);
    let _0x110c3f = _0x5e7601.root;
    let _0x5e24c6 = _0x3e09a9;
    for (let _0x32cbdd = 0; _0x32cbdd < _0x16bdae.length; _0x32cbdd++) {
      const _0x506080 = _0x16bdae[_0x32cbdd];
      if (!_0x20d8ba(_0x110c3f)) {
        return null;
      }
      const _0x15ada0 = _0x5e24c6 + "/" + _0x506080;
      if (!_0x3fb973(_0x110c3f.contents, _0x506080)) {
        try {
          _0x45f83f(_0x5e24c6, _0x506080, true, true);
          if (typeof _0x5e7601.idbfs.__ssNoteDirty === "function") {
            _0x5e7601.idbfs.__ssNoteDirty(_0x5e7601.mount, _0x15ada0);
          }
        } catch (_0x2130cd) {
          return null;
        }
      }
      _0x110c3f = _0x110c3f.contents[_0x506080];
      _0x5e24c6 = _0x15ada0;
    }
    if (_0x20d8ba(_0x110c3f)) {
      return _0x110c3f;
    } else {
      return null;
    }
  }
  function _0x503847(_0x11cac4, _0x17237e) {
    let _0x23e40d = 0;
    const _0x410668 = [];
    if (!_0x20d8ba(_0x11cac4)) {
      return {
        maxNum: 0,
        rolling: _0x410668
      };
    }
    const _0x34ba32 = Object.keys(_0x11cac4.contents);
    for (let _0x63e81 = 0; _0x63e81 < _0x34ba32.length; _0x63e81++) {
      const _0x47ee4e = _0x34ba32[_0x63e81];
      if (_0x47ee4e === "." || _0x47ee4e === "..") {
        continue;
      }
      const _0x516468 = _0x6ddbc1.exec(_0x47ee4e);
      if (!_0x516468) {
        continue;
      }
      const _0x18c15d = parseInt(_0x516468[1], 10);
      if (Number.isFinite(_0x18c15d) && _0x18c15d > _0x23e40d) {
        _0x23e40d = _0x18c15d;
      }
      if (!/^NODEL/i.test(_0x47ee4e)) {
        _0x410668.push({
          name: _0x47ee4e,
          num: _0x18c15d || 0,
          path: _0x17237e + "/" + _0x47ee4e
        });
      }
    }
    _0x410668.sort(function (_0x2bb6db, _0x2c513f) {
      return _0x2bb6db.num - _0x2c513f.num;
    });
    return {
      maxNum: _0x23e40d,
      rolling: _0x410668
    };
  }
  function _0x4a79f6(_0x2e3cbd, _0x5d8693) {
    const _0x23bc9d = Date.now() + (_0x5d8693 || 2500);
    return new Promise(function (_0x1d353f) {
      function _0x57326d() {
        if (!_0x2e3cbd || !_0x2e3cbd.idbPersistState && !_0x2e3cbd.syncing || Date.now() >= _0x23bc9d) {
          _0x1d353f();
          return;
        }
        setTimeout(_0x57326d, 50);
      }
      _0x57326d();
    });
  }
  let _0x3e506c = 0;
  let _0x1bb6ba = null;
  let _0x3aa347 = 0;
  let _0x275ab3 = null;
  let _0x4c720d = null;
  let _0x4fef11 = 0;
  let _0x2bab3e = null;
  let _0x1ab2d3 = null;
  let _0x38b3db = Promise.resolve();
  async function _0x44d4d7(_0x39707f, _0x40ca32, _0x16e698) {
    const _0x4622f2 = _0x26435b();
    if (!_0x4622f2 || !_0x39707f.dir) {
      return false;
    }
    const _0x46550a = _0x39707f.dir + "/Restore_Points" + _0x39707f.slotNum;
    const _0x265d9b = _0x581fcd(_0x4622f2, _0x46550a);
    if (!_0x265d9b) {
      return false;
    }
    const _0x316a8c = _0x503847(_0x265d9b, _0x46550a);
    const _0x3e8b9a = _0x316a8c.maxNum + 1;
    const _0x1059f1 = await _0x189fe0(_0x40ca32, _0x3e8b9a, _0x16e698);
    if (!_0x1059f1 || !_0x1059f1.wrapperBytes) {
      return false;
    }
    const _0x3c7498 = _0x26435b();
    if (!_0x3c7498) {
      return false;
    }
    const _0x535d06 = _0x581fcd(_0x3c7498, _0x46550a);
    if (!_0x535d06) {
      return false;
    }
    const _0x1877cd = _0x503847(_0x535d06, _0x46550a);
    const _0xa9c415 = _0x1877cd.rolling.length - (_0x5dc0dd - 1);
    const _0x4ea699 = _0x1e49f2(_0x3c7498.mod, "FS_unlink", "unlink");
    for (let _0x142c8b = 0; _0x142c8b < _0xa9c415; _0x142c8b++) {
      const _0x3d7172 = _0x1877cd.rolling[_0x142c8b];
      try {
        if (_0x4ea699) {
          try {
            _0x4ea699(_0x3d7172.path);
          } catch (_0xa1902b) {}
        }
        if (_0x3fb973(_0x535d06.contents, _0x3d7172.name)) {
          delete _0x535d06.contents[_0x3d7172.name];
        }
        if (typeof _0x3c7498.idbfs.__ssNoteDeleted === "function") {
          _0x3c7498.idbfs.__ssNoteDeleted(_0x3c7498.mount, _0x3d7172.path);
        }
      } catch (_0x4c862b) {}
    }
    const _0x24a7b0 = "restoreData" + _0x3e8b9a + ".dat";
    const _0x5365bc = _0x46550a + "/" + _0x24a7b0;
    try {
      const _0xb0fe42 = _0x1059f1.wrapperBytes.slice();
      if (!_0x3fb973(_0x535d06.contents, _0x24a7b0)) {
        const _0x15e7ac = _0x1e49f2(_0x3c7498.mod, "FS_createDataFile", "createDataFile");
        if (!_0x15e7ac) {
          throw new Error("FS_createDataFile unavailable on Unity Module");
        }
        _0x15e7ac(_0x46550a, _0x24a7b0, _0xb0fe42, true, true);
      }
      const _0x18d680 = _0x535d06.contents[_0x24a7b0];
      if (!_0x18d680 || _0x20d8ba(_0x18d680)) {
        throw new Error("Restore point node creation failed: " + _0x24a7b0);
      }
      _0x18d680.contents = _0xb0fe42.slice();
      _0x18d680.usedBytes = _0xb0fe42.length;
      _0x18d680.timestamp = Date.now();
      if (_0x18d680.mount) {
        _0x18d680.isModified = true;
      }
      if (typeof _0x3c7498.idbfs.__ssNoteDirty === "function") {
        _0x3c7498.idbfs.__ssNoteDirty(_0x3c7498.mount, _0x5365bc);
      }
      await _0x4a79f6(_0x3c7498.mount, 2500);
      if (typeof _0x3c7498.idbfs.syncfs === "function") {
        await new Promise(function (_0x4273dd) {
          try {
            _0x3c7498.idbfs.syncfs(_0x3c7498.mount, false, function (_0x4b02f6) {
              if (_0x4b02f6) {
                console.warn("[ss-rewind] syncfs warning:", _0x4b02f6);
              }
              _0x4273dd();
            });
          } catch (_0x1fa772) {
            _0x4273dd();
          }
        });
      }
      _0x3e506c++;
      _0x1bb6ba = _0x39707f.slotNum;
      _0x3aa347 = _0x16e698 || Date.now();
      console.log("[ss-rewind] ✓ saved in-game rewind point " + _0x5365bc + " (" + _0xb0fe42.byteLength + " B)");
      return true;
    } catch (_0x72f66) {
      console.warn("[ss-rewind] write failed:", _0x72f66 && _0x72f66.message ? _0x72f66.message : _0x72f66);
      return false;
    }
  }
  function _0x1aa242(_0xd3409f, _0x3002dd) {
    if (window.__ssSaveImporting > 0 || !_0x38e571(_0x3002dd)) {
      return;
    }
    const _0x33509f = _0x80e45c(_0xd3409f);
    if (!_0x33509f) {
      return;
    }
    const _0x1b21c5 = Date.now();
    _0x38b3db = _0x38b3db.then(async function () {
      const _0x56f6e2 = _0x1ab468(_0x3002dd);
      if (_0x33509f.base === _0x275ab3 && _0x33509f.dir === _0x4c720d && _0x1b21c5 - _0x3aa347 < _0x44089e && _0x3002dd.length === _0x4fef11 && _0x56f6e2 === _0x2bab3e && _0x22d8d2(_0x3002dd, _0x1ab2d3)) {
        return;
      }
      _0x275ab3 = _0x33509f.base;
      _0x4c720d = _0x33509f.dir;
      _0x4fef11 = _0x3002dd.length;
      _0x2bab3e = _0x56f6e2;
      _0x1ab2d3 = _0x3002dd;
      await _0x44d4d7(_0x33509f, _0x3002dd, _0x1b21c5);
    }).catch(function () {});
  }
  function _0x26f9c8() {
    if (typeof indexedDB === "undefined" || !indexedDB) {
      return;
    }
    const _0x5dcc68 = _0x26435b();
    if (!_0x5dcc68) {
      return;
    }
    const _0x204607 = indexedDB.open("ss_save_autobackup_v1", 1);
    _0x204607.onupgradeneeded = function (_0x346213) {
      if (_0x346213.oldVersion === 0) {
        try {
          _0x204607.transaction.abort();
        } catch (_0x1bfd43) {}
      }
    };
    _0x204607.onerror = function () {};
    _0x204607.onsuccess = function () {
      const _0x51a3e9 = _0x204607.result;
      if (!_0x51a3e9.objectStoreNames.contains("backups")) {
        try {
          _0x51a3e9.close();
        } catch (_0x4e7c87) {}
        return;
      }
      try {
        const _0x273e7b = _0x51a3e9.transaction("backups", "readonly");
        const _0x568cb0 = _0x273e7b.objectStore("backups").getAll();
        _0x568cb0.onsuccess = function () {
          const _0x3fc0a7 = Array.isArray(_0x568cb0.result) ? _0x568cb0.result : [];
          try {
            _0x51a3e9.close();
          } catch (_0xec876a) {}
          if (!_0x3fc0a7.length) {
            try {
              indexedDB.deleteDatabase("ss_save_autobackup_v1");
            } catch (_0x43e03c) {}
            return;
          }
          let _0x231ca5 = null;
          try {
            const _0x1c47ce = window.ssSave && window.ssSave.list && window.ssSave.list() || [];
            if (_0x1c47ce.length) {
              _0x231ca5 = _0x1c47ce[0].slice(0, _0x1c47ce[0].lastIndexOf("/"));
            }
          } catch (_0x4e8ba7) {}
          if (!_0x231ca5) {
            return;
          }
          _0x3fc0a7.sort(function (_0x4204e9, _0x3784e0) {
            return (_0x4204e9.savedAtMs || 0) - (_0x3784e0.savedAtMs || 0);
          });
          _0x38b3db = _0x38b3db.then(async function () {
            const _0x3ba1d1 = _0x26435b();
            if (!_0x3ba1d1) {
              return;
            }
            for (let _0x4d48a8 = 0; _0x4d48a8 < _0x3fc0a7.length; _0x4d48a8++) {
              const _0x1751bb = _0x3fc0a7[_0x4d48a8];
              const _0x386ce0 = /^user(\d+)\.dat$/i.exec(_0x1751bb.slot || "");
              if (!_0x386ce0 || !_0x1751bb.bytes) {
                continue;
              }
              const _0x128d49 = parseInt(_0x386ce0[1], 10);
              const _0x5142b7 = _0x231ca5 + "/Restore_Points" + _0x128d49;
              const _0x4922b1 = _0x2b8a4f(_0x3ba1d1, _0x5142b7);
              if (_0x503847(_0x4922b1, _0x5142b7).maxNum > 0) {
                continue;
              }
              const _0x3519bd = _0x1751bb.bytes instanceof Uint8Array ? _0x1751bb.bytes : new Uint8Array(_0x1751bb.bytes);
              if (_0x38e571(_0x3519bd)) {
                await _0x44d4d7({
                  slotNum: _0x128d49,
                  dir: _0x231ca5,
                  base: "user" + _0x128d49
                }, _0x3519bd, _0x1751bb.savedAtMs || Date.now());
              }
            }
            try {
              indexedDB.deleteDatabase("ss_save_autobackup_v1");
            } catch (_0x58cc22) {}
          }).catch(function () {});
        };
      } catch (_0xc63f6) {
        try {
          _0x51a3e9.close();
        } catch (_0x5ce84d) {}
      }
    };
  }
  let _0x1a1f7b = false;
  function _0x793364() {
    if (_0x1a1f7b) {
      return;
    }
    const _0x49f840 = _0x26435b();
    if (!_0x49f840) {
      return;
    }
    _0x1a1f7b = true;
    setTimeout(_0x26f9c8, 1500);
  }
  const _0x4930f4 = typeof WeakMap === "function" ? new WeakMap() : null;
  function _0x15309e(_0x355531, _0x14e7ac, _0xd42c8) {
    if (!_0x355531 || !_0x4930f4 || typeof _0x355531.addEventListener !== "function") {
      _0x1aa242(_0x14e7ac, _0xd42c8);
      return;
    }
    let _0x61f715 = _0x4930f4.get(_0x355531);
    if (!_0x61f715) {
      _0x61f715 = new Map();
      _0x4930f4.set(_0x355531, _0x61f715);
      const _0x449c41 = function () {
        _0x4930f4.delete(_0x355531);
        _0x61f715.clear();
      };
      _0x355531.addEventListener("complete", function () {
        _0x4930f4.delete(_0x355531);
        if (window.__ssSaveImporting > 0) {
          _0x61f715.clear();
          return;
        }
        _0x61f715.forEach(function (_0x2efb08, _0x45062a) {
          _0x1aa242(_0x45062a, _0x2efb08);
        });
        _0x61f715.clear();
      }, {
        once: true
      });
      _0x355531.addEventListener("abort", _0x449c41, {
        once: true
      });
    }
    _0x61f715.set(_0x14e7ac, _0xd42c8);
  }
  function _0x119832(_0x502b45) {
    const _0xc02542 = IDBObjectStore.prototype[_0x502b45];
    if (typeof _0xc02542 !== "function" || _0xc02542.__ssAutoWrap) {
      return;
    }
    function _0x25f728() {
      const _0x42f4c6 = Array.prototype.slice.call(arguments);
      const _0x294246 = _0xc02542.apply(this, _0x42f4c6);
      try {
        _0x793364();
        if (!this || this.name !== "FILE_DATA") {
          return _0x294246;
        }
        if (window.__ssSaveImporting > 0) {
          return _0x294246;
        }
        if (!_0x294246 || typeof _0x294246.addEventListener !== "function") {
          return _0x294246;
        }
        const _0x5f2220 = this.transaction || null;
        const _0x335772 = _0x42f4c6[0];
        let _0x1679e9 = _0x42f4c6.length >= 2 && typeof _0x42f4c6[1] === "string" ? _0x42f4c6[1] : null;
        if (!_0x1679e9 && _0x335772 && typeof _0x335772 === "object" && typeof this.keyPath === "string") {
          let _0x2672bd = _0x335772;
          const _0x88d641 = this.keyPath.split(".");
          for (let _0x11dcbd = 0; _0x11dcbd < _0x88d641.length && _0x2672bd != null; _0x11dcbd++) {
            _0x2672bd = _0x2672bd[_0x88d641[_0x11dcbd]];
          }
          if (typeof _0x2672bd === "string") {
            _0x1679e9 = _0x2672bd;
          }
        }
        if (!_0x80e45c(_0x1679e9)) {
          return _0x294246;
        }
        const _0x451476 = _0x293065(_0x335772);
        if (!_0x451476 || _0x451476.length > _0x1b8632 + _0x4c7b87.length + 6) {
          return _0x294246;
        }
        const _0x5aa61f = _0x451476.slice();
        _0x294246.addEventListener("success", function () {
          try {
            if (window.__ssSaveImporting > 0) {
              return;
            }
            _0x15309e(_0x294246.transaction || _0x5f2220, _0x1679e9, _0x5aa61f);
          } catch (_0xef8d7a) {}
        }, {
          once: true
        });
      } catch (_0x5bb3ac) {}
      return _0x294246;
    }
    _0x25f728.__ssAutoWrap = true;
    _0x25f728.__orig = _0xc02542;
    IDBObjectStore.prototype[_0x502b45] = _0x25f728;
  }
  if (typeof IDBObjectStore !== "undefined") {
    _0x119832("put");
    _0x119832("add");
  }
  window.__ssAutoCopy = {
    state: function () {
      return {
        writeCount: _0x3e506c,
        lastSlotNum: _0x1bb6ba,
        lastAt: _0x3aa347
      };
    },
    flush: function () {
      return _0x38b3db;
    },
    writeRestorePointForSlot: async function (_0x351755) {
      const _0x13cc37 = /(\d+)/.exec(String(_0x351755 || "1"));
      const _0x44f381 = _0x13cc37 ? parseInt(_0x13cc37[1], 10) : 1;
      const _0xaad628 = "user" + _0x44f381 + ".dat";
      if (!window.ssSave || typeof window.ssSave.readRaw !== "function") {
        throw new Error("save-tools.js not loaded yet");
      }
      const _0x197a64 = window.ssSave.readRaw(_0xaad628);
      const _0x379347 = _0x197a64.path.slice(0, _0x197a64.path.lastIndexOf("/"));
      return _0x44d4d7({
        name: _0x197a64.name,
        base: "user" + _0x44f381,
        slotNum: _0x44f381,
        dir: _0x379347
      }, _0x197a64.bytes, Date.now());
    }
  };
})();