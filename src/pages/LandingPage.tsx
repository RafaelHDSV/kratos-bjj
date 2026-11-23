import { VisitCountFooter } from '@vieira/analytics/react'
import { Seo } from '@vieira/institucional'
import { ChevronDown, MapPin, Menu, X } from 'lucide-react'
import { useMemo, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { SITE } from '@/content/site'
import { useCms } from '@/lib/cms/useCms'
import type { ScheduleRow } from '@/lib/supabase/types'

const MAPS_QUERY = 'Av. São João, 1325 - Bela Vista, Votorantim - SP'
const MAPS_EMBED = `https://maps.google.com/maps?q=${encodeURIComponent(MAPS_QUERY)}&hl=pt-BR&z=16&output=embed`
const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAPS_QUERY)}`

const NAV_LINKS = [
  { href: '#fundadores', label: 'Fundadores' },
  { href: '#beneficios', label: 'Benefícios' },
  { href: '#modalidades', label: 'Modalidades' },
  { href: '#horarios', label: 'Horários' },
  { href: '#equipe', label: 'Equipe' },
  { href: '#local', label: 'Local' }
] as const

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.464-.687-1.464-.687-.212-.137-.468-.175-.708-.094-.24.08-.71.32-1.094.55-.385.23-.72.35-1.09.295-.37-.055-.77-.24-1.24-.55-1.35-.9-2.22-2.36-2.48-2.72-.26-.36-.02-.55.2-.73.18-.15.4-.39.6-.58.2-.2.26-.34.4-.57.13-.22.07-.42-.03-.58-.1-.17-.7-1.68-.96-2.3-.25-.6-.5-.52-.7-.53h-.6c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.87 1.22 3.07c.15.2 2.1 3.2 5.08 4.48.7.3 1.25.48 1.68.62.7.22 1.34.19 1.85.12.56-.08 1.73-.7 1.97-1.38.24-.67.24-1.25.17-1.37-.07-.12-.27-.2-.57-.34z" />
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.84 14.25c-.24.68-1.42 1.25-1.97 1.33-.53.08-1.2.11-1.94-.12-.45-.14-1.02-.33-1.75-.64-3.07-1.33-5.06-4.42-5.22-4.62-.15-.2-1.25-1.66-1.25-3.17 0-1.5.79-2.24 1.07-2.55.28-.3.61-.38.82-.38h.59c.19 0 .45 0 .68.52.24.55.81 1.98.88 2.12.07.14.12.3.02.49-.1.18-.15.3-.29.46-.15.15-.31.34-.44.46-.15.15-.3.31-.13.6.17.3.76 1.25 1.63 2.03 1.12 1 2.07 1.31 2.36 1.46.3.15.47.12.64-.07.17-.2.73-.85.93-1.14.2-.3.4-.24.67-.14.28.1 1.76.83 2.06.98.3.15.5.22.57.34.08.12.08.7-.17 1.37z" />
    </svg>
  )
}

function BrandMark({ className }: { className?: string }) {
  return (
    <img
      src="/brand/logo.jpg"
      alt="Kratos BJJ"
      className={className}
      width={160}
      height={160}
    />
  )
}

function formatTime(value: string) {
  return value.slice(0, 5)
}

function publicNotes(notes: string) {
  const trimmed = notes.trim()
  if (!trimmed) return null
  if (/^rascunho/i.test(trimmed)) return null
  return trimmed
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-3 text-sm font-semibold tracking-[0.3em] text-gold uppercase">
      {children}
    </p>
  )
}

function groupSchedulesByDay(rows: ScheduleRow[]) {
  const map = new Map<string, ScheduleRow[]>()
  for (const row of rows) {
    const list = map.get(row.day) ?? []
    list.push(row)
    map.set(row.day, list)
  }
  return [...map.entries()]
}

export function LandingPage() {
  const { links, schedules, gallery } = useCms()
  const whatsapp = links.whatsapp_url || '#'
  const instagram = links.instagram_url || '#'
  const maps = links.maps_url?.trim() || MAPS_LINK
  const coachPhoto = gallery[0]
  const teamPhotos = gallery.slice(1)
  const byDay = useMemo(() => groupSchedulesByDay(schedules), [schedules])
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [menuOpen, setMenuOpen] = useState(false)

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <>
      <Seo title="Kratos BJJ | Jiu-jitsu Votorantim" description={SITE.heroLead} />
      <div className="min-h-screen bg-background text-foreground">
        <nav className="sticky top-0 z-40 border-b border-border/80 bg-background/90 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3">
            <a href="#topo" className="flex min-h-11 items-center gap-3">
              <img
                src="/brand/logo.jpg"
                alt=""
                className="size-10 rounded-full object-cover ring-1 ring-gold/50"
              />
              <span className="font-[family-name:var(--font-display)] text-sm font-semibold tracking-[0.2em] text-gold uppercase">
                Kratos BJJ
              </span>
            </a>
            <div className="hidden items-center gap-5 text-sm font-medium tracking-wide text-muted-foreground uppercase lg:flex">
              {NAV_LINKS.map((item) => (
                <a key={item.href} href={item.href} className="hover:text-gold">
                  {item.label}
                </a>
              ))}
            </div>
            <Button
              type="button"
              variant="outline"
              className="lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="nav-mobile"
              aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </Button>
          </div>
          {menuOpen ? (
            <div
              id="nav-mobile"
              className="border-t border-border px-6 py-4 lg:hidden"
            >
              <ul className="flex flex-col gap-1">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="flex min-h-11 items-center text-sm font-medium tracking-wide text-muted-foreground uppercase hover:text-gold"
                      onClick={closeMenu}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </nav>

        <header
          id="topo"
          className="relative isolate min-h-[92vh] overflow-hidden border-b border-border"
        >
          <img
            src="/brand/hero-atmosphere.jpg"
            alt=""
            className="absolute inset-0 size-full object-cover opacity-45"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,10,0.45)_0%,rgba(10,10,10,0.88)_65%,#0a0a0a_100%),radial-gradient(ellipse_at_top,rgba(201,162,39,0.18),transparent_55%)]"
          />
          <div className="relative mx-auto flex min-h-[92vh] max-w-6xl flex-col justify-end gap-6 px-6 pb-20 pt-28 sm:gap-8">
            <BrandMark className="kb-fade-up size-24 rounded-full object-cover ring-2 ring-gold/60 sm:size-32" />
            <p className="kb-fade-up text-sm font-semibold tracking-[0.22em] text-gold uppercase">
              {SITE.openingEyebrow}
            </p>
            <h1 className="kb-fade-up font-[family-name:var(--font-display)] text-5xl font-bold tracking-wide text-foreground uppercase sm:text-7xl">
              {SITE.heroTitle}
            </h1>
            <p className="kb-fade-up-delay max-w-2xl text-lg text-muted-foreground sm:text-xl">
              {SITE.heroLead}
            </p>
            <div className="kb-fade-up-delay flex flex-wrap gap-3">
              <Button asChild size="lg" className="kb-cta-pulse rounded-full px-8">
                <a href={whatsapp} target="_blank" rel="noreferrer">
                  {SITE.heroCtaLabel}
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full px-8">
                <a href={instagram} target="_blank" rel="noreferrer">
                  <InstagramIcon className="size-5" />
                  {SITE.heroSecondaryLabel}
                </a>
              </Button>
            </div>
          </div>
        </header>

        <main>
          <section
            id="abertura"
            className="border-b border-border bg-card/50"
          >
            <div className="mx-auto grid max-w-6xl gap-6 px-6 py-14 md:grid-cols-[1fr_auto] md:items-center">
              <div>
                <p className="text-sm font-semibold tracking-[0.25em] text-gold uppercase">
                  Abertura
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-3xl">
                  {SITE.openingTitle}
                </h2>
                <p className="mt-3 max-w-xl text-muted-foreground">
                  {SITE.openingBody}
                </p>
              </div>
              <Button asChild size="lg" className="rounded-full">
                <a href={whatsapp} target="_blank" rel="noreferrer">
                  <WhatsAppIcon className="size-5" />
                  Lista VIP
                </a>
              </Button>
            </div>
          </section>

          <section id="fundadores" className="mx-auto max-w-6xl px-6 py-20">
            <Eyebrow>{SITE.vipEyebrow}</Eyebrow>
            <h2 className="mb-4 font-[family-name:var(--font-display)] text-3xl text-gold sm:text-4xl">
              {SITE.vipTitle}
            </h2>
            <p className="max-w-2xl text-muted-foreground">{SITE.vipBody}</p>
            <Button asChild className="mt-8 rounded-full">
              <a href={whatsapp} target="_blank" rel="noreferrer">
                {SITE.midCtaLabel}
              </a>
            </Button>
          </section>

          <section
            id="beneficios"
            className="border-y border-border bg-card/40"
          >
            <div className="mx-auto max-w-6xl px-6 py-20">
              <Eyebrow>( 01 ) Por que treinar</Eyebrow>
              <h2 className="mb-4 font-[family-name:var(--font-display)] text-3xl sm:text-4xl">
                {SITE.benefitsTitle}
              </h2>
              <p className="mb-12 max-w-2xl text-muted-foreground">
                {SITE.benefitsIntro}
              </p>
              <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {SITE.benefits.map((item) => (
                  <li
                    key={item.title}
                    className="rounded-lg border border-border bg-background/60 p-6"
                  >
                    <p className="text-sm tracking-[0.2em] text-gold">
                      {item.n} · {item.eng}
                    </p>
                    <h3 className="mt-3 font-[family-name:var(--font-display)] text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {item.body}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="border-b border-gold/20 bg-[linear-gradient(120deg,rgba(201,162,39,0.12),transparent_55%)]">
            <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-16 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="font-[family-name:var(--font-display)] text-3xl text-gold sm:text-4xl">
                  {SITE.midCtaTitle}
                </h2>
                <p className="mt-3 max-w-xl text-muted-foreground">
                  {SITE.midCtaBody}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button asChild size="lg" className="rounded-full">
                  <a href={whatsapp} target="_blank" rel="noreferrer">
                    {SITE.midCtaLabel}
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-full">
                  <a href={whatsapp} target="_blank" rel="noreferrer">
                    WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          </section>

          <section id="modalidades" className="mx-auto max-w-6xl px-6 py-20">
            <Eyebrow>( 02 ) Modalidades</Eyebrow>
            <h2 className="mb-4 font-[family-name:var(--font-display)] text-3xl sm:text-4xl">
              {SITE.modalitiesTitle}
            </h2>
            <p className="mb-10 max-w-2xl text-muted-foreground">
              {SITE.modalitiesIntro}
            </p>
            <div className="grid gap-6 md:grid-cols-3">
              {SITE.modalities.map((m) => (
                <article
                  key={m.title}
                  className="rounded-lg border border-gold/30 bg-[linear-gradient(160deg,rgba(201,162,39,0.08),transparent_55%)] p-6"
                >
                  <p className="text-sm tracking-[0.25em] text-gold">
                    {m.tag} · {m.subtitle}
                  </p>
                  <h3 className="mt-3 font-[family-name:var(--font-display)] text-2xl">
                    {m.title}
                  </h3>
                  <p className="mt-3 text-sm text-muted-foreground">{m.body}</p>
                </article>
              ))}
            </div>
          </section>

          <section id="horarios" className="border-y border-border bg-card/30">
            <div className="mx-auto max-w-6xl px-6 py-20">
              <Eyebrow>( 03 ) Grade</Eyebrow>
              <h2 className="mb-8 font-[family-name:var(--font-display)] text-3xl">
                Horários
              </h2>
              <div className="grid gap-4 md:grid-cols-2">
                {byDay.map(([day, rows]) => (
                  <article
                    key={day}
                    className="rounded-lg border border-border bg-background/70 p-5"
                  >
                    <h3 className="font-[family-name:var(--font-display)] text-xl text-gold">
                      {day}
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {rows.map((row) => {
                        const notes = publicNotes(row.notes)
                        return (
                          <li
                            key={row.id}
                            className="flex flex-wrap items-baseline justify-between gap-2 border-t border-border pt-3 first:border-0 first:pt-0"
                          >
                            <div>
                              <p className="font-medium">{row.cohort}</p>
                              {notes ? (
                                <p className="text-sm text-muted-foreground">
                                  {notes}
                                </p>
                              ) : null}
                            </div>
                            <p className="text-gold">
                              {formatTime(row.starts_at)} –{' '}
                              {formatTime(row.ends_at)}
                            </p>
                          </li>
                        )
                      })}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section id="equipe" className="mx-auto max-w-6xl px-6 py-20">
            <Eyebrow>( 04 ) Equipe</Eyebrow>
            <h2 className="mb-10 font-[family-name:var(--font-display)] text-3xl sm:text-4xl">
              {SITE.galleryTitle}
            </h2>
            <div className="grid items-stretch gap-8 md:grid-cols-[0.95fr_1.05fr]">
              <img
                src={coachPhoto?.url ?? '/gallery/professor-rodrigo.jpg'}
                alt={coachPhoto?.alt ?? 'Professor Rodrigo — Kratos BJJ'}
                className="aspect-[4/5] w-full rounded-lg object-cover ring-1 ring-gold/30"
              />
              <div className="flex flex-col justify-center">
                <p className="text-sm tracking-[0.25em] text-gold uppercase">
                  {SITE.coachRole}
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-3xl">
                  {SITE.coachTitle}
                </h3>
                <p className="mt-4 text-muted-foreground">{SITE.coachBody}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {SITE.coachTags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-gold/40 px-3 py-1 text-sm text-gold"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            {teamPhotos.length ? (
              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {teamPhotos.map((item) => (
                  <figure
                    key={item.id}
                    className="overflow-hidden rounded-lg border border-border bg-card"
                  >
                    <img
                      src={item.url}
                      alt={item.alt}
                      className="aspect-[4/5] w-full object-cover"
                      loading="lazy"
                    />
                    <figcaption className="px-4 py-3 text-sm text-muted-foreground">
                      {item.alt}
                    </figcaption>
                  </figure>
                ))}
              </div>
            ) : null}
          </section>

          <section id="faq" className="border-y border-border bg-card/40">
            <div className="mx-auto max-w-3xl px-6 py-20">
              <h2 className="mb-8 font-[family-name:var(--font-display)] text-3xl">
                {SITE.faqTitle}
              </h2>
              <ul className="space-y-3">
                {SITE.faq.map((item, index) => {
                  const open = openFaq === index
                  return (
                    <li
                      key={item.q}
                      className="rounded-lg border border-border bg-background/70"
                    >
                      <button
                        type="button"
                        className="flex min-h-11 w-full items-center justify-between gap-4 px-4 py-4 text-left"
                        onClick={() => setOpenFaq(open ? null : index)}
                        aria-expanded={open}
                      >
                        <span className="font-medium">{item.q}</span>
                        <ChevronDown
                          className={`size-5 shrink-0 text-gold transition ${open ? 'rotate-180' : ''}`}
                        />
                      </button>
                      {open ? (
                        <p className="border-t border-border px-4 py-3 text-sm text-muted-foreground">
                          {item.a}
                        </p>
                      ) : null}
                    </li>
                  )
                })}
              </ul>
            </div>
          </section>

          <section id="local" className="mx-auto max-w-6xl px-6 py-20">
            <Eyebrow>{SITE.locationEyebrow}</Eyebrow>
            <h2 className="mb-4 font-[family-name:var(--font-display)] text-3xl sm:text-4xl">
              {SITE.locationTitle}
            </h2>
            <p className="max-w-2xl text-muted-foreground">{SITE.locationBody}</p>
            <div className="mt-8 overflow-hidden rounded-lg border border-border bg-card">
              <div className="flex flex-wrap items-center gap-4 border-b border-border p-5">
                <MapPin className="size-6 shrink-0 text-gold" aria-hidden />
                <div className="min-w-0 flex-1">
                  <p className="font-[family-name:var(--font-display)] text-lg">
                    {SITE.locationPlace}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {SITE.locationDetail}
                  </p>
                </div>
                <Button asChild variant="outline" className="rounded-full">
                  <a href={maps} target="_blank" rel="noreferrer">
                    {SITE.locationMapsLabel}
                  </a>
                </Button>
              </div>
              <div className="relative aspect-[16/10] w-full bg-muted sm:aspect-[21/9]">
                <iframe
                  title="Mapa — Kratos BJJ"
                  src={MAPS_EMBED}
                  className="absolute inset-0 size-full border-0 grayscale-[0.15] contrast-[1.05]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </section>
        </main>

        <footer className="border-t border-border px-6 py-12 pb-28 md:pb-12">
          <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
            <div>
              <div className="flex items-center gap-3">
                <img
                  src="/brand/logo.jpg"
                  alt=""
                  className="size-12 rounded-full object-cover ring-1 ring-gold/40"
                />
                <p className="font-[family-name:var(--font-display)] tracking-wide text-gold uppercase">
                  Kratos BJJ
                </p>
              </div>
              <p className="mt-4 max-w-sm text-sm text-muted-foreground">
                {SITE.footerNote}
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold tracking-[0.2em] text-gold uppercase">
                Navegação
              </p>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="hover:text-gold">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-sm font-semibold tracking-[0.2em] text-gold uppercase">
                Contato
              </p>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li>
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-gold"
                  >
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a
                    href={instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-gold"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a href="#local" className="hover:text-gold">
                    Localização
                  </a>
                </li>
                <li>
                  <Link to="/privacidade" className="hover:text-gold">
                    Privacidade
                  </Link>
                </li>
                <li>
                  <Link to="/termos" className="hover:text-gold">
                    Termos
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="mx-auto mt-10 flex max-w-6xl flex-col gap-2 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Kratos BJJ</p>
            <VisitCountFooter projectKey="kratos-bjj" />
          </div>
        </footer>

        <div className="fixed inset-x-0 bottom-0 z-50 border-t border-gold/30 bg-background/95 p-3 backdrop-blur md:hidden">
          <Button asChild className="kb-cta-pulse w-full rounded-full" size="lg">
            <a href={whatsapp} target="_blank" rel="noreferrer">
              <WhatsAppIcon className="size-5" />
              {SITE.stickyCta}
            </a>
          </Button>
        </div>

        <a
          href={whatsapp}
          target="_blank"
          rel="noreferrer"
          aria-label="Falar no WhatsApp"
          className="kb-cta-pulse fixed right-5 bottom-5 z-50 hidden size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30 md:flex"
        >
          <WhatsAppIcon className="size-7" />
        </a>
      </div>
    </>
  )
}
