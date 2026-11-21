import { VisitCountFooter } from '@vieira/analytics/react'
import { Seo, SiteFooter } from '@vieira/institucional'
import { MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCms } from '@/lib/cms/useCms'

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

function formatTime(value: string) {
  return value.slice(0, 5)
}

export function LandingPage() {
  const { loading, copy, links, schedules, fromFallback } = useCms()
  const whatsapp = links.whatsapp_url || '#'
  const instagram = links.instagram_url || '#'

  return (
    <>
      <Seo
        title="Kratos BJJ | Jiu-jitsu Votorantim"
        description={copy.hero_sub}
      />
      <div className="min-h-screen bg-background text-foreground">
        <header className="relative isolate overflow-hidden border-b border-border">
          <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(201,162,39,0.18),_transparent_55%),linear-gradient(180deg,#0a0a0a_0%,#121212_100%)]"
          />
          <div className="relative mx-auto flex min-h-[88vh] max-w-5xl flex-col justify-end gap-8 px-6 pb-16 pt-24">
            <p className="kb-fade-up text-xs font-semibold uppercase tracking-[0.35em] text-gold">
              Votorantim · SP
            </p>
            <h1 className="kb-fade-up text-5xl font-bold uppercase text-foreground sm:text-7xl">
              {copy.hero_headline}
            </h1>
            <p className="kb-fade-up-delay max-w-xl text-lg text-muted-foreground">
              {copy.hero_sub}
            </p>
            <div className="kb-fade-up-delay flex flex-wrap gap-3">
              <Button asChild size="lg" className="kb-cta-pulse">
                <a href={whatsapp} target="_blank" rel="noreferrer">
                  <MessageCircle className="size-5" />
                  {copy.hero_cta_label}
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={instagram} target="_blank" rel="noreferrer">
                  <InstagramIcon className="size-5" />
                  Instagram
                </a>
              </Button>
            </div>
            {fromFallback && !loading ? (
              <p className="text-xs text-muted-foreground">
                Conteúdo local (CMS indisponível ou sem env).
              </p>
            ) : null}
          </div>
        </header>

        <main>
          <section className="mx-auto max-w-5xl px-6 py-20">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
              Aluno fundador
            </p>
            <h2 className="mb-4 text-3xl text-gold sm:text-4xl">
              {copy.vip_title}
            </h2>
            <p className="max-w-2xl text-muted-foreground">{copy.vip_body}</p>
          </section>

          <section className="border-y border-border bg-card/40">
            <div className="mx-auto grid max-w-5xl gap-10 px-6 py-20 md:grid-cols-2">
              <div>
                <h2 className="mb-4 text-3xl">{copy.modalities_title}</h2>
                <p className="text-muted-foreground">{copy.modalities_body}</p>
              </div>
              <div>
                <h2 className="mb-4 text-3xl">{copy.benefits_title}</h2>
                <p className="text-muted-foreground">{copy.benefits_body}</p>
              </div>
            </div>
          </section>

          <section className="mx-auto max-w-5xl px-6 py-20">
            <h2 className="mb-8 text-3xl">Horários</h2>
            <div className="overflow-x-auto rounded-lg border border-border">
              <table className="w-full min-w-[32rem] text-left text-sm">
                <thead className="bg-card text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3 font-medium">Dia</th>
                    <th className="px-4 py-3 font-medium">Turma</th>
                    <th className="px-4 py-3 font-medium">Horário</th>
                    <th className="px-4 py-3 font-medium">Obs.</th>
                  </tr>
                </thead>
                <tbody>
                  {schedules.map((row) => (
                    <tr key={row.id} className="border-t border-border">
                      <td className="px-4 py-3">{row.day}</td>
                      <td className="px-4 py-3">{row.cohort}</td>
                      <td className="px-4 py-3 text-gold">
                        {formatTime(row.starts_at)} – {formatTime(row.ends_at)}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {row.notes}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="border-y border-border bg-[linear-gradient(135deg,rgba(201,162,39,0.08),transparent)]">
            <div className="mx-auto max-w-5xl px-6 py-20">
              <h2 className="mb-4 text-3xl">{copy.coach_title}</h2>
              <p className="max-w-2xl text-muted-foreground">{copy.coach_body}</p>
            </div>
          </section>

          <section className="mx-auto max-w-5xl px-6 py-20">
            <h2 className="mb-4 text-3xl">{copy.gallery_title}</h2>
            <div className="grid gap-4 sm:grid-cols-3">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="flex aspect-[4/5] items-end rounded-lg border border-dashed border-gold/40 bg-card/60 p-4"
                >
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">
                    Foto oficial em breve
                  </p>
                </div>
              ))}
            </div>
          </section>
        </main>

        <footer className="border-t border-border px-6 py-10">
          <div className="mx-auto flex max-w-5xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground">{copy.footer_note}</p>
            <div className="flex gap-3">
              <Button asChild variant="outline" size="sm">
                <a href={whatsapp} target="_blank" rel="noreferrer">
                  WhatsApp
                </a>
              </Button>
              <Button asChild variant="outline" size="sm">
                <a href={instagram} target="_blank" rel="noreferrer">
                  Instagram
                </a>
              </Button>
            </div>
          </div>
          <div className="mx-auto mt-8 max-w-5xl">
            <SiteFooter
              visitCount={<VisitCountFooter projectKey="kratos-bjj" />}
            />
          </div>
        </footer>
      </div>
    </>
  )
}
