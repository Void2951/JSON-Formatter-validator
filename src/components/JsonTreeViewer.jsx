import { useState, useCallback } from 'react'
import { FiChevronRight, FiChevronDown, FiSearch, FiMaximize, FiMinimize } from 'react-icons/fi'
import useJsonStore from '../store/useJsonStore'
import { getTypeColor, getTypeLabel } from '../lib/jsonUtils'

function TreeNode({ keyName, value, depth = 0, searchTerm, defaultExpanded = true }) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded && depth < 3)
  const isExpandable = value !== null && typeof value === 'object'
  const entries = isExpandable
    ? Array.isArray(value)
      ? value.map((v, i) => [i, v])
      : Object.entries(value)
    : []

  const matchesSearch = searchTerm &&
    String(keyName).toLowerCase().includes(searchTerm.toLowerCase())

  return (
    <div className="tree-node" style={{ marginLeft: depth > 0 ? 16 : 0 }}>
      <div
        className={`tree-row ${matchesSearch ? 'tree-row-highlight' : ''}`}
        onClick={() => isExpandable && setIsExpanded(!isExpanded)}
      >
        {isExpandable && (
          <span className="tree-toggle">
            {isExpanded ? <FiChevronDown /> : <FiChevronRight />}
          </span>
        )}
        {!isExpandable && <span className="tree-toggle-spacer" />}

        {keyName !== null && (
          <span className="tree-key">
            {typeof keyName === 'number' ? `[${keyName}]` : `"${keyName}"`}
            <span className="tree-colon">: </span>
          </span>
        )}

        {isExpandable ? (
          <span className="tree-type" style={{ color: getTypeColor(value) }}>
            {getTypeLabel(value)}
          </span>
        ) : (
          <span className="tree-value" style={{ color: getTypeColor(value) }}>
            {value === null ? 'null' : typeof value === 'string' ? `"${value}"` : String(value)}
          </span>
        )}
      </div>

      {isExpandable && isExpanded && (
        <div className="tree-children">
          {entries.map(([k, v]) => (
            <TreeNode
              key={String(k)}
              keyName={k}
              value={v}
              depth={depth + 1}
              searchTerm={searchTerm}
              defaultExpanded={depth < 2}
            />
          ))}
        </div>
      )}
    </div>
  )
}

function JsonTreeViewer() {
  const parsedJson = useJsonStore((s) => s.parsedJson)
  const [searchTerm, setSearchTerm] = useState('')
  const [treeKey, setTreeKey] = useState(0)
  const [allExpanded, setAllExpanded] = useState(true)

  const handleExpandAll = useCallback(() => {
    setAllExpanded(true)
    setTreeKey((k) => k + 1)
  }, [])

  const handleCollapseAll = useCallback(() => {
    setAllExpanded(false)
    setTreeKey((k) => k + 1)
  }, [])

  if (!parsedJson) {
    return (
      <div className="tree-panel" id="tree-viewer-panel">
        <div className="tree-toolbar">
          <h3 className="tree-title">Tree Viewer</h3>
        </div>
        <div className="tree-empty">
          <div className="tree-empty-icon">{'\u{1F333}'}</div>
          <p>Enter valid JSON in the editor to see the tree view</p>
        </div>
      </div>
    )
  }

  return (
    <div className="tree-panel" id="tree-viewer-panel">
      <div className="tree-toolbar">
        <h3 className="tree-title">Tree Viewer</h3>
        <div className="tree-controls">
          <div className="tree-search">
            <FiSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search keys..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
              id="tree-search-input"
            />
          </div>
          <button className="toolbar-btn btn-sm" onClick={handleExpandAll} title="Expand All" id="btn-expand-all">
            <FiMaximize />
          </button>
          <button className="toolbar-btn btn-sm" onClick={handleCollapseAll} title="Collapse All" id="btn-collapse-all">
            <FiMinimize />
          </button>
        </div>
      </div>
      <div className="tree-body">
        <TreeNode
          key={treeKey}
          keyName={null}
          value={parsedJson}
          searchTerm={searchTerm}
          defaultExpanded={allExpanded}
        />
      </div>
    </div>
  )
}

export default JsonTreeViewer
