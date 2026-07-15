import JsonEditor from '../components/JsonEditor'
import JsonTreeViewer from '../components/JsonTreeViewer'

function Editor() {
  return (
    <div className="editor-page" id="editor-page">
      <div className="editor-layout">
        <JsonEditor />
        <JsonTreeViewer />
      </div>
    </div>
  )
}

export default Editor
