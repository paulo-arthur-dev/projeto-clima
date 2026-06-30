function StatusMessage({ title, message }) {
  return (
    <div className="status-message" role="status">
      <strong>{title}</strong>
      {message && <span>{message}</span>}
    </div>
  )
}

export default StatusMessage
