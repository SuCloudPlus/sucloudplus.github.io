/**
 * config.js —— 站点配置
 *
 * 这个文件由 setup.html 生成，请不要手写 kem / vault / kdf 三个字段。
 * 里面全部是「可以公开」的东西：
 *   - kem.publicKey  公钥：只能用来加密，不能解密
 *   - vault          ML-KEM 私钥被密码派生密钥包裹后的密文
 *   - kdf.salt       PBKDF2 的盐
 *
 * 千万不要把 GitHub 令牌写进这个文件。
 */
window.SITE = {
  version: 1,
  site: { title: '我的个人博客' },
  indexGistId: '',
  kdf: null,
  vault: null,
  kem: null
};
