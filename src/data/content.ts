import heroPhoto from './7A805575-C80F-48DB-8815-2EACAC4CD2AA.png'
import sqrdLABE from './labea-sqrd.PNG'
import babyLookFront from './1000225085.jpg'
import babyLookBack from './1000225084.jpg'
import bottomOne from './1786903627113.png'
import bottomTwo from './1786904050056.png'
import bottomThree from './1786904068563.png'
import bottomFour from './1786904188564.png'
import bottomFive from './1786904294588.png'
import bottomSix from './1786904368529.png'
import bottomSeven from './1786904660437.png'
import imagempata from './pataproduto.jpg'
import parceriaRyka from './parceiraRyka.jpg'

export type NavItem = {
  label: string
  href: string
}

export type Product = {
  name: string
  price: string
  image?: string
  frontImage?: string
  backImage?: string
  galleryImages?: string[]
  description: string
  interestMessage: string
  displayMode?: 'single' | 'gallery' | 'carousel'
}

export type Sponsor = {
  name: string
  category: string
  image?: string
  status?: 'active' | 'coming-soon'
}

export const navItems: NavItem[] = [
  { label: 'Sobre nós', href: '#sobre' },
  { label: 'Pesquisas', href: '#pesquisas' },
  { label: 'Extensão', href: '#extensao' },
  { label: 'Produtos', href: '#produtos' },
  { label: 'Parceiros', href: '#parceiros' },
  { label: 'Contato', href: '#contato' },
]

export const heroHighlights = [
  'Conhecimento científico',
  'Bem-estar animal',
  'Extensão acadêmica',
]

export const aboutPillars = [
  'Veterinária',
  'Pesquisa',
  'Extensão',
  'Formação acadêmica',
]

export const products: Product[] = [
  {
    name: 'Camiseta básica LABEA',
    price: 'R$ 60,00',
    frontImage: babyLookFront,
    backImage: babyLookBack,
    description: 'Camiseta básica oficial da LABEA com visual leve e alinhado à identidade da liga.',
    interestMessage: 'Olá! Tenho interesse na Camiseta LABEA.',
    displayMode: 'gallery',
  },
  {
    name: 'Bottoms LABEA',
    price: 'R$ 5,50',
    galleryImages: [
      bottomOne,
      bottomTwo,
      bottomThree,
      bottomFour,
      bottomFive,
      bottomSix,
      bottomSeven,
    ],
    description: 'Conjunto de sete bottoms da LABEA, com opções para visualizar todas as variações.',
    interestMessage: 'Olá! Tenho interesse nos Bottoms LABEA.',
    displayMode: 'carousel',
  },
  {
    name: 'Chaveiro Pata LABEA',
    price: 'R$ 10,00',
    image:
     imagempata ,
    description: 'Chaveiro artesanal em formato de pata com as cores da LABEA.',
    interestMessage: 'Olá! Tenho interesse no Chaveiro Pata LABEA.',
  },
  
]

export const sponsors: Sponsor[] = [
  {
    name: 'Ateliê RYKA confecções',
    category: '',
    image: parceriaRyka,
    status: 'active',
  },
  {
    name: 'outro patrocinador',
    category: 'Próximo parceiro',
    status: 'coming-soon',
  },
]

export const socialLinks = {
  instagram: 'https://www.instagram.com/labea_ucb/',
  whatsappBase: 'https://wa.me/556182308095',
  whatsappMessage: 'Olá! Gostaria de saber mais sobre a LABEA.',
  instagramRyka: 'https://www.instagram.com/atelie_ryka_confeccoes'
}

export const researchDriveUrl = 'https://drive.google.com/drive/folders/1NWKMBjG05wZBSLvQ-aMy-v6jZnI-gzPK'
export const extensionDriveUrl = 'https://drive.google.com/drive/folders/1TixK9CzLWuQh7NqM8JSeytO9N7pxi9AB'

export const heroImage = heroPhoto
export const sqrdLABEA = sqrdLABE
