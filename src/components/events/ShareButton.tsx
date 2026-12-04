import { useEffect, useRef, useState } from 'react'
import { Check, Share2 } from 'lucide-react'
import { track } from '@/lib/tracking'
import { cn } from '@/lib/utils'

interface ShareButtonProps {
  title: string
  text: string
  url: string
  /** Analytics label for where this button sits on the page (data-location). */
  location?: string
  className?: string
}

// Shares via the Web Share API (navigator.share), which opens the device's own share sheet
// (WhatsApp, Messages, Mail, ...). Per MDN: check support with navigator.canShare(), call
// share() straight from the click (it needs transient user activation), and treat an
// AbortError as the visitor closing the sheet, not as a failure. Where sharing isn't
// supported (e.g. desktop Firefox), copy the link to the clipboard instead.
// https://developer.mozilla.org/en-US/docs/Web/API/Navigator/share
export function ShareButton({ title, text, url, location = 'expo-share', className }: ShareButtonProps) {
  const [copied, setCopied] = useState(false)
  const resetTimer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(resetTimer.current), [])

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      window.clearTimeout(resetTimer.current)
      resetTimer.current = window.setTimeout(() => setCopied(false), 2500)
      track('share', { method: 'copy_link', content_type: 'event', item_id: url, link_location: location })
    } catch {
      // Clipboard blocked too: fall back to the browser's own prompt so the link can still be copied.
      window.prompt('Copy this link to share the event:', url)
    }
  }

  async function handleShare() {
    const data: ShareData = { title, text, url }
    if (typeof navigator.share === 'function' && (!navigator.canShare || navigator.canShare(data))) {
      try {
        await navigator.share(data)
        track('share', { method: 'web_share', content_type: 'event', item_id: url, link_location: location })
      } catch (error) {
        // AbortError: the visitor closed the share sheet; nothing to do.
        if ((error as DOMException)?.name !== 'AbortError') await copyLink()
      }
      return
    }
    await copyLink()
  }

  return (
    <button type="button" onClick={handleShare} data-location={location} className={cn(className)} aria-live="polite">
      {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Share2 className="h-4 w-4" aria-hidden="true" />}
      {copied ? 'Link copied' : 'Share this event'}
    </button>
  )
}
