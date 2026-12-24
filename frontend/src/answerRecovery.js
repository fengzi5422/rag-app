// Keep model output separate from plain-text status messages.
export function markInterrupted(message, reason, stopped = false) {
  message.loading = false
  message.status = 'interrupted'
  message.error = !stopped
  const suffix = message.content ? ' 已保留部分回答，内容可能不完整。' : ''
  message.warnings = [...(message.warnings || []), reason + suffix]
}

export function recoverQuestion(message, draft) {
  return draft || message.question || ''
}

export function handleEnter(event, enabled, send) {
  if (!enabled || event.isComposing || event.keyCode === 229) return
  event.preventDefault()
  send()
}
