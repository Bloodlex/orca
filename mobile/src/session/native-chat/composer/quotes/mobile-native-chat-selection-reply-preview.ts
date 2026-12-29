import { useSyncExternalStore } from 'react'
import {
  appendNativeChatQuote,
  formatNativeChatQuote
} from '../../../../../../src/shared/native-chat/input/quotes/native-chat-quote-selection'

/** The passage Reply will send. It is not written into the draft until the send is accepted. */
export type MobileNativeChatSelectionReplyPreview = {
  text: string
  replyId: string | null
}

let preview: MobileNativeChatSelectionReplyPreview | null = null
const listeners = new Set<() => void>()

function publish(): void {
  for (const listener of listeners) {
    listener()
  }
}

export function readSelectionReplyPreview(): MobileNativeChatSelectionReplyPreview | null {
  return preview
}

export function setSelectionReplyPreview(next: MobileNativeChatSelectionReplyPreview | null): void {
  preview = next
  publish()
}

export function clearSelectionReplyPreview(): void {
  if (preview === null) {
    return
  }
  preview = null
  publish()
}

export function subscribeSelectionReplyPreview(listener: () => void): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function useSelectionReplyPreview(): MobileNativeChatSelectionReplyPreview | null {
  return useSyncExternalStore(subscribeSelectionReplyPreview, readSelectionReplyPreview)
}

/** The text a send should carry. The draft argument is not mutated. */
export function outgoingWithSelectionReply(
  draft: string,
  pending: MobileNativeChatSelectionReplyPreview | null
): string {
  if (!pending || pending.text.trim() === '') {
    return draft
  }
  return appendNativeChatQuote(draft, formatNativeChatQuote(pending.text))
}
