import { expect, it } from 'vitest'
import {
  clearSelectionReplyPreview,
  outgoingWithSelectionReply,
  readSelectionReplyPreview,
  setSelectionReplyPreview
} from './mobile-native-chat-selection-reply-preview'

it('keeps the draft and quotes only the selected passage', () => {
  const draft = 'Keep this draft'
  expect(outgoingWithSelectionReply(draft, null)).toBe(draft)
  expect(
    outgoingWithSelectionReply(draft, { text: 'option two', replyId: 'message-1' })
  ).toBe('Keep this draft\n\n> option two\n\n')
  expect(draft).toBe('Keep this draft')
})

it('cancel drops the preview and does not change a later send', () => {
  setSelectionReplyPreview({ text: 'only this sentence', replyId: 'message-2' })
  expect(readSelectionReplyPreview()?.text).toBe('only this sentence')
  clearSelectionReplyPreview()
  expect(readSelectionReplyPreview()).toBeNull()
  expect(outgoingWithSelectionReply('Still here', null)).toBe('Still here')
})
