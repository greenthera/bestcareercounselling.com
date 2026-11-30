import { useState } from 'react'
import { PlaceholderVisual } from '@/components/ui/placeholder-visual'
import { ImageLightbox } from '@/components/ui/image-lightbox'
import { Reveal } from '@/components/ui/reveal'
import { cn } from '@/lib/utils'
import officeSurat from '@/assets/career-counselling-event-conversation.webp'
import oneOnOne from '@/assets/career-counselling-group-discussion.webp'
import parentWorkshop from '@/assets/career-counselling-small-group.webp'
import teamAtWork from '@/assets/career-counselling-table-discussion.webp'
import talkingWithStudents from '@/assets/career-guidance-networking-event.webp'
import reviewingDocuments from '@/assets/career-counselling-workshop-discussion.webp'

const PHOTOS = [
  { label: 'A counsellor speaking with event attendees', src: officeSurat, tile: 'lg:col-span-2 lg:row-span-2' },
  { label: 'A counsellor leading a group discussion', src: oneOnOne, tile: 'lg:col-span-2 lg:row-span-1' },
  { label: 'A small-group counselling discussion', src: parentWorkshop, tile: 'lg:col-span-1 lg:row-span-1' },
  { label: 'A counsellor speaking with a seated group', src: teamAtWork, tile: 'lg:col-span-1 lg:row-span-1' },
  { label: 'Participants talking at a career guidance event', src: talkingWithStudents, tile: 'lg:col-span-2 lg:row-span-1' },
  { label: 'A group discussing materials at a workshop', src: reviewingDocuments, tile: 'lg:col-span-2 lg:row-span-1' },
]

interface AdmissionsGalleryProps {
  heading?: string
  /** The highlighted (green) end of the heading. */
  highlight?: string
  description?: string
  /** Optional list of named events, shown as tags under the description. */
  pastEvents?: string[]
  /** Overrides the section's default spacing/width classes. */
  className?: string
}

export function AdmissionsGallery({
  heading = 'Moments from our',
  highlight = 'events',
  description = "A look back at the sessions, seminars, and gatherings we've been part of.",
  pastEvents,
  className,
}: AdmissionsGalleryProps = {}) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  return (
    <section className={cn('mx-auto max-w-7xl px-4 py-14 md:px-8 md:py-20', className)}>
      <Reveal>
        <h2 className="text-center text-3xl font-bold text-ink md:text-4xl">
          {heading} <span className="text-brand-green">{highlight}</span>
        </h2>
        <p className="mt-2 text-center text-muted-ink">
          {description}
        </p>
        {pastEvents && pastEvents.length > 0 && (
          <ul className="mx-auto mt-5 flex max-w-4xl flex-wrap justify-center gap-2">
            {pastEvents.map((event) => (
              <li key={event} className="rounded-full bg-green-tint px-3.5 py-1.5 text-sm font-medium text-brand-green">
                {event}
              </li>
            ))}
          </ul>
        )}
      </Reveal>

      <div className="mt-9 grid grid-cols-2 gap-3.5 lg:grid-cols-4 lg:auto-rows-[240px] lg:gap-4">
        {PHOTOS.map((photo, index) => (
          <Reveal key={photo.label} delay={index * 90} className={cn('aspect-square lg:aspect-auto', photo.tile)}>
            <button
              type="button"
              onClick={() => setLightboxIndex(index)}
              className="group h-full w-full overflow-hidden rounded-[1.375rem] border border-neutral-border shadow-sm transition-shadow duration-300 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2"
              aria-label={`View photo: ${photo.label}`}
            >
              <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105">
                <PlaceholderVisual label={photo.label} src={photo.src} sizes="(min-width: 1024px) 640px, 50vw" />
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      <ImageLightbox
        images={PHOTOS.map((photo) => ({ src: photo.src, alt: photo.label }))}
        index={lightboxIndex}
        onIndexChange={setLightboxIndex}
      />
    </section>
  )
}
