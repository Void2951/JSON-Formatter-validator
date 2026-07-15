import { useRef, useCallback } from 'react'
import {
  FiMaximize2, FiMinimize2, FiCheck, FiCopy,
  FiDownload, FiSave, FiTrash2, FiUpload
} from 'react-icons/fi'
import useJsonStore from '../store/useJsonStore'
import { beautifyJSON, minifyJSON, copyToClipboard, downloadJSON } from '../lib/jsonUtils'

function JsonEditor() {
  const textareaRef = useRef(null)
  const fileInputRef = useRef(null)
  const { jsonText, setJsonText, validationError, isValid, saveToHistory, showToast, clearJson } = useJsonStore()

  const handleBeautify = useCallback(() => {
    const { success, result, error } = beautifyJSON(jsonText)
    if (success) {
      setJsonText(result)
      showToast('JSON beautified successfully!', 'success')
    } else {
      showToast(`Cannot beautify: ${error}`, 'error')
    }
  }, [jsonText, setJsonText, showToast])

  const handleMinify = useCallback(() => {
    const { success, result, error } = minifyJSON(jsonText)
    if (success) {
      setJsonText(result)
      showToast('JSON minified successfully!', 'success')
    } else {
      showToast(`Cannot minify: ${error}`, 'error')
    }
  }, [jsonText, setJsonText, showToast])

  const handleValidate = useCallback(() => {
    if (!jsonText.trim()) {
      showToast('Please enter some JSON first', 'info')
      return
    }
    if (isValid) {
      showToast('\u2713 Valid JSON!', 'success')
    } else {
      showToast(`\u2717 Invalid JSON: ${validationError}`, 'error')
    }
  }, [jsonText, isValid, validationError, showToast])

  const handleCopy = useCallback(async () => {
    if (!jsonText.trim()) {
      showToast('Nothing to copy', 'info')
      return
    }
    await copyToClipboard(jsonText)
    showToast('Copied to clipboard!', 'success')
  }, [jsonText, showToast])

  const handleDownload = useCallback(() => {
    if (!jsonText.trim()) {
      showToast('Nothing to download', 'info')
      return
    }
    downloadJSON(jsonText)
    showToast('JSON downloaded!', 'success')
  }, [jsonText, showToast])

  const handleSave = useCallback(() => {
    if (!jsonText.trim()) {
      showToast('Nothing to save', 'info')
      return
    }
    const name = prompt('Enter a name for this file:', `JSON-${new Date().toLocaleDateString()}`)
    if (name !== null) {
      saveToHistory(name)
      showToast('Saved to history!', 'success')
    }
  }, [jsonText, saveToHistory, showToast])

  const handleImport = useCallback((e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      setJsonText(ev.target.result)
      showToast(`Imported ${file.name}`, 'success')
    }
    reader.readAsText(file)
    e.target.value = ''
  }, [setJsonText, showToast])

  const handleClear = useCallback(() => {
    clearJson()
    showToast('Editor cleared', 'info')
  }, [clearJson, showToast])

  const lineCount = jsonText ? jsonText.split('\n').length : 1

  return (
    <div className="editor-panel" id="json-editor-panel">
      <div className="editor-toolbar">
        <div className="toolbar-group">
          <button className="toolbar-btn btn-beautify" onClick={handleBeautify} title="Beautify JSON" id="btn-beautify">
            <FiMaximize2 /> <span>Beautify</span>
          </button>
          <button className="toolbar-btn btn-minify" onClick={handleMinify} title="Minify JSON" id="btn-minify">
            <FiMinimize2 /> <span>Minify</span>
          </button>
          <button className="toolbar-btn btn-validate" onClick={handleValidate} title="Validate JSON" id="btn-validate">
            <FiCheck /> <span>Validate</span>
          </button>
        </div>
        <div className="toolbar-group">
          <button className="toolbar-btn" onClick={handleCopy} title="Copy JSON" id="btn-copy">
            <FiCopy />
          </button>
          <button className="toolbar-btn" onClick={handleDownload} title="Download JSON" id="btn-download">
            <FiDownload />
          </button>
          <button className="toolbar-btn" onClick={() => fileInputRef.current?.click()} title="Import File" id="btn-import">
            <FiUpload />
          </button>
          <button className="toolbar-btn btn-save" onClick={handleSave} title="Save to History" id="btn-save">
            <FiSave />
          </button>
          <button className="toolbar-btn btn-clear" onClick={handleClear} title="Clear Editor" id="btn-clear">
            <FiTrash2 />
          </button>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept=".json,.txt"
          onChange={handleImport}
          style={{ display: 'none' }}
          id="file-input"
        />
      </div>

      <div className="editor-body">
        <div className="line-numbers" aria-hidden="true">
          {Array.from({ length: lineCount }, (_, i) => (
            <span key={i + 1}>{i + 1}</span>
          ))}
        </div>
        <textarea
          ref={textareaRef}
          className="editor-textarea"
          value={jsonText}
          onChange={(e) => setJsonText(e.target.value)}
          placeholder='{\n  "paste": "your JSON here",\n  "or": "import a file"\n}'
          spellCheck={false}
          id="json-textarea"
        />
      </div>

      {jsonText.trim() && (
        <div className={`editor-status ${isValid ? 'status-valid' : 'status-invalid'}`} id="editor-status">
          <span className="status-dot" />
          <span className="status-text">
            {isValid ? 'Valid JSON' : `Error: ${validationError}`}
          </span>
        </div>
      )}
    </div>
  )
}

export default JsonEditor
