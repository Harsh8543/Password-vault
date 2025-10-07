import React, { useEffect, useState } from 'react'
import { fetchItems, createItem, updateItem, deleteItem } from '../api'
import { encryptObject, decryptObject } from '../utils/crypto'
import PasswordGenerator from '../components/PasswordGenerator'
import ItemCard from '../components/ItemCard'

export default function Vault({ token, email, masterPassword, onLogout, setMasterPassword }) {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const load = async () => {
    setLoading(true)
    try {
      const res = await fetchItems(token)
      const dec = res.map((it) => {
        const obj = decryptObject(it.data, masterPassword, email)
        return { ...it, decrypted: obj }
      })
      setItems(dec)
    } catch (err) {
      console.error(err)
      alert('Failed to load items')
    } finally {
      setLoading(false)
    }
  }

  const handleCreate = async (payload) => {
    // payload: { title, username, password, url, notes }
    const encrypted = encryptObject(payload, masterPassword, email)
    const created = await createItem(token, { data: encrypted })
    setItems((prev) => [{ ...created, decrypted: payload }, ...prev])
  }

  const handleUpdate = async (id, payload) => {
    const encrypted = encryptObject(payload, masterPassword, email)
    const updated = await updateItem(token, id, { data: encrypted })
    setItems((prev) => prev.map((p) => (p._id === id ? { ...updated, decrypted: payload } : p)))
  }

  const handleDelete = async (id) => {
    await deleteItem(token, id)
    setItems((prev) => prev.filter((p) => p._id !== id))
  }

  return (
    <div className="vault-root">
      <div className="vault-header">
        <h1>Your Vault</h1>
        <div>
          <button
            onClick={() => {
              setMasterPassword('')
              onLogout()
            }}
          >
            Logout
          </button>
        </div>
      </div>

      <div className="vault-controls">
        <PasswordGenerator
          onGenerate={(pwd) => {
            // quick demo: copy password; in a fuller UI you could open "new item" form prefilled
            navigator.clipboard.writeText(pwd)
            alert('Generated password copied to clipboard')
          }}
        />
        {/* For simplicity the generator copies to clipboard; use handleCreate to save an item */}
      </div>

      <div className="vault-list">
        {loading ? <div>Loading...</div> : items.map((it) => (
          <ItemCard key={it._id} item={it} onUpdate={handleUpdate} onDelete={handleDelete} />
        ))}
      </div>
    </div>
  )
}
