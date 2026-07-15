import { create } from 'zustand'
import { validateJSON } from '../lib/jsonUtils'

const STORAGE_KEY = 'json-formatter-recent-files'
const MAX_RECENT = 20

function loadRecentFiles() {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

function saveRecentFiles(files) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(files))
}

const useJsonStore = create((set, get) => ({
  jsonText: '',
  parsedJson: null,
  validationError: null,
  isValid: false,
  recentFiles: loadRecentFiles(),
  toast: null,

  setJsonText: (text) => {
    const { valid, parsed, error } = validateJSON(text)
    set({
      jsonText: text,
      parsedJson: valid ? parsed : null,
      validationError: text.trim() ? (valid ? null : error) : null,
      isValid: valid,
    })
  },

  saveToHistory: (name) => {
    const { jsonText, recentFiles } = get()
    if (!jsonText.trim()) return
    const entry = {
      id: Date.now().toString(36) + Math.random().toString(36).substring(2, 8),
      name: name || `Untitled-${new Date().toISOString().slice(0, 16).replace('T', '_')}`,
      json: jsonText,
      createdAt: new Date().toISOString(),
    }
    const updated = [entry, ...recentFiles].slice(0, MAX_RECENT)
    saveRecentFiles(updated)
    set({ recentFiles: updated })
  },

  deleteFromHistory: (id) => {
    const { recentFiles } = get()
    const updated = recentFiles.filter((f) => f.id !== id)
    saveRecentFiles(updated)
    set({ recentFiles: updated })
  },

  loadFromHistory: (id) => {
    const { recentFiles } = get()
    const file = recentFiles.find((f) => f.id === id)
    if (file) {
      get().setJsonText(file.json)
    }
  },

  showToast: (message, type = 'success') => {
    set({ toast: { message, type } })
    setTimeout(() => set({ toast: null }), 3000)
  },

  clearJson: () => {
    set({ jsonText: '', parsedJson: null, validationError: null, isValid: false })
  },
}))

export default useJsonStore
