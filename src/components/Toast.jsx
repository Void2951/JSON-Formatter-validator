import useJsonStore from '../store/useJsonStore'
import { FiCheckCircle, FiAlertCircle, FiInfo } from 'react-icons/fi'

function Toast() {
  const toast = useJsonStore((s) => s.toast)

  if (!toast) return null

  const icons = {
    success: <FiCheckCircle />,
    error: <FiAlertCircle />,
    info: <FiInfo />,
  }

  return (
    <div className={`toast toast-${toast.type}`} id="toast-notification">
      <span className="toast-icon">{icons[toast.type] || icons.info}</span>
      <span className="toast-message">{toast.message}</span>
    </div>
  )
}

export default Toast
