import { Button } from './Button'
import { Container } from './Container'
import { Reveal } from './Reveal'
import { socialLinks } from '../data/content'
import { createWhatsAppLink } from '../lib/links'
import { InstagramIcon, WhatsAppIcon } from './icons'

export function CallToAction() {
  return (
    <section id="contato" className="scroll-mt-24 py-4 sm:py-8 lg:py-12">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.25rem] bg-labea-sky px-6 py-10 text-center text-white shadow-[0_30px_80px_-40px_rgba(38,70,83,0.75)] sm:px-10 sm:py-14 lg:px-14">
            <div className="absolute inset-0 bg-grain opacity-60" aria-hidden="true" />
            <div className="absolute -right-20 top-0 h-56 w-56 rounded-full bg-white/12 blur-3xl" aria-hidden="true" />
            <div className="absolute -bottom-24 left-[-6rem] h-72 w-72 rounded-full bg-white/10 blur-3xl" aria-hidden="true" />

            <div className="relative mx-auto grid max-w-3xl gap-8">
              <div className="max-w-2xl mx-auto">
                <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.34em] text-white/90">
                  Faça parte dessa iniciativa
                </span>
                <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
                  Acompanhe a LABEA e fique por dentro das nossas novidades.
                </h2>
                <p className="mt-4 max-w-xl text-base leading-7 text-white/88 sm:text-lg">
                  Siga nossos conteúdos, conheça as ações da liga e entre em contato para saber mais sobre participação, parcerias e produtos.
                </p>
              </div>

              <div className="flex flex-col justify-center gap-3 sm:flex-row">
                <Button href={socialLinks.instagram} variant="solid" target="_blank" rel="noreferrer" className="gap-2">
                  <InstagramIcon />
                  Instagram
                </Button>
                <Button
                  href={createWhatsAppLink(socialLinks.whatsappBase, socialLinks.whatsappMessage)}
                  variant="ghost"
                  target="_blank"
                  rel="noreferrer"
                  className="gap-2"
                >
                  <WhatsAppIcon />
                  WhatsApp
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
