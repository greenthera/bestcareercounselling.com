import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Volume2, VolumeX } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface CarouselVideo {
  /** YouTube video ID. */
  id: string
  title: string
  /** Optional short text shown under the carousel while this video is playing. */
  description?: string
}

// ---- Minimal typing for the parts of the YouTube IFrame API used here ----
interface YTPlayer {
  loadVideoById(id: string): void
  playVideo(): void
  pauseVideo(): void
  mute(): void
  unMute(): void
  getPlayerState(): number
  destroy(): void
}
interface YTNamespace {
  Player: new (
    element: HTMLElement,
    options: {
      host?: string
      videoId: string
      width?: string
      height?: string
      playerVars?: Record<string, string | number>
      events?: {
        onReady?: (event: { target: YTPlayer }) => void
        onStateChange?: (event: { data: number; target: YTPlayer }) => void
        onError?: (event: { data: number }) => void
      }
    },
  ) => YTPlayer
}
declare global {
  interface Window {
    YT?: YTNamespace
    onYouTubeIframeAPIReady?: () => void
  }
}

const YT_ENDED = 0
const YT_PLAYING = 1

let apiPromise: Promise<YTNamespace> | null = null

// Whether the visitor has tapped, clicked or typed on the page yet (browsers only allow
// video with sound after that). Older browsers without the API are treated as "not yet".
function hasUserInteracted(): boolean {
  return Boolean(
    (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation?.hasBeenActive,
  )
}

// Loads YouTube's IFrame API script once per page, however many carousels ask for it.
function loadYouTubeApi(): Promise<YTNamespace> {
  if (window.YT?.Player) return Promise.resolve(window.YT)
  if (!apiPromise) {
    apiPromise = new Promise((resolve) => {
      const previous = window.onYouTubeIframeAPIReady
      window.onYouTubeIframeAPIReady = () => {
        previous?.()
        if (window.YT) resolve(window.YT)
      }
      const script = document.createElement('script')
      script.src = 'https://www.youtube.com/iframe_api'
      script.async = true
      document.head.appendChild(script)
    })
  }
  return apiPromise
}

// oar2 is YouTube's full-size cover in the video's own shape (vertical for Shorts).
// Not every video has one, so fall back to hqdefault, which always exists.
const thumbnail = (id: string) => `https://i.ytimg.com/vi/${id}/oar2.jpg`
const fallbackThumbnail = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`

function fallbackOnError(id: string) {
  return (event: React.SyntheticEvent<HTMLImageElement>) => {
    const img = event.currentTarget
    if (!img.src.endsWith('hqdefault.jpg')) img.src = fallbackThumbnail(id)
  }
}

interface VideoCarouselProps {
  videos: CarouselVideo[]
  className?: string
}

export function VideoCarousel({ videos, className }: VideoCarouselProps) {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(true)
  const sectionRef = useRef<HTMLDivElement>(null)
  const mountRef = useRef<HTMLDivElement>(null)
  const playerRef = useRef<YTPlayer | null>(null)
  const visibleRef = useRef(false)
  const skipTimer = useRef<number | undefined>(undefined)
  // True once the visitor presses Mute themselves; sound is never turned back on for them.
  const userMutedRef = useRef(false)
  // Last YouTube player state (playing, paused, ...).
  const stateRef = useRef(-1)
  // Sound has worked once on this device, so the video can resume with sound directly.
  const soundConfirmedRef = useRef(false)
  // The device refused sound without a tap on the video itself (iPhone/iPad), so stop retrying
  // automatically; the visitor can still try again with the Sound button.
  const soundBlockedRef = useRef(false)
  // Turn the sound on as soon as the current video is actually playing.
  const wantSoundRef = useRef(false)
  const soundCheckTimer = useRef<number | undefined>(undefined)
  const [soundHint, setSoundHint] = useState(false)
  const indexRef = useRef(0)
  const count = videos.length

  function go(step: number) {
    window.clearTimeout(skipTimer.current)
    setIndex((current) => (current + step + count) % count)
  }

  // Kept in a ref so the player's event handlers (bound once) always call the latest go().
  // Updated after every render, since go() is recreated on each one.
  const goRef = useRef(go)
  useEffect(() => {
    goRef.current = go
  })

  // Tries to turn the sound on. Videos always start muted (every device allows that, so they
  // reliably auto-play); sound is added once playing. iPhones and iPads block sound in an embedded
  // player unless the tap was on the video itself, and pause the video instead: if that happens,
  // go straight back to muted so it keeps playing.
  function tryUnmute({ fromButton = false } = {}) {
    const player = playerRef.current
    if (!player) return
    if (!fromButton && (userMutedRef.current || soundBlockedRef.current)) return
    if (stateRef.current !== YT_PLAYING) {
      wantSoundRef.current = true
      return
    }
    player.unMute()
    setMuted(false)
    window.clearTimeout(soundCheckTimer.current)
    soundCheckTimer.current = window.setTimeout(() => {
      if (playerRef.current !== player || !visibleRef.current) return
      if (stateRef.current === YT_PLAYING) {
        soundConfirmedRef.current = true
        setSoundHint(false)
        return
      }
      player.mute()
      setMuted(true)
      soundBlockedRef.current = true
      if (fromButton) setSoundHint(true)
      player.playVideo()
    }, 800)
  }

  // Playback follows the section: playing while it's on screen, muted and paused once the
  // visitor scrolls past it.
  function syncPlayback() {
    const player = playerRef.current
    if (!player) return
    if (visibleRef.current) {
      if (!soundConfirmedRef.current || userMutedRef.current) {
        player.mute()
        setMuted(true)
      }
      player.playVideo()
      // Browsers only allow sound after the visitor has tapped, clicked or typed on the page.
      if (hasUserInteracted()) tryUnmute()
    } else {
      wantSoundRef.current = false
      window.clearTimeout(soundCheckTimer.current)
      player.mute()
      setMuted(true)
      player.pauseVideo()
    }
  }
  const syncRef = useRef(syncPlayback)
  const tryUnmuteRef = useRef(() => tryUnmute())
  useEffect(() => {
    syncRef.current = syncPlayback
    tryUnmuteRef.current = () => tryUnmute()
  })

  // Load the player a little before the section scrolls into view, so it's ready in time.
  useEffect(() => {
    const node = sectionRef.current
    if (!node || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || !mountRef.current) return
        observer.disconnect()

        loadYouTubeApi().then((YT) => {
          if (playerRef.current || !mountRef.current) return
          // YouTube replaces the element it's given with an iframe, so give it a child
          // React doesn't manage, rather than the container React rendered.
          const target = document.createElement('div')
          mountRef.current.appendChild(target)
          playerRef.current = new YT.Player(target, {
            host: 'https://www.youtube-nocookie.com',
            videoId: videos[indexRef.current].id,
            width: '100%',
            height: '100%',
            playerVars: {
              autoplay: 0,
              mute: 1,
              playsinline: 1,
              rel: 0,
              modestbranding: 1,
              controls: 1,
            },
            events: {
              onReady: () => syncRef.current(),
              onStateChange: ({ data }) => {
                stateRef.current = data
                if (data === YT_PLAYING) {
                  setPlaying(true)
                  if (wantSoundRef.current) {
                    wantSoundRef.current = false
                    tryUnmuteRef.current()
                  }
                }
                // Finished: move on; after the last video, loop back to the first.
                if (data === YT_ENDED) goRef.current(1)
              },
              // Removed, private, blocked or failed to load: skip it rather than get stuck.
              onError: () => {
                window.clearTimeout(skipTimer.current)
                skipTimer.current = window.setTimeout(() => goRef.current(1), 1200)
              },
            },
          })
        })
      },
      { rootMargin: '300px 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
    // videos is static for the page; the player reads the current index through indexRef.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Track whether the section is actually on screen (a good part of it in view).
  useEffect(() => {
    const node = sectionRef.current
    if (!node || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting
        syncRef.current()
      },
      { threshold: 0.35 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    indexRef.current = index
    const player = playerRef.current
    if (!player) return
    // Swap the video inside the same player (no new iframe), and show this video's cover
    // until it actually starts playing, so changes never flash black.
    setPlaying(false)
    player.loadVideoById(videos[index].id)
    if (!visibleRef.current) player.pauseVideo()
  }, [index, videos])

  useEffect(() => {
    const timer = skipTimer
    const mount = mountRef.current
    const soundTimer = soundCheckTimer
    return () => {
      window.clearTimeout(timer.current)
      window.clearTimeout(soundTimer.current)
      playerRef.current?.destroy()
      playerRef.current = null
      if (mount) mount.innerHTML = ''
    }
  }, [])

  // Browsers allow sound after the visitor's first tap, click or key press. If that happens
  // while the section is on screen, turn the sound on (unless they chose Mute). If it
  // happens elsewhere on the page, the sound comes on when they reach the section instead.
  useEffect(() => {
    const events = ['pointerdown', 'keydown', 'touchstart'] as const
    function enableSound() {
      if (!visibleRef.current) return
      tryUnmuteRef.current()
    }
    events.forEach((name) => window.addEventListener(name, enableSound, { passive: true }))
    return () => events.forEach((name) => window.removeEventListener(name, enableSound))
  }, [])

  function toggleSound() {
    const player = playerRef.current
    if (!player) return
    if (muted) {
      userMutedRef.current = false
      soundBlockedRef.current = false
      tryUnmute({ fromButton: true })
    } else {
      player.mute()
      userMutedRef.current = true
      setMuted(true)
      setSoundHint(false)
    }
  }

  const current = videos[index]
  const prev = videos[(index - 1 + count) % count]
  const next = videos[(index + 1) % count]

  const arrowClass =
    'flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-green text-warm-white shadow-md transition-colors hover:bg-brand-yellow hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow focus-visible:ring-offset-2'

  return (
    <div
      ref={sectionRef}
      className={cn('relative', className)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Best MBA Expo videos"
    >
      <div className="flex items-center justify-center gap-3 sm:gap-6">
        <button type="button" onClick={() => go(-1)} className={arrowClass} aria-label="Previous video">
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* Previous / next previews, desktop only */}
        <button
          type="button"
          onClick={() => go(-1)}
          className="hidden aspect-[9/16] shrink-0 overflow-hidden rounded-[1.75rem] opacity-60 transition-opacity hover:opacity-90 lg:block lg:w-[240px] xl:w-[300px]"
          aria-label={`Play previous video: ${prev.title}`}
        >
          <img
            src={thumbnail(prev.id)}
            onError={fallbackOnError(prev.id)}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </button>

        <div
          className="relative aspect-[9/16] min-w-0 max-w-[300px] flex-1 overflow-hidden rounded-[1.75rem] bg-ink shadow-xl sm:max-w-[320px] lg:w-[240px] lg:max-w-none lg:flex-none xl:w-[300px]"
          aria-live="polite"
        >
          <div
            ref={mountRef}
            className="absolute inset-0 [&>iframe]:absolute [&>iframe]:inset-0 [&>iframe]:h-full [&>iframe]:w-full"
          />
          {/* Cover shown until the current video is actually playing. */}
          <img
            src={thumbnail(current.id)}
            onError={fallbackOnError(current.id)}
            alt={current.title}
            className={cn(
              'pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-500',
              playing ? 'opacity-0' : 'opacity-100',
            )}
          />
        </div>

        <button
          type="button"
          onClick={() => go(1)}
          className="hidden aspect-[9/16] shrink-0 overflow-hidden rounded-[1.75rem] opacity-60 transition-opacity hover:opacity-90 lg:block lg:w-[240px] xl:w-[300px]"
          aria-label={`Play next video: ${next.title}`}
        >
          <img
            src={thumbnail(next.id)}
            onError={fallbackOnError(next.id)}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </button>

        <button type="button" onClick={() => go(1)} className={arrowClass} aria-label="Next video">
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="mx-auto mt-6 min-h-[4.5rem] max-w-xl px-4 text-center" aria-live="polite">
        <p key={current.id} className="animate-reveal-in text-lg font-semibold text-ink motion-reduce:animate-none">
          {current.title}
        </p>
        {current.description && (
          <p
            key={`${current.id}-description`}
            className="mt-1.5 animate-reveal-in text-sm leading-relaxed text-muted-ink [animation-delay:80ms] motion-reduce:animate-none"
          >
            {current.description}
          </p>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
        <div className="flex items-center gap-2">
          {videos.map((video, i) => (
            <button
              key={`${video.id}-${i}`}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Play ${video.title}`}
              aria-current={i === index}
              className={cn(
                'h-2.5 rounded-full transition-all duration-300',
                i === index ? 'w-7 bg-brand-green' : 'w-2.5 bg-brand-green/25 hover:bg-brand-green/50',
              )}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={toggleSound}
          className="inline-flex items-center gap-1.5 rounded-full border border-neutral-border bg-white px-3.5 py-1.5 text-xs font-semibold text-ink shadow-sm transition-colors hover:border-brand-green hover:text-brand-green"
          aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
        >
          {muted ? (
            <VolumeX className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Volume2 className="h-4 w-4" aria-hidden="true" />
          )}
          {muted ? 'Sound on' : 'Mute'}
        </button>
      </div>
      {soundHint && (
        <p className="mt-3 text-center text-xs text-muted-ink" role="status">
          Your device needs a tap on the video's own speaker icon to play sound.
        </p>
      )}
    </div>
  )
}
