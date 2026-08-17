import { Button } from './Button'
import { Container } from './Container'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'
import { researchDriveUrl } from '../data/content'

export function Researches() {
  return (
    <section id="pesquisas" className="scroll-mt-24 py-20 sm:py-24 lg:py-32">
      <Container>
        <Reveal>
          <div className="grid items-stretch gap-8 overflow-hidden rounded-[2.25rem] border border-labea-ink/8  shadow-card lg:grid-cols-[1.05fr_0.95fr]">
            <div className="bg-gradient-to-b from-labea-mist to-white px-6 py-10 text-center sm:px-8 sm:py-12 lg:px-10 lg:text-left">
              

              <div className="mt-6">
                <SectionHeading
                  eyebrow="LABEA em pesquisa"
                  align="center"
                  tone="subtle"
                  title="Acesse o acervo de pesquisas da LABEA"
                  description="Reunimos aqui materiais, trabalhos e registros de pesquisa da liga em um espaço organizado para consulta."
                  href={researchDriveUrl}
                  target="_blank"
                  rel="noreferrer"
                />
              </div>

              <div className="mt-8 flex justify-center lg:justify-start">
                <Button
                  href={researchDriveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="gap-2 border border-labea-skyDeep/10 !bg-labea-skyDeep/90 !text-white hover:!bg-labea-skyDeep/80 hover:!text-white"
                >
                  Abrir Google Drive
                  <span aria-hidden="true">↗</span>
                </Button>
              </div>
            </div>

            <div className="bg-transparent p-6 sm:p-8 lg:p-10">
              <div className="flex h-full flex-col justify-center rounded-[1.8rem] border border-labea-ink/8 bg-white/75 p-6 shadow-soft backdrop-blur-sm sm:p-8">
                <p className="text-sm font-extrabold uppercase tracking-[0.34em] text-labea-skyDeep/80">
                  O que você encontra
                </p>

                <div className="mt-6 space-y-4">
                  {[
                    'Trabalhos e produções acadêmicas da liga',
                    'Materiais de estudo ',
                    'Conteúdo organizado para consulta rápida',
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 rounded-2xl bg-white px-4 py-4 shadow-sm"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-labea-mist text-sm font-extrabold text-labea-skyDeep">
                        ✓
                      </span>
                      <p className="text-sm leading-6 text-labea-ink/80 sm:text-base">{item}</p>
                    </div>
                  ))}
                </div>

                
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}