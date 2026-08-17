import { Button } from './Button'
import { Container } from './Container'
import { Reveal } from './Reveal'
import { heroHighlights, heroImage } from '../data/content'



export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-labea-sky py-16 text-white sm:py-20 lg:py-28 scroll-mt-24">
      <div className="absolute inset-0 bg-grain opacity-70" aria-hidden="true" />
      <div className="absolute -top-24 right-[-7rem] h-72 w-72 rounded-full bg-white/12 blur-3xl" aria-hidden="true" />
      <div className="absolute -bottom-24 left-[-6rem] h-80 w-80 rounded-full bg-white/10 blur-3xl" aria-hidden="true" />

      <Container className="relative">
        <div className="grid items-center gap-12 lg:gap-16">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              

              <span className="mt-8 inline-flex rounded-full border border-white/25 bg-white/10 px-6 py-3 text-base font-extrabold uppercase tracking-[0.28em] text-white/95 sm:text-lg">
                Conheça a LABEA
              </span>

              <h1 className="mx-auto mt-6 max-w-2xl text-5xl font-extrabold leading-[0.94] text-balance sm:text-6xl lg:text-7xl">
                Uma liga acadêmica dedicada à ciência e ao bem-estar animal.
              </h1>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/90 sm:text-lg lg:text-xl">
                Unimos eventos, pesquisa e extensão para promover conhecimento e ações em prol do bem-estar animal.
              </p>

              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Button href="#sobre">Saiba mais</Button>
                <Button href="#contato" variant="ghost">
                  Acompanhe a LABEA
                </Button>
              </div>

              <div className="mx-auto mt-10 grid max-w-2xl gap-3 sm:grid-cols-3">
                {heroHighlights.map((item) => (
                  <div
                    key={item}
                    className="rounded-3xl border flex flex-col justify-center border-white/15 bg-white/10 px-4 py-4 text-center text-sm font-semibold text-white/95 shadow-soft backdrop-blur sm:text-base"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="relative">
            <div className="relative mx-auto max-w-[34rem]">
              <div className="absolute left-8 top-6 h-28 w-28 rounded-full bg-white/16 blur-2xl" aria-hidden="true" />
              <div className="absolute -bottom-8 right-4 h-36 w-36 rounded-full bg-labea-ink/15 blur-3xl" aria-hidden="true" />

              <div className="relative overflow-hidden rounded-[2.2rem] border border-white/20 bg-white/12 p-4 shadow-[0_30px_80px_-40px_rgba(8,27,38,0.8)] backdrop-blur-sm">
                <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white/20 to-transparent" aria-hidden="true" />
                <div className="relative overflow-hidden rounded-[1.8rem] bg-white/95 text-labea-ink">
                  <div className="absolute -left-12 top-4 h-40 w-40 rounded-full bg-labea-sky/18 blur-3xl" aria-hidden="true" />
                  <div className="absolute -right-12 bottom-0 h-44 w-44 rounded-full bg-labea-sky/20 blur-3xl" aria-hidden="true" />

                  <div className="flex flex-col">
                    <div className="relative aspect-[851/794] overflow-hidden bg-[#dff0f4] sm:aspect-auto sm:min-h-[30rem]">
                      <img
                        src={heroImage}
                        alt="Marca da LABEA com animais e bem-estar animal em destaque"
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-labea-ink/22 via-transparent to-transparent" />
                     
                    </div>

                    <div className="bg-labea-mist p-6 text-center sm:p-8">
                      <p className="text-xs font-extrabold uppercase tracking-[0.34em] text-labea-skyDeep/80">
                        Medicina veterinária
                      </p>
                      <h2 className="mx-auto mt-4 max-w-xs text-3xl font-extrabold leading-tight sm:text-4xl">
                        Compromisso com o bem-estar animal
                      </h2>

                      <div className="mt-8 space-y-3">
                        <a
                          href="#pesquisas"
                          className="block rounded-2xl bg-white px-4 py-4 text-center shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-labea-skyDeep/20 focus-visible:ring-offset-4 focus-visible:ring-offset-transparent"
                        >
                          <div className="flex min-h-20 flex-col items-center justify-center">
                            <p className="text-xs font-bold uppercase tracking-[0.22em] text-labea-skyDeep/80">
                              Pesquisa
                            </p>
                            <p className="mt-1 text-sm text-labea-ink/75">
                              Produção de conhecimento com base científica.
                            </p>
                          </div>
                        </a>
                        <a
                          href="#extensao"
                          className="block rounded-2xl bg-white px-4 py-4 text-center shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-labea-skyDeep/20 focus-visible:ring-offset-4 focus-visible:ring-offset-transparent"
                        >
                          <div className="flex min-h-20 flex-col items-center justify-center">
                            <p className="text-xs font-bold uppercase tracking-[0.22em] text-labea-skyDeep/80">
                              Extensão
                            </p>
                            <p className="mt-1 text-sm text-labea-ink/75">
                              Conexão entre universidade e sociedade.
                            </p>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
