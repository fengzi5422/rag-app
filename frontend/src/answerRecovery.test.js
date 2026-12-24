import { expect, it } from 'vitest'
import { markInterrupted, recoverQuestion, handleEnter } from './answerRecovery'

it('keeps partial text and prior notices, restores only into an empty composer', () => {
  const msg = { content: '一半', question: '原问题', warnings: ['已有提示'], loading: true }
  markInterrupted(msg, '网络断开')
  expect(msg).toMatchObject({ content: '一半', loading: false, error: true, status: 'interrupted' })
  expect(msg.warnings).toEqual(['已有提示', expect.stringContaining('不完整')])
  expect(recoverQuestion(msg, '')).toBe('原问题')
  expect(recoverQuestion(msg, '草稿')).toBe('草稿')
})

it('distinguishes manual stop before the first token', () => {
  const msg = { content: '' }
  markInterrupted(msg, '已停止', true)
  expect(msg.error).toBe(false)
  expect(msg.warnings).toEqual(['已停止'])
})

it('leaves composition and multiline input alone', () => {
  const actions = []
  const event = { preventDefault: () => actions.push('prevent') }
  const send = () => actions.push('send')
  handleEnter({ ...event, isComposing: true }, true, send)
  handleEnter({ ...event, keyCode: 229 }, true, send)
  handleEnter(event, false, send)
  expect(actions).toEqual([])
  handleEnter(event, true, send)
  expect(actions).toEqual(['prevent', 'send'])
})
