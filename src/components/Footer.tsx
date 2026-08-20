import { Container } from './Container'
import { socialLinks } from '../data/content'
import { createWhatsAppLink } from '../lib/links'
import { InstagramIcon, WhatsAppIcon } from './icons'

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
