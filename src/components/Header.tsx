import { useState } from 'react'
import { Container } from './Container'
import { Button } from './Button'
import { navItems } from '../data/content'
import { sqrdLABEA } from '../data/content'

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-white/50 bg-white/78 backdrop-blur-xl">
      <Container className="py-4">
        <div className="flex items-center justify-between gap-4">
          <a href="#inicio" className="flex items-center gap-3 text-labea-ink" onClick={() => setIsOpen(false)}>
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl text-base font-extrabold text-white shadow-soft">
              <img
                        src={sqrdLABEA}
                        alt="Marca da LABEA com animais e bem-estar animal em destaque"
                        
                      />
            </span>
            <span className="flex flex-col leading-tight">
              <strong className="text-sm font-extrabold uppercase tracking-[0.24em] text-labea-ink">
                LABEA
              </strong>
              <span className="text-xs font-medium text-labea-ink/65">Liga Acadêmica</span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Navegação principal">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-semibold text-labea-ink/75 transition hover:text-labea-skyDeep"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Button href="#contato" variant="solid">
              Fale conosco
            </Button>
          </div>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-labea-ink/10 bg-white text-labea-ink shadow-soft transition hover:-translate-y-0.5 lg:hidden"
            aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={isOpen}
            aria-controls="menu-mobile"
            onClick={() => setIsOpen((value) => !value)}
          >
            <span className="sr-only">Menu</span>
            <div className="flex flex-col gap-1.5">
              <span className={`h-0.5 w-5 rounded-full bg-current transition ${isOpen ? 'translate-y-2 rotate-45' : ''}`} />
              <span className={`h-0.5 w-5 rounded-full bg-current transition ${isOpen ? 'opacity-0' : ''}`} />
              <span className={`h-0.5 w-5 rounded-full bg-current transition ${isOpen ? '-translate-y-2 -rotate-45' : ''}`} />
            </div>
          </button>
        </div>

        <div
          id="menu-mobile"
          className={`grid overflow-hidden transition-all duration-300 ease-out lg:hidden ${
            isOpen ? 'grid-rows-[1fr] pt-4' : 'grid-rows-[0fr]'
          }`}
        >
          <div className="overflow-hidden">
            <div className="space-y-2 rounded-3xl border border-labea-ink/8 bg-white p-3 shadow-soft">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold text-labea-ink/80 transition hover:bg-labea-mist"
                >
                  <span>{item.label}</span>
                  <span aria-hidden="true">↘</span>
                </a>
              ))}
              <Button href="#contato" variant="solid" className="w-full">
                Fale conosco
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </header>
  )
}
