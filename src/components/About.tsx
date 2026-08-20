import { Container } from './Container'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'
import { aboutPillars } from '../data/content'
import LABEAteam from '../data/LABEAteam.jpg'

export function About() {
  return (
    <section id="sobre" className="scroll-mt-24 py-20 sm:py-24 lg:py-32">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <Reveal>
            <div className="space-y-8 rounded-[2rem] border border-labea-ink/8 bg-gradient-to-b from-labea-mist to-white/80 p-8 text-center shadow-card sm:p-10">
              <SectionHeading
                eyebrow="Sobre a liga"
                title="O que é a LABEA?"
                description="A LABEA é uma liga acadêmica voltada ao estudo, à divulgação do conhecimento e à promoção do bem-estar animal. Por meio de atividades acadêmicas, pesquisas e ações de extensão, conectamos estudantes, conhecimento e sociedade."
                align="center"
              />

              <div className="mx-auto grid max-w-2xl gap-3 sm:grid-cols-2">
                {aboutPillars.map((pillar) => (
                  <div
                    key={pillar}
                    className=" rounded-3xl flex flex-col justify-center border border-labea-ink/8 bg-white px-5 py-5 text-center shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-soft"
                  >
                    <p className="text-sm font-extrabold uppercase tracking-[0.22em] text-labea-skyDeep/85 sm:text-base">
                      {pillar}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative overflow-hidden rounded-[2rem] bg-white/75 shadow-card backdrop-blur-sm">
              <div className="absolute inset-x-0 top-0 h-16 bg-labea-mist" aria-hidden="true" />
              <div className="flex flex-col">
                <div className="relative aspect-[4/3] overflow-hidden bg-labea-mist lg:aspect-auto lg:min-h-[24rem]">
                  <img
                    src={LABEAteam}
                    alt="Integrantes da LABEA, com as camisetas azuis da liga, lado a lado em área externa do campus universitário"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-labea-ink/30 via-transparent to-transparent" />
                </div>

                <div className="bg-labea-mist p-6 text-center sm:p-8">
                  <p className="text-xs font-extrabold uppercase tracking-[0.34em] text-labea-skyDeep/80">
                    Diretoria LABEA
                  </p>
                  <h3 className="mx-auto mt-4 max-w-sm text-3xl font-extrabold leading-tight text-labea-ink">
                    Ciência, acolhimento e responsabilidade.
                  </h3>
                  <p className="mx-auto mt-4 max-w-md text-base leading-7 text-labea-ink/75">
                    Sob orientação da Professora Doutora Kássia Vieira, a Liga é formada por diretoras de Marketing, Pesquisa, Eventos e a Presidência, que trabalham para manter o funcionamento e a qualidade da liga, contando também com a participação dos ligantes nas atividades e projetos desenvolvidos. 
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
