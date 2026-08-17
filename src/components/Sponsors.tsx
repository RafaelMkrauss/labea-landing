import { Container } from './Container'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'
import { sponsors } from '../data/content'
import { Button } from './Button'
import { socialLinks } from '../data/content'
import vetexlogo from '../data/vetexlogo.png'

function InstagramIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current">
      <rect x="3" y="3" width="18" height="18" rx="5" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" strokeWidth="2" />
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function Sponsors() {
  return (
    <section id="parceiros" className="scroll-mt-24 py-20 sm:py-24 lg:py-32">
      <Container>
        <div className="space-y-10">
          <Reveal>
            <SectionHeading
              eyebrow="Parceiros"
              align="center"
              title="Nossos parceiros"
              description=""
            />
          </Reveal>

          <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-2 items-stretch">
            {sponsors.map((sponsor, index) => (
              <Reveal key={sponsor.name} delay={index * 80}>
                {sponsor.status === 'active' ? (
                  <article className="group flex h-full min-h-[26rem] flex-col overflow-hidden rounded-[2rem] border border-labea-ink/8 bg-white/75 shadow-card backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-soft">
                    <div className="flex h-full flex-col bg-labea-mist p-4 sm:p-5">
                      {/* Image Container: flex-1 makes it fill available space, p-8 creates a beautiful frame so the logo never touches the edges */}
                      <div className="relative flex flex-1 items-center justify-center overflow-hidden rounded-[1.5rem] bg-white/85 shadow-sm transition-colors duration-500 group-hover:bg-white">
                        <img
                          src={sponsor.image}
                          alt={sponsor.name}
                          /* Constraints (max-w/max-h 85%) ensure logos maintain proportions without getting ridiculously huge */
                          className="h-auto w-auto max-h-[85%] max-w-[85%] object-contain transition-transform duration-700 ease-out group-hover:scale-105"
                          loading="lazy"
                        />
                      </div>
                      
                      {/* Button Wrapper: mt-6 separates it, pb-2 adds breathing room at the bottom */}
                      <div className="mt-6 flex justify-center pb-2">
                        <Button 
                          href={socialLinks.instagramRyka} 
                          variant="solid" 
                          target="_blank" 
                          rel="noreferrer" 
                          className="gap-2 transition-transform hover:scale-105 active:scale-95"
                        >
                          <InstagramIcon />
                          Instagram Ateliê RYKA Confecções
                        </Button>
                      </div>
                    </div>
                  </article>
                ) : (
                  <article className="group flex h-full min-h-[26rem] flex-col overflow-hidden rounded-[2rem] border border-labea-ink/8 bg-white/75 shadow-card backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-soft">
                    <div className="flex h-full flex-col bg-labea-mist p-4 sm:p-5">
                      {/* Image Container: flex-1 makes it fill available space, p-8 creates a beautiful frame so the logo never touches the edges */}
                      <div className="relative flex flex-1 items-center justify-center overflow-hidden rounded-[1.5rem] bg-white/85 shadow-sm transition-colors duration-500 group-hover:bg-white">
                        <img
                          src= {vetexlogo}
                          alt= "vetex"
                          /* Constraints (max-w/max-h 85%) ensure logos maintain proportions without getting ridiculously huge */
                          className="h-auto w-auto max-h-[85%] max-w-[85%] object-contain transition-transform duration-700 ease-out group-hover:scale-105"
                          loading="lazy"
                        />
                      </div>
                      
                      {/* Button Wrapper: mt-6 separates it, pb-2 adds breathing room at the bottom */}
                      <div className="mt-6 flex justify-center pb-2">
                        <Button 
                          href= "https://www.instagram.com/vetexlab?igsh=eWlvbDUxd2wyMjRv" 
                          variant="solid" 
                          target="_blank" 
                          rel="noreferrer" 
                          className="gap-2 transition-transform hover:scale-105 active:scale-95"
                        >
                          <InstagramIcon />
                          Instagram VETEX Laboratório Veterinário
                        </Button>
                      </div>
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