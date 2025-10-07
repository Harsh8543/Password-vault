import React, { useState } from 'react'

export default function ItemCard({ item, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState(item.decrypted || { title: '', username: '', password: '', url: '', notes: '' })

  // copy with auto-clear
  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text)
      alert('Copied — clipboard will be cleared in 20s')
      setTimeout(async () => {
        try {
          await navigator.clipboard.writeText('')
        } catch (e) {
          // clearing may be blocked in some browsers
        }
      }, 20000)
    } catch (err) {
      alert('Copy failed')
    }
  }

  const save = () => {
    if (onUpdate) onUpdate(item._id, form)
    setEditing(false)
  }

  return (
    <div className="item-card">
      {editing ? (
        <div>
          <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Title" />
          <input value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} placeholder="Username" />
          <input value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Password" />
          <input value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} placeholder="URL" />
          <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Notes"></textarea>
          <div>
            <button onClick={save}>Save</button>
            <button onClick={() => setEditing(false)}>Cancel</button>
          </div>
        </div>
      ) : (
        <div>
          <div className="item-row">
            <div className="item-title">{item.decrypted?.title || 'Encrypted item'}</div>
            <div>
              <button onClick={() => copyToClipboard(item.decrypted?.password || '')}>Copy</button>
              <button onClick={() => setEditing(true)}>Edit</button>
              <button onClick={() => onDelete(item._id)}>Delete</button>
            </div>
          </div>
          <div className="item-sub">{item.decrypted?.username} • {item.decrypted?.url}</div>
        </div>
      )}
    </div>
  )
}
