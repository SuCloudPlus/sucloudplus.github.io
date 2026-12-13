/**
 * config.js —— 站点配置
 *
 * 这个文件由 setup.html 生成，请不要手写 kem / vault / kdf 三个字段。
 * 里面全部是「可以公开」的东西：
 *   - kem.publicKey  公钥：只能用来加密，不能解密
 *   - vault          ML-KEM 私钥被密码派生密钥包裹后的密文
 *   - kdf.salt       PBKDF2 的盐
 *
 * 关于 token：
 *   默认（本机账号）这个文件里没有任何令牌，编辑用的 token 只在你自己的浏览器里。
 *   若你选了「密码登录」，会多一段 auth: { mode:'config', kdf, token }，
 *   其中 token 是 scrypt(你的密码) 加密后的密文 —— 可以公开，但安全强度完全取决于密码。
 *   无论哪种模式，都不要在这里写明文 token。
 */
window.SITE = {
  "version": 1,
  "site": {
    "title": "我的个人博客"
  },
  "indexGistId": "e461e24cd268e7f441611098ee55895c",
  "kdf": {
    "name": "PBKDF2-SHA256",
    "iterations": 600000,
    "salt": "sY2T95F3CaU1t9q+KAYykQ=="
  },
  "vault": {
    "alg": "ML-KEM-768",
    "iv": "1vswH4M7sOgmXiJJ",
    "ct": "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"
  },
  "kem": {
    "publicKey": "B6tIV5NWRUSzpUOri4QK3PWbh3tuzkyWFSkN66e05tdRiZljwEuuVRpyBplu9kgJgznGLxRvh2NMPNI+xgkjamcHfELMDBZNv+AZNMkcIvCW+TjBujdewME6SrCEPrx29dcngzaO7keHtbgOfUvGNuFaWthKaAg7nHl5I2q55goYdvOMH4IRGXmaqAROPxG1jJxhAXrH/PBN5ss/wKe0yGQPOCjKIKqQ+gAP10Oj+8ajH+IiGMevedolgmqiExQMnpELCxzKMycAeGADC9JdaeZkPUe0TzWRxpNVqote5EYBX1Ov6eKB/eTHZVEma8dpiQeXsoBXlVaWU+mvxzlSJMkkNoGqWisfJViV/rSHlLlpyuJ75YQnpYx3yYwWKky0C9wJcXwiVpbMT+J5yoALu7xeCbBH2VFfFgPBjBV1OIO6uoBKZCazaop03cRDR+qG1MptFkJZN9NlYrgnqaGNqOA3u2Uw9QWi3fBl4FhN9/JsmjuvjSRManYGiLxbx/wWbEpGPfKGr7to/eAzrrZhTmWqU1wTQXZ3kfSprHq2NPkTb1fBXqEw4kiPf2UXqTQqa+IFPRHEtohPIZluHAs4TKAWu0SzGvxjTQipaGpocRV44+wrW6wMvJir5yB6mHNlXPJL5/czBBtdGtKKyTBtwYuniGdDeoibZWUZvPocXbMyDTjNiUvNlUgZtfa2H8RrhBAkPmXAAvGWoNYrKLEz2bTN8CI7wQHNOMO5H0d+hfRiX2fDbTFP3xGjbQsXN/QoDkp5BOMl4rCDScZDqgRefmJUQRCLjbUcVrwCZYAI1rsSdwWJjNeSkRnFLqp/4HdI7cMnleGF+0A3XdZqJLrCpVuDM+gbiNdijjdqH4yR/qMXm6KtZ7PC2NNjKXmrIRLM9jQmX6BsOVKXIKwK5BcDZGhyqlgRH4RiZIfJ/gq+xbgzpkSlFhVr/3OkHaMb3qOrBBwEoluOVixJxMVdxPgt79MCsiICVDNoX3mnHrJfI6GS+qVpBxMZHuUdc0UQKvlRkRJLAdirlXO7VEFcUKW1QjBoBOc3dOYdB2QDU8EoYVRY+uxPv7WZvJMa16M4bsYOWyfK97atCEM5OlDDz+mr3AN2ExqBsVkyZig3gPg/o8dJ2nN6iNNE1OxYwolh+UR3WatnetKMCQyMYRkEPIxfBfG5wbQFIGRhchMtT9uO3hxTLhQfpecytvVHQOhvLHZHauC7ogaBCmdQVGCv1PWjWZF5zqFO7/ldeCVvoLW3c0SXJPsSK5POgFZEbUStTqWczYQe33h8XcFuQUyo3NTOgME2c7nBuAqNmrY6QQFICIYo9cC/lOuL7ZSAfIGjbolCTlEg/XIj/KYpSqCqiTxqaRAKn0VQpHbPlbKS3+OBW9Y2rCzP0JWcaJUkQ3h8OXmtlUmRDEak/Tl3/ZN07xVcN8SxP/J7yHqt6GYTtgaowMJMnAtFUZhGd7iUpLNl4/F0sOdyozPAGAhSwsVu5RR6cTxzS+xjoqeEFVou7flsY5NxH1daCrvDXTBrXVh04EdxFlZ5AfIhzbPgeiNH+jOGnvbV3PWUtbV8Fg+WJtpUVe8="
  },
  "auth": {
    "mode": "config",
    "user": "admin",
    "kdf": {
      "name": "scrypt",
      "N": 65536,
      "r": 8,
      "p": 1,
      "salt": "PHy9VKB9G8guUICFfBbPOw=="
    },
    "token": {
      "iv": "FfraxZojvKYrLPY6",
      "ct": "/pHrpzcKLZFw5g6/U8qC9YtNZdmgMroBYbKlkaA5ODgeIxiyiNK/i4RX1VcrSp9SNBtODDMqS5M="
    }
  }
};

