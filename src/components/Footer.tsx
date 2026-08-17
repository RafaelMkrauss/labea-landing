import { Container } from './Container'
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

export function Footer() {
  return (
    <footer className="border-t border-labea-ink/8 bg-labea-mist/60 py-12 sm:py-14">
      <Container>
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-8 text-center">
          <div className="space-y-4">
            <p className="text-sm font-extrabold uppercase tracking-[0.28em] text-labea-skyDeep sm:text-base">
              LABEA
            </p>
            <p className="mx-auto max-w-xl text-sm leading-7 text-labea-ink/70 sm:text-base">
              Liga acadêmica dedicada ao conhecimento, à ciência e ao bem-estar animal.
            </p>
          </div>

          <div className="flex flex-col items-center gap-3 sm:flex-row">
            <a className="inline-flex items-center gap-2 rounded-full border border-labea-ink/10 bg-white/85 px-5 py-3 text-sm font-semibold text-labea-ink/75 transition hover:-translate-y-0.5 hover:text-labea-skyDeep hover:shadow-soft" href={socialLinks.instagram} target="_blank" rel="noreferrer">
              <InstagramIcon />
              Instagram
            </a>
            <a
              className="inline-flex items-center gap-2 rounded-full border border-labea-ink/10 bg-white/85 px-5 py-3 text-sm font-semibold text-labea-ink/75 transition hover:-translate-y-0.5 hover:text-labea-skyDeep hover:shadow-soft"
              href={createWhatsAppLink(socialLinks.whatsappBase, socialLinks.whatsappMessage)}
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon />
              WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-labea-ink/8 pt-6 text-center text-sm text-labea-ink/55">
          © 2026 LABEA. Todos os direitos reservados.
        </div>

        <div className="mt-3 text-center text-sm text-labea-ink/60">
          Desenvolvido por{' '}
          <a
            href="https://www.linkedin.com/in/rafael-mileo-moreira-krauss-guimar%C3%A3es-966346332/"
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-labea-skyDeep transition hover:text-labea-ink"
          >
            Rafael Guimarães
          </a>
        </div>
      </Container>
    </footer>
  )
}
