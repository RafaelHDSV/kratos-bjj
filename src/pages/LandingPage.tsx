import { Seo } from '@vieira/institucional'
import {
  Award,
  BadgeCheck,
  CalendarClock,
  CalendarDays,
  Check,
  ChevronDown,
  CircleHelp,
  Flame,
  ListChecks,
  MapPin,
  Menu,
  Shield,
  Target,
  Users,
  Wallet,
  X,
  type LucideIcon
} from 'lucide-react'
import { useMemo, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ScheduleGrid } from '@/components/ScheduleGrid'
import { Button } from '@/components/ui/button'
import { SITE } from '@/content/site'
import {
  resolveProfessorAlt,
  resolveProfessorUrl
} from '@/lib/cms/professor'
import { resolvePricing } from '@/lib/cms/pricing'
import { useCms } from '@/lib/cms/useCms'
import { whatsappHref } from '@/lib/whatsapp'

const MAPS_QUERY = 'Av. São João, 1325 - Bela Vista, Votorantim - SP'
const MAPS_EMBED = `https://maps.google.com/maps?q=${encodeURIComponent(MAPS_QUERY)}&hl=pt-BR&z=16&output=embed`
const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAPS_QUERY)}`

const NAV_LINKS: {
  href: string
  label: string
  icon: LucideIcon
}[] = [
  { href: '#fundadores', label: 'Fundadores', icon: BadgeCheck },
  { href: '#beneficios', label: 'Por que treinar', icon: Shield },
  { href: '#horarios', label: 'Horários', icon: CalendarClock },
  { href: '#equipe', label: 'Professor', icon: Award },
  { href: '#precos', label: 'Preços', icon: Wallet },
  { href: '#local', label: 'Local', icon: MapPin }
]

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

/** Marca WhatsApp (Simple Icons) — balão + fone legível em 20–28 px. */
function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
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

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-3 flex items-center gap-3 text-sm font-semibold tracking-[0.3em] text-gold uppercase">
      <span
        aria-hidden
        className="inline-block h-px w-8 bg-gradient-to-r from-gold to-transparent"
      />
      {children}
    </p>
  )
}

function SectionIcon({
  icon: Icon,
  label
}: {
  icon: LucideIcon
  label: string
}) {
  return (
    <span
      className="mb-4 inline-flex size-11 items-center justify-center rounded-md border border-gold/35 bg-gold/10 text-gold"
      title={label}
    >
      <Icon className="size-5" aria-hidden />
      <span className="sr-only">{label}</span>
    </span>
  )
}

const COACH_ICONS: Record<
  (typeof SITE.coachHighlights)[number]['icon'],
  LucideIcon
> = {
  award: Award,
  target: Target,
  users: Users,
  shield: Shield
}

const BENEFIT_ICONS: Record<
  (typeof SITE.benefits)[number]['icon'],
  LucideIcon
> = {
  shield: Shield,
  list: ListChecks,
  flame: Flame
}

const VIP_ICONS: Record<(typeof SITE.vipPerks)[number]['icon'], LucideIcon> = {
  calendar: CalendarDays,
  badge: BadgeCheck,
  users: Users
}

export function LandingPage() {
  const { links, schedules, gallery, siteCopy } = useCms()
  const whatsapp = links.whatsapp_url || '#'
  const instagram = links.instagram_url || '#'
  const maps = links.maps_url?.trim() || MAPS_LINK
  const coachPhoto = gallery[0]
  const pricing = useMemo(() => resolvePricing(siteCopy), [siteCopy])
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [menuOpen, setMenuOpen] = useState(false)

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <>
      <Seo title={SITE.seoTitle} description={SITE.seoDescription} />
      <div className="min-h-screen bg-background text-foreground">
        <span id="topo" className="sr-only">
          Topo
        </span>
        <nav className="sticky top-0 z-40 border-b border-border/80 bg-background/90 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3">
            <a
              href="#topo"
              className="flex min-h-11 items-center gap-3"
              onClick={(event) => {
                event.preventDefault()
                window.scrollTo({ top: 0, behavior: 'smooth' })
                if (window.location.hash) {
                  history.replaceState(null, '', window.location.pathname)
                }
              }}
            >
              <img
                src="/brand/logo.jpg"
                alt=""
                className="size-10 rounded-full object-cover ring-1 ring-gold/50"
              />
              <span className="font-[family-name:var(--font-display)] text-sm font-semibold tracking-[0.2em] text-gold uppercase">
                Kratos BJJ
              </span>
            </a>
            <div className="hidden items-center gap-4 text-sm font-medium tracking-wide text-muted-foreground uppercase xl:gap-5 lg:flex">
              {NAV_LINKS.map((item) => {
                const Icon = item.icon
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className="inline-flex items-center gap-1.5 hover:text-gold"
                  >
                    <Icon className="size-3.5 shrink-0 opacity-80" aria-hidden />
                    {item.label}
                  </a>
                )
              })}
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
                {NAV_LINKS.map((item) => {
                  const Icon = item.icon
                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        className="flex min-h-11 items-center gap-2.5 text-sm font-medium tracking-wide text-muted-foreground uppercase hover:text-gold"
                        onClick={closeMenu}
                      >
                        <Icon className="size-4 shrink-0 text-gold/80" aria-hidden />
                        {item.label}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
          ) : null}
        </nav>

        <header className="kb-frame relative isolate h-[calc(100dvh-4.5rem)] max-h-[calc(100dvh-4.5rem)] overflow-hidden border-b border-border">
          <img
            src="/brand/hero-atmosphere.jpg"
            alt=""
            width={1920}
            height={1080}
            decoding="async"
            className="absolute inset-0 size-full object-cover opacity-45"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,10,0.45)_0%,rgba(10,10,10,0.88)_65%,#0a0a0a_100%),radial-gradient(ellipse_at_top,rgba(201,162,39,0.18),transparent_55%)]"
          />
          <div className="relative mx-auto flex h-full max-w-6xl flex-col justify-end gap-4 overflow-hidden px-6 pt-6 pb-[calc(5.5rem+env(safe-area-inset-bottom))] sm:gap-6 sm:pb-12 md:pb-16">
            <BrandMark className="kb-fade-up size-20 rounded-full object-cover ring-2 ring-gold/60 sm:size-28" />
            <p className="kb-fade-up text-sm font-semibold tracking-[0.22em] text-gold uppercase">
              {SITE.openingEyebrow}
            </p>
            <h1 className="kb-fade-up font-[family-name:var(--font-display)] text-4xl font-bold tracking-wide text-foreground uppercase sm:text-6xl lg:text-7xl">
              {SITE.heroTitle}
            </h1>
            <p className="kb-fade-up-delay max-w-2xl text-base text-muted-foreground sm:text-lg lg:text-xl">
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
          <section id="fundadores" className="mx-auto max-w-6xl px-6 py-20">
            <div className="overflow-hidden rounded-xl border border-gold/35 bg-[linear-gradient(135deg,rgba(201,162,39,0.12)_0%,rgba(26,26,26,0.95)_42%,rgba(10,10,10,0.98)_100%)] ring-1 ring-gold/20">
              <div className="grid gap-0 lg:grid-cols-[1.15fr_minmax(0,22rem)]">
                <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
                  <Eyebrow>{SITE.vipEyebrow}</Eyebrow>
                  <h2 className="font-[family-name:var(--font-display)] text-3xl tracking-wide sm:text-4xl lg:text-5xl">
                    <span className="block text-foreground">
                      {SITE.vipTitleLine1}
                    </span>
                    <span className="block text-gold">{SITE.vipTitleLine2}</span>
                  </h2>
                  <p className="mt-5 max-w-xl text-muted-foreground">
                    {SITE.vipBody}
                  </p>

                  <ul className="mt-8 space-y-4">
                    {SITE.vipPerks.map((perk) => {
                      const Icon = VIP_ICONS[perk.icon]
                      return (
                        <li key={perk.title} className="flex gap-3">
                          <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-md border border-gold/35 bg-gold/10 text-gold">
                            <Icon className="size-4" aria-hidden />
                          </span>
                          <div className="min-w-0">
                            <p className="font-medium text-foreground">
                              {perk.title}
                            </p>
                            <p className="mt-0.5 text-sm text-muted-foreground">
                              {perk.body}
                            </p>
                          </div>
                        </li>
                      )
                    })}
                  </ul>
                </div>

                <aside className="flex flex-col justify-between border-t border-gold/25 bg-background/55 p-8 sm:p-10 lg:border-t-0 lg:border-l lg:border-gold/25">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">
                      A partir de
                    </p>
                    <p className="mt-3 flex items-baseline gap-1 font-[family-name:var(--font-display)] text-gold">
                      <span className="text-2xl">{SITE.vipPricePrefix}</span>
                      <span className="text-6xl leading-none tracking-tight sm:text-7xl">
                        {pricing.vipPrice}
                      </span>
                      <span className="text-lg text-muted-foreground">
                        {SITE.vipPriceSuffix}
                      </span>
                    </p>
                    <p className="mt-3 text-sm text-muted-foreground">
                      {SITE.vipPriceNote}
                    </p>
                  </div>

                  <div className="mt-10 space-y-3">
                    <Button asChild size="lg" className="w-full rounded-full">
                      <a
                        href={whatsappHref(whatsapp, pricing.vipCtaMessage)}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <WhatsAppIcon className="size-5" />
                        {SITE.vipCtaLabel}
                      </a>
                    </Button>
                    <p className="text-center text-xs text-muted-foreground">
                      {SITE.vipCtaHint}
                    </p>
                  </div>
                </aside>
              </div>
            </div>
          </section>

          <section
            id="beneficios"
            className="kb-mat border-y border-border bg-card/40"
          >
            <div className="mx-auto max-w-6xl px-6 py-20">
              <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-2xl">
                  <SectionIcon icon={Shield} label="Por que treinar" />
                  <Eyebrow>( 01 ) Por que treinar</Eyebrow>
                  <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-5xl">
                    <span className="block text-foreground">
                      {SITE.benefitsTitleLine1}
                    </span>
                    <span className="block text-muted-foreground">
                      {SITE.benefitsTitleLine2}
                    </span>
                  </h2>
                </div>
                <p className="max-w-md text-muted-foreground lg:pb-1 lg:text-right">
                  {SITE.benefitsIntro}
                </p>
              </div>

              <ul className="grid gap-4 lg:grid-cols-3">
                {SITE.benefits.map((item) => {
                  const Icon = BENEFIT_ICONS[item.icon]
                  return (
                    <li
                      key={item.title}
                      className="group relative flex flex-col overflow-hidden rounded-lg border border-border bg-background/70 p-6 transition-[border-color,background-color] duration-150 hover:border-gold/45 hover:bg-background"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <span className="flex size-11 items-center justify-center rounded-md border border-gold/35 bg-gold/10 text-gold">
                          <Icon className="size-5" aria-hidden />
                        </span>
                        <span className="font-[family-name:var(--font-display)] text-3xl leading-none text-gold/35 tabular-nums transition-colors group-hover:text-gold/60">
                          {item.n}
                        </span>
                      </div>
                      <p className="mt-6 text-xs font-semibold tracking-[0.22em] text-gold uppercase">
                        {item.eng}
                      </p>
                      <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl tracking-wide">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {item.body}
                      </p>
                      <span
                        aria-hidden
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                      />
                    </li>
                  )
                })}
              </ul>
            </div>
          </section>

          <section id="horarios" className="border-y border-border bg-background">
            <div className="mx-auto max-w-6xl px-6 py-20">
              <ScheduleGrid
                schedules={schedules}
                doubtsHref={whatsapp}
                doubtsLabel={SITE.scheduleDoubtsLabel}
              />
            </div>
          </section>

          <section id="equipe" className="kb-mat border-y border-border bg-card/30">
            <div className="mx-auto max-w-6xl px-6 py-20">
              <SectionIcon icon={Award} label="Professor" />
              <Eyebrow>( 03 ) Professor</Eyebrow>
              <h2 className="mb-10 font-[family-name:var(--font-display)] text-3xl sm:text-4xl">
                {SITE.galleryTitle}
              </h2>
              <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,22rem)_1fr] xl:grid-cols-[minmax(0,26rem)_1fr]">
                <figure className="relative mx-auto w-full max-w-md lg:mx-0 lg:sticky lg:top-28">
                  <img
                    src={resolveProfessorUrl(coachPhoto?.url)}
                    alt={resolveProfessorAlt(coachPhoto?.alt)}
                    width={1200}
                    height={1600}
                    decoding="async"
                    className="aspect-[3/4] w-full rounded-lg object-cover object-top ring-1 ring-gold/30"
                  />
                  <figcaption className="mt-3 flex items-center justify-between gap-3 text-xs tracking-[0.18em] text-muted-foreground uppercase">
                    <span>Kratos BJJ · Votorantim</span>
                    <span className="text-gold">Faixa-preta</span>
                  </figcaption>
                </figure>

                <div className="flex min-w-0 flex-col">
                  <p className="text-sm tracking-[0.25em] text-gold uppercase">
                    {SITE.coachRole}
                  </p>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-3xl sm:text-4xl">
                    {SITE.coachTitle}
                  </h3>
                  <p className="mt-5 text-lg text-foreground/90">
                    {SITE.coachLead}
                  </p>

                  <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                    {SITE.coachHighlights.map((item) => {
                      const Icon = COACH_ICONS[item.icon]
                      return (
                        <li
                          key={item.title}
                          className="flex gap-3 rounded-lg border border-border bg-background/70 p-4"
                        >
                          <span className="flex size-10 shrink-0 items-center justify-center rounded-md border border-gold/35 bg-gold/10 text-gold">
                            <Icon className="size-5" aria-hidden />
                          </span>
                          <div className="min-w-0">
                            <p className="font-medium text-foreground">
                              {item.title}
                            </p>
                            <p className="mt-1 text-sm text-muted-foreground">
                              {item.body}
                            </p>
                          </div>
                        </li>
                      )
                    })}
                  </ul>

                  <blockquote className="mt-8 border-l-2 border-gold/60 pl-4">
                    <p className="font-[family-name:var(--font-display)] text-lg leading-snug text-foreground/95 sm:text-xl">
                      “{SITE.coachQuote}”
                    </p>
                  </blockquote>

                  <div className="mt-8">
                    <Button asChild variant="outline" className="rounded-full">
                      <a href={instagram} target="_blank" rel="noreferrer">
                        <InstagramIcon className="size-5" />
                        {SITE.coachInstagramLabel}
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="precos" className="border-y border-border bg-background">
            <div className="mx-auto max-w-6xl px-6 py-20">
              <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-2xl">
                  <SectionIcon icon={Wallet} label="Preços" />
                  <Eyebrow>{SITE.pricingEyebrow}</Eyebrow>
                  <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-5xl">
                    <span className="block text-foreground">
                      {SITE.pricingTitleLine1}
                    </span>
                    <span className="block text-muted-foreground">
                      {SITE.pricingTitleLine2}
                    </span>
                  </h2>
                </div>
                <p className="max-w-md text-muted-foreground lg:pb-1 lg:text-right">
                  {SITE.pricingIntro}
                </p>
              </div>

              <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {pricing.pricingPlans.map((plan) => (
                  <li
                    key={plan.id}
                    className={`flex flex-col rounded-lg border p-6 ${
                      plan.featured
                        ? 'border-gold/50 bg-[linear-gradient(160deg,rgba(201,162,39,0.16)_0%,rgba(26,26,26,0.95)_55%)] ring-1 ring-gold/25'
                        : 'border-border bg-card/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-[family-name:var(--font-display)] text-xl tracking-wide">
                        {plan.name}
                      </h3>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[0.65rem] font-semibold tracking-[0.14em] uppercase ${
                          plan.featured
                            ? 'border-gold/50 text-gold'
                            : 'border-border text-muted-foreground'
                        }`}
                      >
                        {plan.badge}
                      </span>
                    </div>

                    <div className="mt-5">
                      {plan.price ? (
                        <p className="flex items-baseline gap-1 font-[family-name:var(--font-display)] text-gold">
                          <span className="text-lg">{plan.pricePrefix}</span>
                          <span className="text-5xl leading-none tracking-tight">
                            {plan.price}
                          </span>
                          <span className="text-sm text-muted-foreground">
                            {plan.priceSuffix}
                          </span>
                        </p>
                      ) : (
                        <p className="font-[family-name:var(--font-display)] text-2xl text-foreground">
                          {plan.priceLabel}
                        </p>
                      )}
                      <p className="mt-2 text-xs tracking-[0.14em] text-muted-foreground uppercase">
                        {plan.period}
                      </p>
                    </div>

                    <ul className="mt-6 flex flex-1 flex-col gap-2.5">
                      {plan.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex gap-2 text-sm text-muted-foreground"
                        >
                          <Check
                            className="mt-0.5 size-4 shrink-0 text-gold"
                            aria-hidden
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Button
                      asChild
                      className="mt-8 w-full rounded-full"
                      variant={plan.featured ? 'default' : 'outline'}
                    >
                      <a
                        href={whatsappHref(whatsapp, plan.ctaMessage)}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <WhatsAppIcon className="size-4" />
                        {plan.cta}
                      </a>
                    </Button>
                  </li>
                ))}
              </ul>

              <p className="mt-8 text-center text-xs text-muted-foreground">
                {SITE.pricingNote}
              </p>
            </div>
          </section>

          <section id="local" className="kb-mat border-y border-border bg-card/30">
            <div className="mx-auto max-w-6xl px-6 py-20">
              <SectionIcon icon={MapPin} label="Local" />
              <Eyebrow>{SITE.locationEyebrow}</Eyebrow>
              <h2 className="mb-4 font-[family-name:var(--font-display)] text-3xl sm:text-4xl">
                {SITE.locationTitle}
              </h2>
              <p className="max-w-2xl text-muted-foreground">
                {SITE.locationBody}
              </p>
              <div className="kb-frame mt-8 overflow-hidden rounded-lg border border-gold/25 bg-card ring-1 ring-gold/10">
                <div className="flex flex-wrap items-center gap-4 border-b border-border p-5">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-md border border-gold/35 bg-gold/10 text-gold">
                    <MapPin className="size-5" aria-hidden />
                  </span>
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
                <div className="relative aspect-[16/10] w-full border-t border-border bg-background sm:aspect-[21/9]">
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
            </div>
          </section>

          <section id="faq" className="border-t border-border bg-background">
            <div className="mx-auto max-w-3xl px-6 py-20">
              <SectionIcon icon={CircleHelp} label="Perguntas frequentes" />
              <Eyebrow>( 06 ) FAQ</Eyebrow>
              <h2 className="mb-8 font-[family-name:var(--font-display)] text-3xl">
                {SITE.faqTitle}
              </h2>
              <ul className="space-y-3">
                {pricing.faq.map((item, index) => {
                  const open = openFaq === index
                  return (
                    <li
                      key={item.q}
                      className="kb-rail rounded-lg border border-border bg-background/70 pl-3 transition-[border-color] duration-150 hover:border-gold/35"
                    >
                      <button
                        type="button"
                        className="flex min-h-11 w-full items-center justify-between gap-4 px-4 py-4 text-left"
                        onClick={() => setOpenFaq(open ? null : index)}
                        aria-expanded={open}
                      >
                        <span className="flex min-w-0 items-start gap-3">
                          <span className="mt-0.5 font-[family-name:var(--font-display)] text-sm text-gold/70 tabular-nums">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span className="font-medium">{item.q}</span>
                        </span>
                        <ChevronDown
                          className={`size-5 shrink-0 text-gold transition ${open ? 'rotate-180' : ''}`}
                        />
                      </button>
                      {open ? (
                        <p className="border-t border-border px-4 py-3 pl-[3.25rem] text-sm text-muted-foreground">
                          {item.a}
                        </p>
                      ) : null}
                    </li>
                  )
                })}
              </ul>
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
              <p className="mt-2 text-sm text-muted-foreground">
                © {new Date().getFullYear()} Kratos BJJ
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold tracking-[0.2em] text-gold uppercase">
                Navegação
              </p>
              <ul className="mt-3 space-y-0 text-sm text-muted-foreground">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="inline-flex min-h-8 items-center hover:text-gold"
                    >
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
              <ul className="mt-3 space-y-0 text-sm text-muted-foreground">
                <li>
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-8 items-center hover:text-gold"
                  >
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a
                    href={instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-8 items-center hover:text-gold"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="#local"
                    className="inline-flex min-h-8 items-center hover:text-gold"
                  >
                    Localização
                  </a>
                </li>
                <li>
                  <Link
                    to="/privacidade"
                    className="inline-flex min-h-8 items-center hover:text-gold"
                  >
                    Privacidade
                  </Link>
                </li>
                <li>
                  <Link
                    to="/termos"
                    className="inline-flex min-h-8 items-center hover:text-gold"
                  >
                    Termos
                  </Link>
                </li>
              </ul>
            </div>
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
          className="kb-cta-pulse fixed right-5 bottom-5 z-50 hidden size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/40 md:flex"
        >
          <WhatsAppIcon className="size-7" />
        </a>
      </div>
    </>
  )
}
