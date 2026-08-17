import { Button } from './Button'
import { Container } from './Container'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'
import { extensionDriveUrl } from '../data/content'

export function ExtensionProject() {
  const resources = [
    'Ações e materiais do projeto de extensão',
    'Registros das atividades com a comunidade',
    'Conteúdo organizado para consulta',
  ]

  return (
    <section id="extensao" className="scroll-mt-24 py-20 sm:py-24 lg:py-32">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] border border-labea-skyDeep/10 bg-white shadow-card">
            {/* Decorative background */}
            <div
              aria-hidden="true"
              className="absolute -right-24 -top-32 h-72 w-72 rounded-full bg-labea-mist blur-3xl"
            />

            <div
              aria-hidden="true"
              className="absolute -bottom-32 -left-20 h-64 w-64 rounded-full bg-labea-skyDeep/10 blur-3xl"
            />

            <div className="relative grid gap-0 lg:grid-cols-[1.2fr_0.8fr]">
              {/* Main content */}
              <div className="px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
                <div className="max-w-2xl">
                  <SectionHeading
                    eyebrow="LABEA em extensão"
                    align="center"
                    tone="subtle"
                    title="Conheça o projeto de extensão da LABEA"
                    description="Reunimos materiais, registros e ações desenvolvidas pela liga em um espaço organizado para você conhecer e acompanhar o projeto de extensão."
                    href={extensionDriveUrl}
                    target="_blank"
                    rel="noreferrer"
                  />

                  <div className="mt-9 flex justify-center lg:justify-start">
                    <Button
                      href={extensionDriveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="gap-3 border border-labea-skyDeep/10 !bg-labea-skyDeep/90 px-6 !text-white shadow-sm hover:!bg-labea-skyDeep/80 hover:!text-white"
                    >
                      Explorar projeto
                      <span
                        aria-hidden="true"
                        className="text-lg transition-transform duration-200 group-hover:translate-x-0.5"
                      >
                        ↗
                      </span>
                    </Button>
                  </div>
                </div>
              </div>

              {/* Resources */}
              <div className="relative border-t border-labea-ink/8 bg-labea-mist/45 px-6 py-10 sm:px-10 sm:py-12 lg:border-l lg:border-t-0 lg:px-10 lg:py-14">
                <div className="flex h-full flex-col justify-center">
                  <p className="text-sm font-extrabold uppercase tracking-[0.28em] text-labea-skyDeep/80">
                    Dentro do projeto
                  </p>

                  <div className="mt-7 space-y-5">
                    {resources.map((item, index) => (
                      <div key={item} className="group flex gap-4">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-labea-skyDeep/15 bg-white text-xs font-extrabold text-labea-skyDeep shadow-sm transition-transform duration-200 group-hover:scale-105">
                          {String(index + 1).padStart(2, '0')}
                        </span>

                        <div className="pt-1">
                          <p className="text-sm font-semibold leading-6 text-labea-ink/80 sm:text-base">
                            {item}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}