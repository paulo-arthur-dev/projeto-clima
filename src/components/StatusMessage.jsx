function StatusMessage({ title, message }) {
  return (
    <div className="status-message" role="status">
      <strong>{title}</strong>
      
      {/* A mensagem complementar só é renderizada quando foi fornecida */}
      {message && <span>{message}</span>}
    </div>
  )
}

export default StatusMessage
