export function validateJSON(str) {
  if (!str || !str.trim()) {
    return { valid: false, error: 'Input is empty', parsed: null }
  }
  try {
    const parsed = JSON.parse(str)
    return { valid: true, error: null, parsed }
  } catch (e) {
    const match = e.message.match(/at position (\d+)/)
    const position = match ? parseInt(match[1]) : null
    let line = null
    let column = null
    if (position !== null) {
      const before = str.substring(0, position)
      line = (before.match(/\n/g) || []).length + 1
      column = position - before.lastIndexOf('\n')
    }
    return {
      valid: false,
      error: e.message,
      parsed: null,
      position,
      line,
      column,
    }
  }
}

export function beautifyJSON(str, spaces = 2) {
  const { valid, parsed, error } = validateJSON(str)
  if (!valid) return { success: false, result: str, error }
  return { success: true, result: JSON.stringify(parsed, null, spaces), error: null }
}

export function minifyJSON(str) {
  const { valid, parsed, error } = validateJSON(str)
  if (!valid) return { success: false, result: str, error }
  return { success: true, result: JSON.stringify(parsed), error: null }
}

export function downloadJSON(str, filename = 'data.json') {
  const blob = new Blob([str], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

export async function copyToClipboard(str) {
  try {
    await navigator.clipboard.writeText(str)
    return true
  } catch {
    const textarea = document.createElement('textarea')
    textarea.value = str
    document.body.appendChild(textarea)
    textarea.select()
    document.execCommand('copy')
    document.body.removeChild(textarea)
    return true
  }
}

export function getTypeColor(value) {
  if (value === null) return '#f87171'
  if (typeof value === 'string') return '#4ade80'
  if (typeof value === 'number') return '#60a5fa'
  if (typeof value === 'boolean') return '#fb923c'
  if (Array.isArray(value)) return '#c084fc'
  if (typeof value === 'object') return '#22d3ee'
  return '#94a3b8'
}

export function getTypeLabel(value) {
  if (value === null) return 'null'
  if (Array.isArray(value)) return `array[${value.length}]`
  if (typeof value === 'object') return `object{${Object.keys(value).length}}`
  return typeof value
}

export function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 8)
}
