export function StatusIndicator({ status }) {
  const statuses = {
    idle: { color: 'bg-text-muted', text: 'Ready' },
    recording: { color: 'bg-danger animate-pulse-slow', text: 'Recording' },
    paused: { color: 'bg-yellow-500', text: 'Paused' },
    completed: { color: 'bg-success', text: 'Completed' },
    error: { color: 'bg-danger', text: 'Error' },
  }

  const { color, text } = statuses[status] || statuses.idle

  return (
    <div className="flex items-center gap-3">
      <div className={`w-2.5 h-2.5 rounded-full ${color}`} />
      <span className="text-sm text-text-secondary">{text}</span>
    </div>
  )
}
