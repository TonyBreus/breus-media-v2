import type {
  ServiceLeadFormatOptions,
  ServiceLeadSingleAction,
} from "@/components/v3/ServiceLeadForm";
import type { AerialHeroSlide } from "../aerialHeroSlides";

export interface ServiceBreadcrumbItem {
  label: string;
  href?: string;
}

export interface ServiceFactItem {
  label: string;
}

export interface ServiceScenarioCard {
  id: string;
  title: string;
  description: string;
  resultNote?: string;
  image: string;
  imageAlt: string;
  beforeImage?: string;
  beforeImageAlt?: string;
  serviceId?: string;
  whatsappTask: string;
  actionLabel: string;
}

export interface ServiceTariffPlan {
  id: string;
  title: string;
  badge?: string;
  price: string;
  description: string;
  features?: string[];
  featured?: boolean;
  whatsappTask: string;
  ctaLabel: string;
}

export interface ServiceProcessStep {
  num: string;
  title: string;
  description: string;
}

export interface ServiceDetailsReferenceItem {
  id: string;
  title: string;
  summary: string;
  bullets?: string[];
  links?: {
    label: string;
    serviceId?: string;
    whatsappTask?: string;
  }[];
  tags?: string[];
}

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServiceRelatedCard {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  serviceId?: string;
  whatsappTask: string;
}

export interface ProofStatItem {
  category: string;
  metric: string;
  description: string;
  source: string;
}

export interface AnswerCapsuleItem {
  question: string;
  answer: string;
}

export interface CaptureZoneItem {
  venueType: string;
  zones: string;
}

export type ServiceInteractiveSlotKind = "roi-calculator";

export interface ServicePageData {
  id: string;
  level: 2 | 3;
  canonicalPath: string;
  meta: {
    title: string;
    description: string;
  };
  breadcrumbs: ServiceBreadcrumbItem[];
  hero: {
    title: string;
    subtitle: string;
    primaryCtaLabel: string;
    primaryWhatsappTask: string;
    anchorCtaLabel: string;
    image: string;
    imageAlt: string;
  };
  heroSlides?: AerialHeroSlide[];
  facts: ServiceFactItem[];
  scenarios: {
    heading: string;
    subheading: string;
    columns: 3 | 4;
    items: ServiceScenarioCard[];
  };
  interactiveSlot?: {
    kind: ServiceInteractiveSlotKind;
    heading: string;
    subheading: string;
  };
  tariffs: {
    heading: string;
    subheading: string;
    plans: ServiceTariffPlan[];
    baseIncludedLine?: string;
    addonsLine: string;
  };
  process: {
    heading: string;
    steps: ServiceProcessStep[];
  };
  proofStats?: ProofStatItem[];
  answerCapsulesTitle?: string;
  answerCapsules?: AnswerCapsuleItem[];
  captureZones?: {
    heading: string;
    items: CaptureZoneItem[];
  };
  underwater: {
    heading: string;
    subheading: string;
    references: ServiceDetailsReferenceItem[];
    faqHeading: string;
    faq: ServiceFaqItem[];
  };
  leadForm: {
    heading: string;
    subheading: string;
    defaultTask: string;
    taskPlaceholder: string;
    formatOptions?: ServiceLeadFormatOptions;
    singleAction?: ServiceLeadSingleAction;
  };
  related: {
    heading: string;
    items: ServiceRelatedCard[];
  };
  schema: {
    serviceName: string;
    serviceType: string;
    description: string;
    priceCurrency?: string;
    lowPrice: string;
    highPrice?: string;
    offerCount?: string;
    areaServed: string[];
    offerCatalog?: {
      name: string;
      items: {
        name: string;
        description: string;
      }[];
    };
  };
}
