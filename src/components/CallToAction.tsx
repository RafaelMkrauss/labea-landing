import { Button } from './Button'
import { Container } from './Container'
import { Reveal } from './Reveal'
import { socialLinks } from '../data/content'
import { createWhatsAppLink } from '../lib/links'

function InstagramIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current">
      <rect x="3" y="3" width="18" height="18" rx="5" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" strokeWidth="2" />
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
      <path d="M20.52 3.48A11.7 11.7 0 0 0 12.01 0C5.49 0 .18 5.31.18 11.83c0 2.08.55 4.1 1.59 5.87L0 24l6.46-1.69a11.75 11.75 0 0 0 5.55 1.4h.01c6.52 0 11.83-5.31 11.83-11.83 0-3.16-1.23-6.13-3.33-8.4m-8.51 18.2h-.01a9.77 9.77 0 0 1-4.99-1.37l-.36-.21-3.83 1 1.02-3.73-.24-.38a9.72 9.72 0 0 1-1.49-5.16C2.11 6.42 6.42 2.11 11.83 2.11c2.64 0 5.12 1.03 6.98 2.89a9.81 9.81 0 0 1 2.88 6.97c0 5.41-4.31 9.71-9.68 9.71m5.64-7.27c-.31-.15-1.83-.9-2.11-1-.28-.1-.49-.15-.7.15-.21.31-.81 1-.99 1.21-.18.21-.37.23-.68.08-.31-.15-1.3-.48-2.47-1.53-.91-.81-1.52-1.81-1.7-2.11-.18-.31-.02-.47.13-.62.13-.13.31-.34.46-.51.15-.17.21-.29.31-.48.1-.21.05-.39-.03-.54-.08-.15-.7-1.68-.96-2.31-.25-.6-.5-.52-.7-.53l-.6-.01c-.21 0-.54.08-.82.39-.28.31-1.05 1.03-1.05 2.51 0 1.48 1.07 2.91 1.22 3.11.15.21 2.12 3.24 5.14 4.54.72.31 1.28.49 1.72.62.72.23 1.37.2 1.89.12.58-.09 1.83-.75 2.09-1.48.26-.73.26-1.35.18-1.48-.08-.13-.28-.21-.59-.36" />
    </svg>
  )
}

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
