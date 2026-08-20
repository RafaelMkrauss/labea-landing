import { useState } from 'react'
import { Button } from './Button'
import { Container } from './Container'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'
import { createWhatsAppLink } from '../lib/links'
import { products, socialLinks } from '../data/content'

function GalleryProductCard({ product }: { product: (typeof products)[number] }) {
  const [side, setSide] = useState<'frente' | 'verso'>('frente')
  const image = side === 'frente' ? product.frontImage : product.backImage
  const altText =
    side === 'frente'
      ? 'Baby look LABEA com a frente da peça'
      : 'Baby look LABEA com a parte de trás da peça'

  return (
    <article className="group overflow-hidden rounded-[2rem] border border-labea-ink/8 bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-soft">
      <div className="relative aspect-[4/5] overflow-hidden bg-white p-4 sm:p-5">
        <div className="flex h-full w-full items-center justify-center rounded-[1.4rem] bg-labea-cream/60">
          {image ? (
            <img
              src={image}
              alt={altText}
              className="max-h-full max-w-full object-contain transition duration-500 group-hover:scale-[1.02]"
              loading="lazy"
            />
          ) : null}
        </div>

        <div className="absolute left-4 top-4 rounded-full bg-white/90 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.24em] text-labea-ink shadow-soft">
          LABEA
        </div>

        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center rounded-full bg-white/92 p-1 shadow-soft backdrop-blur">
          <button
            type="button"
            onClick={() => setSide('frente')}
            className={`rounded-full px-4 py-3 text-xs font-extrabold uppercase tracking-[0.2em] transition ${
              side === 'frente' ? 'bg-labea-sky text-white' : 'text-labea-ink/70 hover:text-labea-ink'
            }`}
          >
            Frente
          </button>
          <button
            type="button"
            onClick={() => setSide('verso')}
            className={`rounded-full px-4 py-3 text-xs font-extrabold uppercase tracking-[0.2em] transition ${
              side === 'verso' ? 'bg-labea-sky text-white' : 'text-labea-ink/70 hover:text-labea-ink'
            }`}
          >
            Verso
          </button>
        </div>
      </div>

      <div className="space-y-5 p-6 text-center sm:p-7">
        <div className="space-y-4">
          <div>
            <h3 className="text-2xl font-extrabold text-labea-ink">{product.name}</h3>
            <p className="mt-2 text-sm leading-6 text-labea-ink/70">{product.description}</p>
          </div>
          <div className="inline-flex items-baseline gap-1 self-center rounded-full bg-labea-mist px-4 py-2 font-extrabold text-labea-skyDeep">
            <span className="text-sm">R$</span>
            <span className="text-lg leading-none">{product.price.replace('R$ ', '')}</span>
          </div>
        </div>

        <Button
          href={createWhatsAppLink(socialLinks.whatsappBase, product.interestMessage)}
          variant="solid"
          className="w-full"
          target="_blank"
          rel="noreferrer"
        >
          Tenho interesse
        </Button>
      </div>
    </article>
  )
}

function CarouselProductCard({ product }: { product: (typeof products)[number] }) {
  const images = product.galleryImages ?? []
  const [index, setIndex] = useState(0)

  if (!images.length) {
    return null
  }

  const currentImage = images[index]

  const goPrevious = () => setIndex((current) => (current - 1 + images.length) % images.length)
  const goNext = () => setIndex((current) => (current + 1) % images.length)

  return (
    <article className="group overflow-hidden rounded-[2rem] border border-labea-ink/8 bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-soft">
      <div className="relative aspect-[4/5] overflow-hidden bg-white p-4 sm:p-5">
        <div className="flex h-full w-full items-center justify-center rounded-[1.4rem] bg-labea-cream/60">
          <img
            src={currentImage}
            alt={`${product.name} - imagem ${index + 1} de ${images.length}`}
            className="max-h-full max-w-full object-contain transition duration-500 group-hover:scale-[1.02]"
            loading="lazy"
          />
        </div>

        <div className="absolute left-4 top-4 rounded-full bg-white/90 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.24em] text-labea-ink shadow-soft">
          LABEA
        </div>

        <button
          type="button"
          aria-label="Imagem anterior"
          onClick={goPrevious}
          className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-labea-ink shadow-soft transition hover:-translate-y-1/2 hover:bg-white"
        >
          <span aria-hidden="true">‹</span>
        </button>
        <button
          type="button"
          aria-label="Próxima imagem"
          onClick={goNext}
          className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-labea-ink shadow-soft transition hover:-translate-y-1/2 hover:bg-white"
        >
          <span aria-hidden="true">›</span>
        </button>

        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-white/92 px-2 py-1 shadow-soft backdrop-blur">
          {images.map((_, dotIndex) => (
            <button
              key={dotIndex}
              type="button"
              aria-label={`Ver imagem ${dotIndex + 1}`}
              onClick={() => setIndex(dotIndex)}
              className="flex h-6 w-6 items-center justify-center rounded-full transition"
            >
              <span
                aria-hidden="true"
                className={`h-2.5 w-2.5 rounded-full transition ${
                  dotIndex === index ? 'bg-labea-sky' : 'bg-labea-ink/20 hover:bg-labea-ink/35'
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-5 p-6 text-center sm:p-7">
        <div className="space-y-4">
          <div>
            <h3 className="text-2xl font-extrabold text-labea-ink">{product.name}</h3>
            <p className="mt-2 text-sm leading-6 text-labea-ink/70">{product.description}</p>
          </div>
          <div className="inline-flex items-baseline gap-1 self-center rounded-full bg-labea-mist px-4 py-2 font-extrabold text-labea-skyDeep">
            <span className="text-sm">R$</span>
            <span className="text-lg leading-none">{product.price.replace('R$ ', '')}</span>
          </div>
        </div>

        <Button
          href={createWhatsAppLink(socialLinks.whatsappBase, product.interestMessage)}
          variant="solid"
          className="w-full"
          target="_blank"
          rel="noreferrer"
        >
          Tenho interesse
        </Button>
      </div>
    </article>
  )
}

export function Products() {
  return (
    <section id="produtos" className="scroll-mt-24 py-20 sm:py-24 lg:py-32">
      <Container>
        <div className="space-y-10">
          <Reveal>
            <SectionHeading
              eyebrow="Produtos"
              align="center"
              title="Produtos da LABEA"
              description="Peças e acessórios criados para fortalecer a identidade da liga, apoiar eventos e aproximar a comunidade acadêmica."
            />
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {products.map((product, index) => (
              <Reveal key={product.name} delay={index * 90}>
                {product.displayMode === 'gallery' ? (
                  <GalleryProductCard product={product} />
                ) : product.displayMode === 'carousel' ? (
                  <CarouselProductCard product={product} />
                ) : (
                  <article className="group overflow-hidden rounded-[2rem] border border-labea-ink/8 bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-soft">
                    <div className="relative aspect-[4/5] overflow-hidden bg-white p-4 sm:p-5">
                      <div className="flex h-full w-full items-center justify-center rounded-[1.4rem] bg-labea-cream/60">
                      {product.image ? (
                        <img
                          src={product.image}
                          alt={product.name}
                          className="max-h-full max-w-full object-contain transition duration-500 group-hover:scale-[1.02]"
                          loading="lazy"
                        />
                      ) : null}
                      </div>
                      <div className="absolute left-4 top-4 rounded-full bg-white/90 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.24em] text-labea-ink shadow-soft">
                        LABEA
                      </div>
                    </div>

                    <div className="space-y-5 p-6 text-center sm:p-7">
                      <div className="space-y-4">
                        <div>
                          <h3 className="text-2xl font-extrabold text-labea-ink">{product.name}</h3>
                          <p className="mt-2 text-sm leading-6 text-labea-ink/70">{product.description}</p>
                        </div>
                        <div className="inline-flex items-baseline gap-1 self-center rounded-full bg-labea-mist px-4 py-2 font-extrabold text-labea-skyDeep">
                          <span className="text-sm">R$</span>
                          <span className="text-lg leading-none">{product.price.replace('R$ ', '')}</span>
                        </div>
                      </div>

                      <Button
                        href={createWhatsAppLink(socialLinks.whatsappBase, product.interestMessage)}
                        variant="solid"
                        className="w-full"
                        target="_blank"
                        rel="noreferrer"
                      >
                        Tenho interesse
                      </Button>
                    </div>
                  </article>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
