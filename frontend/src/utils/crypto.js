import CryptoJS from 'crypto-js'

// Derive a hex key from passphrase and salt (simple PBKDF2)
export function deriveKey(passphrase, salt) {
  const key = CryptoJS.PBKDF2(passphrase, CryptoJS.enc.Utf8.parse(salt), {
    keySize: 256 / 32,
    iterations: 1000,
  })
  return key.toString(CryptoJS.enc.Hex)
}

export function encryptObject(obj, passphrase, salt) {
  const keyHex = deriveKey(passphrase, salt)
  const keyWA = CryptoJS.enc.Hex.parse(keyHex)
  const txt = JSON.stringify(obj)
  const cipher = CryptoJS.AES.encrypt(txt, keyWA, { mode: CryptoJS.mode.CBC, padding: CryptoJS.pad.Pkcs7 })
  return cipher.toString()
}

export function decryptObject(encrypted, passphrase, salt) {
  try {
    const keyHex = deriveKey(passphrase, salt)
    const keyWA = CryptoJS.enc.Hex.parse(keyHex)
    const bytes = CryptoJS.AES.decrypt(encrypted, keyWA, { mode: CryptoJS.mode.CBC, padding: CryptoJS.pad.Pkcs7 })
    const str = bytes.toString(CryptoJS.enc.Utf8)
    if (!str) return null
    return JSON.parse(str)
  } catch (err) {
    console.error('Decrypt failed', err)
    return null
  }
}
