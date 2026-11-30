import { useId, useState, type FormEvent, type ReactNode } from 'react'
import { CalendarDays, CheckCircle2, ExternalLink, Lock, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PillCtaEndcap } from '@/components/ui/pill-cta-endcap'
import { isValidIndianPhone, buildWhatsAppUrl } from '@/lib/whatsapp'
import { saveLead, buildLeadNotes, buildLeadRef } from '@/lib/submitLead'
import { expoDetails } from '@/data/bestMbaExpo2026'

const FORM_ID = 'best-mba-expo-2026'

const QUALIFICATION_OPTIONS = [
  'BBA',
  'B.Com',
  'B.Sc',
  'B.E. / B.Tech',
  'BA',
  'Other graduation',
  'Post graduation',
  'Working professional',
]
const GRADUATION_YEAR_OPTIONS = ['2024 or earlier', '2025', '2026', '2027', '2028 or later']
const BUDGET_OPTIONS = ['Under ₹5 Lakh', '₹5–10 Lakh', '₹10–15 Lakh', 'Above ₹15 Lakh', 'Not sure yet']
const PREFERRED_LOCATION_OPTIONS = ['Gujarat', 'Pune', 'Mumbai', 'Bengaluru', 'Delhi NCR', 'Anywhere in India', 'Abroad / Dubai']
const COURSE_OPTIONS = ['MBA', 'PGDM', 'Executive MBA', 'Global / International management', 'Not sure yet']

interface Errors {
  name?: string
  phone?: string
  consent?: string
}

const fieldClass =
  'w-full rounded-md border border-neutral-border bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green'

function Field({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-ink">
        {label}
      </label>
      {children}
    </div>
  )
}

function SelectField({
  id,
  label,
  value,
  onChange,
  options,
}: {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  options: string[]
}) {
  return (
    <Field id={id} label={label}>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={fieldClass}>
        <option value="">Select</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </Field>
  )
}

export function EventRegistrationForm({ className }: { className?: string }) {
  const formId = useId()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [qualification, setQualification] = useState('')
  const [graduationYear, setGraduationYear] = useState('')
  const [course, setCourse] = useState('')
  const [city, setCity] = useState('')
  const [budget, setBudget] = useState('')
  const [preferredLocation, setPreferredLocation] = useState('')
  const [consent, setConsent] = useState(false)
  const [errors, setErrors] = useState<Errors>({})
  const [leadId, setLeadId] = useState<string | null>(null)

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const nextErrors: Errors = {}
    if (!name.trim()) nextErrors.name = 'Name is required.'
    if (!phone.trim()) nextErrors.phone = 'Mobile number is required.'
    else if (!isValidIndianPhone(phone)) nextErrors.phone = 'Enter a valid 10-digit number.'
    if (!consent) nextErrors.consent = 'Please agree to receive event communications to register.'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    const id = saveLead({
      formId: FORM_ID,
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      notes: buildLeadNotes({
        Event: 'Best MBA Expo 2026',
        Qualification: qualification,
        'Graduation Year': graduationYear,
        'Interested Course': course,
        Budget: budget,
        'Preferred College Location': preferredLocation,
        City: city.trim(),
      }),
    })
    setLeadId(id)
  }

  if (leadId) {
    const whatsAppUrl = buildWhatsAppUrl(
      [
        "Hi, I've registered for Best MBA Expo 2026 (20 December, Surat).",
        `Name: ${name.trim()}`,
        `Ref: ${buildLeadRef(FORM_ID, leadId)}`,
      ].join('\n'),
    )

    return (
      <div className={className} role="status">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-green-tint text-brand-green">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </span>
        <p className="mt-4 text-lg font-bold text-ink">You're registered, {name.trim()}!</p>
        <p className="mt-1 text-sm text-muted-ink">
          We've saved your registration for Best MBA Expo 2026. Our team will reach out with event updates and
          admission guidance.
        </p>
        <div className="mt-4 space-y-2 rounded-2xl bg-green-tint p-4 text-sm text-ink">
          <p className="flex items-center gap-2">
            <CalendarDays className="h-4 w-4 shrink-0 text-brand-green" aria-hidden="true" />
            {expoDetails.dateLabel} · {expoDetails.shortTimeLabel}
          </p>
          <p className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" aria-hidden="true" />
            {expoDetails.venueName}, Piplod, Surat
          </p>
        </div>
        <a
          href={whatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-location="expo-registration-whatsapp"
          className="group mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-brand-green py-2.5 pl-2 pr-5 text-sm font-semibold text-warm-white transition-colors hover:bg-brand-green/90"
        >
          <PillCtaEndcap tone="yellow" icon={ExternalLink} className="transition-transform duration-300 group-hover:-translate-x-0.5" />
          Confirm on WhatsApp
        </a>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className={className} noValidate>
      <p className="text-lg font-bold text-ink">Register for free</p>
      <p className="mt-1 text-sm text-muted-ink">
        Best MBA Expo 2026 · {expoDetails.shortDateLabel} · {expoDetails.shortTimeLabel} · Surat
      </p>

      <div className="mt-4 grid gap-3">
        <Field id={`${formId}-name`} label="Full name">
          <input id={`${formId}-name`} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className={fieldClass} />
          {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
        </Field>

        <div className="grid gap-3 sm:grid-cols-2">
          <Field id={`${formId}-phone`} label="Mobile number">
            <input
              id={`${formId}-phone`}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              inputMode="numeric"
              autoComplete="tel"
              placeholder="10-digit mobile number"
              className={fieldClass}
            />
            {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
          </Field>

          <Field id={`${formId}-email`} label="Email address">
            <input
              id={`${formId}-email`}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              className={fieldClass}
            />
          </Field>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <SelectField
            id={`${formId}-qualification`}
            label="Current qualification"
            value={qualification}
            onChange={setQualification}
            options={QUALIFICATION_OPTIONS}
          />
          <SelectField
            id={`${formId}-graduation-year`}
            label="Graduation year"
            value={graduationYear}
            onChange={setGraduationYear}
            options={GRADUATION_YEAR_OPTIONS}
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <SelectField
            id={`${formId}-course`}
            label="Interested course"
            value={course}
            onChange={setCourse}
            options={COURSE_OPTIONS}
          />
          <Field id={`${formId}-city`} label="Your city">
            <input
              id={`${formId}-city`}
              value={city}
              onChange={(e) => setCity(e.target.value)}
              autoComplete="address-level2"
              className={fieldClass}
            />
          </Field>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <SelectField
            id={`${formId}-budget`}
            label="Approximate budget"
            value={budget}
            onChange={setBudget}
            options={BUDGET_OPTIONS}
          />
          <SelectField
            id={`${formId}-preferred-location`}
            label="Preferred college location"
            value={preferredLocation}
            onChange={setPreferredLocation}
            options={PREFERRED_LOCATION_OPTIONS}
          />
        </div>

        <div>
          <label className="flex items-start gap-2.5 text-sm text-muted-ink">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 accent-brand-green"
            />
            I agree to receive event registration and admission-related communications from Best Career Counselling.
          </label>
          {errors.consent && <p className="mt-1 text-sm text-red-600">{errors.consent}</p>}
        </div>
      </div>

      <Button type="submit" className="mt-4 h-auto w-full bg-brand-yellow py-2.5 text-ink hover:bg-brand-yellow/90">
        Register now – it's free
      </Button>

      <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-muted-ink">
        <Lock className="h-3 w-3" aria-hidden="true" />
        Your information is used only for this event and admission guidance.
      </p>
    </form>
  )
}
