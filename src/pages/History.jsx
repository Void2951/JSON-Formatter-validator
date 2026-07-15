import { useNavigate } from 'react-router-dom'
import { FiEye, FiTrash2, FiClock, FiFileText, FiInbox } from 'react-icons/fi'
import useJsonStore from '../store/useJsonStore'

function History() {
  const navigate = useNavigate()
  const { recentFiles, deleteFromHistory, loadFromHistory, showToast } = useJsonStore()

  const handleView = (id) => {
    loadFromHistory(id)
    navigate('/editor')
  }

  const handleDelete = (id, name) => {
    if (window.confirm(`Delete "${name}"?`)) {
      deleteFromHistory(id)
      showToast('File deleted from history', 'info')
    }
  }

  return (
    <div className="history-page" id="history-page">
      <div className="history-header">
        <div>
          <h1 className="history-title">
            <FiClock /> Recent Files
          </h1>
          <p className="history-subtitle">
            {recentFiles.length} file{recentFiles.length !== 1 ? 's' : ''} saved locally
          </p>
        </div>
      </div>

      {recentFiles.length === 0 ? (
        <div className="history-empty">
          <FiInbox className="empty-icon" />
          <h3>No saved files yet</h3>
          <p>Files you save from the editor will appear here</p>
        </div>
      ) : (
        <div className="history-grid">
          {recentFiles.map((file) => (
            <div className="history-card" key={file.id}>
              <div className="history-card-header">
                <FiFileText className="file-icon" />
                <div className="file-info">
                  <h3 className="file-name">{file.name}</h3>
                  <span className="file-date">
                    {new Date(file.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </div>
              </div>
              <div className="history-card-preview">
                <code>{file.json.substring(0, 150)}{file.json.length > 150 ? '...' : ''}</code>
              </div>
              <div className="history-card-footer">
                <span className="file-size">{(file.json.length / 1024).toFixed(1)} KB</span>
                <div className="history-actions">
                  <button
                    className="toolbar-btn btn-sm btn-view"
                    onClick={() => handleView(file.id)}
                    title="Open in Editor"
                  >
                    <FiEye /> View
                  </button>
                  <button
                    className="toolbar-btn btn-sm btn-delete"
                    onClick={() => handleDelete(file.id, file.name)}
                    title="Delete"
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default History
