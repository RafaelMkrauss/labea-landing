import labeaLogo from './labea-logo.png'
import labeaLogoIconAsset from './labea-logo-icon.png'
import babyLookFront from './1000225085.jpg'
import babyLookBack from './1000225084.jpg'
import bottomOne from './1786903627113.jpg'
import bottomTwo from './1786904050056.jpg'
import bottomThree from './1786904068563.jpg'
import bottomFour from './1786904188564.jpg'
import bottomFive from './1786904294588.jpg'
import bottomSix from './1786904368529.jpg'
import bottomSeven from './1786904660437.jpg'
import imagempata from './pataproduto.jpg'
import parceriaRyka from './parceiraRyka.jpg'
import vetexlogo from './vetexlogo.jpg'
import konigLogo from './konig.jpg'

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
  /** Rótulo opcional usado no card de parceiro "em breve". */
  category?: string
  image?: string
  instagramUrl?: string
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
    image: imagempata,
    description: 'Chaveiro artesanal em formato de pata com as cores da LABEA.',
    interestMessage: 'Olá! Tenho interesse no Chaveiro Pata LABEA.',
  },
]

export const sponsors: Sponsor[] = [
  {
    name: 'Ateliê RYKA confecções',
    image: parceriaRyka,
    instagramUrl: 'https://www.instagram.com/atelie_ryka_confeccoes',
    status: 'active',
  },
  {
    name: 'VETEX Laboratório Veterinário',
    image: vetexlogo,
    instagramUrl: 'https://www.instagram.com/vetexlab?igsh=eWlvbDUxd2wyMjRv',
    status: 'active',
  },
  {
    name: 'König',
    image: konigLogo,
    instagramUrl: 'https://www.instagram.com/konigbrasil',
    status: 'active',
  },
]

export const socialLinks = {
  instagram: 'https://www.instagram.com/labea_ucb/',
  whatsappBase: 'https://wa.me/556182308095',
  whatsappMessage: 'Olá! Gostaria de saber mais sobre a LABEA.',
}

export const researchDriveUrl = 'https://drive.google.com/drive/folders/1NWKMBjG05wZBSLvQ-aMy-v6jZnI-gzPK'
export const extensionDriveUrl = 'https://drive.google.com/drive/folders/1TixK9CzLWuQh7NqM8JSeytO9N7pxi9AB'

/** Logo em resolução maior, usada em destaque no Hero. */
export const heroImage = labeaLogo
/** Versão reduzida da mesma logo, para o ícone do cabeçalho. */
export const labeaLogoIcon = labeaLogoIconAsset
