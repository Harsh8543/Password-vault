import React, { useState } from 'react'

const LOOK_ALIKES = 'Il1O0'
const NUMS = '0123456789'
const LOWERS = 'abcdefghijklmnopqrstuvwxyz'
const UPPERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const SYMBOLS = '!@#$%^&*()-_=+[]{};:,.<>?/'

export default function PasswordGenerator({ onGenerate }) {
  const [length, setLength] = useState(16)
  const [useNumbers, setUseNumbers] = useState(true)
  const [useUpper, setUseUpper] = useState(true)
  const [useSymbols, setUseSymbols] = useState(true)
  const [excludeLookAlikes, setExcludeLookAlikes] = useState(true)

  const generate = () => {
    let pool = ''
    pool += LOWERS
    if (useUpper) pool += UPPERS
    if (useNumbers) pool += NUMS
    if (useSymbols) pool += SYMBOLS
    if (excludeLookAlikes) pool = pool.split('').filter((c) => !LOOK_ALIKES.includes(c)).join('')

    if (!pool.length) return ''
    let pwd = ''
    for (let i = 0; i < length; i++) {
      pwd += pool[Math.floor(Math.random() * pool.length)]
    }
    return pwd
  }

  const handle = () => {
    const p = generate()
    if (!p) return alert('Select at least one character set')
    if (onGenerate) onGenerate(p)
  }

  return (
    <div className="gen-root">
      <div className="gen-row">
        <label>Length: {length}</label>
        <input type="range" min={8} max={64} value={length} onChange={(e) => setLength(Number(e.target.value))} />
      </div>
      <div className="gen-row">
        <label><input type="checkbox" checked={useNumbers} onChange={(e) => setUseNumbers(e.target.checked)} /> Numbers</label>
        <label><input type="checkbox" checked={useUpper} onChange={(e) => setUseUpper(e.target.checked)} /> Uppercase</label>
        <label><input type="checkbox" checked={useSymbols} onChange={(e) => setUseSymbols(e.target.checked)} /> Symbols</label>
        <label><input type="checkbox" checked={excludeLookAlikes} onChange={(e) => setExcludeLookAlikes(e.target.checked)} /> Exclude look-alikes</label>
      </div>
      <div style={{ marginTop: 8 }}>
        <button onClick={handle}>Generate & Copy</button>
      </div>
    </div>
  )
}
