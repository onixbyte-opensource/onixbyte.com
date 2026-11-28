import type { Lang } from "@/lib/locales"

export interface Localized<T> {
  "en-gb": T
  "zh-hans": T
}

export interface Action {
  theme: "brand" | "alt"
  text: string
  link: string
}

export interface Highlight {
  title: string
  description?: string | null
}

export interface Testimonial {
  quote: string
  author?: string | null
  role?: string | null
}

export interface SocialLink {
  platform: string
  label: string
  url: string
  international: boolean
}

export interface SiteTranslation {
  tagline: string
  description: string
  copyright: string
  address: string
  seoTitle?: string | null
  seoDescription?: string | null
}

export interface SiteSettings {
  brandName: string
  contactEmail: string
  contactPhone: string | null
  wechatQr: string | null
  socials: SocialLink[]
  translations: Localized<SiteTranslation>
}

export interface HomeTranslation {
  heroName: string
  heroTagline: string
  heroActions: Action[]
  capabilitiesTitle: string
  capabilitiesSubtitle: string
  advantagesTitle: string
  advantagesSubtitle: string
  casesTitle: string
  casesSubtitle: string
  postsTitle: string
  postsSubtitle: string
  seoTitle?: string | null
  seoDescription?: string | null
}

export interface CapabilityTranslation {
  title: string
  description?: string | null
  bullets: string[]
}

export interface Capability {
  icon: string | null
  order: number
  translations: Localized<CapabilityTranslation>
}

export interface AdvantageTranslation {
  title: string
  description?: string | null
}

export interface Advantage {
  icon: string | null
  span: number
  order: number
  translations: Localized<AdvantageTranslation>
}

export interface ServiceTranslation {
  name: string
  tagline: string | null
  summary: string | null
  bodyHtml: string
  deliverables: string[]
  highlights: Highlight[]
  seoTitle?: string | null
  seoDescription?: string | null
}

export interface Service {
  slug: string
  icon: string | null
  coverImage: string | null
  featured: boolean
  order: number
  translations: Localized<ServiceTranslation>
}

export interface ProductTranslation {
  name: string
  tagline: string | null
  summary: string | null
  bodyHtml: string
  highlights: Highlight[]
  badge: string | null
  seoTitle?: string | null
  seoDescription?: string | null
}

export interface Product {
  slug: string
  icon: string | null
  url: string | null
  logoImage: string | null
  coverImage: string | null
  featured: boolean
  order: number
  translations: Localized<ProductTranslation>
}

export interface CaseStudyTranslation {
  client: string
  industry: string | null
  title: string
  summary: string | null
  challengeHtml: string
  approachHtml: string
  outcomeHtml: string
  testimonial: Testimonial | null
  tags: string[]
  seoTitle?: string | null
  seoDescription?: string | null
}

export interface CaseStudy {
  slug: string
  year: string | null
  coverImage: string | null
  logoImage: string | null
  link: string | null
  featured: boolean
  order: number
  translations: Localized<CaseStudyTranslation>
}

export interface PostTranslation {
  title: string
  excerpt: string | null
  bodyHtml: string
  seoTitle?: string | null
  seoDescription?: string | null
}

export interface Post {
  slug: string
  category: string
  publishedAt: string
  featured: boolean
  tags: string[]
  coverImage: string | null
  authorName: string | null
  authorAvatar: string | null
  translations: Localized<PostTranslation>
}

export interface PageTranslation {
  title: string
  description: string | null
  bodyHtml: string
  seoTitle?: string | null
  seoDescription?: string | null
}

export interface ContentPage {
  slug: string
  translations: Localized<PageTranslation>
}

export interface CtaTranslation {
  title: string
  subtitle: string | null
  actions: Action[]
  caption: string | null
}

export interface CtaBlock {
  key: string
  qrImage: string | null
  translations: Localized<CtaTranslation>
}

export interface LanguageRecord {
  code: Lang
  name: string
  direction: "ltr" | "rtl"
  default: boolean
}

export interface Snapshot {
  generatedAt: string
  source: "seed" | "live"
  languages: LanguageRecord[]
  site: SiteSettings
  home: { translations: Localized<HomeTranslation> }
  capabilities: Capability[]
  advantages: Advantage[]
  services: Service[]
  products: Product[]
  cases: CaseStudy[]
  posts: Post[]
  pages: ContentPage[]
  ctas: CtaBlock[]
}
