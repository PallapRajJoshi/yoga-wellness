import { site } from "@/data/site";
import type {
  FAQ,
  Post,
  PricingPlan,
  PrivateSession,
  Recipe,
  Retreat,
  Teacher,
  WellnessPlan,
  WellnessService,
  Workshop,
  YogaClass,
} from "@/types";
import { absoluteUrl } from "./seo";

type Json = Record<string, unknown>;

export function organizationSchema(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.siteUrl,
    logo: absoluteUrl("/images/logo.svg"),
    slogan: site.tagline,
    email: site.email,
    sameAs: [site.social.instagram, site.social.youtube],
  };
}

export function localBusinessSchema(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "SportsActivityLocation",
    additionalType: "https://schema.org/HealthClub",
    name: site.name,
    description: site.description,
    url: site.siteUrl,
    image: site.heroPoster.src,
    email: site.email,
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      ...(site.address.street ? { streetAddress: site.address.street } : {}),
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      ...(site.address.postalCode ? { postalCode: site.address.postalCode } : {}),
      addressCountry: "IN",
    },
    geo: { "@type": "GeoCoordinates", ...site.geo },
  };
}

export function eventSchema(r: Retreat): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: r.title,
    description: r.summary,
    startDate: r.startDate,
    endDate: r.endDate,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    image: [r.image.src],
    location: {
      "@type": "Place",
      name: r.location,
      address: { "@type": "PostalAddress", addressLocality: r.location, addressCountry: "IN" },
    },
    organizer: { "@type": "Organization", name: site.name, url: site.siteUrl },
    offers: r.rooms.map((room) => ({
      "@type": "Offer",
      name: room.name,
      price: room.pricePerPerson,
      priceCurrency: site.currency.code,
      availability: r.spacesLeft > 0 ? "https://schema.org/InStock" : "https://schema.org/SoldOut",
      url: absoluteUrl(`/retreats/${r.slug}`),
    })),
  };
}

export function personSchema(t: Teacher): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: t.name,
    jobTitle: t.role,
    description: t.bio,
    image: t.image.src,
    url: absoluteUrl(`/teachers/${t.slug}`),
    worksFor: { "@type": "Organization", name: site.name },
    knowsLanguage: t.languages,
    knowsAbout: t.styles,
    sameAs: [t.instagram],
  };
}

export function offersSchema(plans: PricingPlan[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: `${site.name} pricing`,
    itemListElement: plans.map((p) => ({
      "@type": "Offer",
      name: p.name,
      description: p.description,
      price: p.price,
      priceCurrency: site.currency.code,
      url: absoluteUrl("/pricing"),
    })),
  };
}

export function blogPostingSchema(p: Post, author: Teacher | undefined): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    description: p.excerpt,
    image: [p.image.src],
    datePublished: p.date,
    author: author ? { "@type": "Person", name: author.name } : undefined,
    publisher: { "@type": "Organization", name: site.name, logo: absoluteUrl("/images/logo.svg") },
    mainEntityOfPage: absoluteUrl(`/journal/${p.slug}`),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqSchema(faqs: FAQ[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

const provider = () => ({ "@type": "Organization", name: site.name, url: site.siteUrl });

export function serviceSchema(svc: WellnessService, practitioner?: Teacher): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: svc.title,
    description: svc.summary,
    serviceType: "Wellness",
    image: svc.image.src,
    url: absoluteUrl(`/wellness/${svc.slug}`),
    provider: practitioner
      ? { "@type": "Person", name: practitioner.name, worksFor: provider() }
      : provider(),
    offers: { "@type": "Offer", price: svc.price, priceCurrency: site.currency.code },
  };
}

export function privateSessionsSchema(items: PrivateSession[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Private yoga sessions",
    serviceType: "Private yoga instruction",
    provider: provider(),
    url: absoluteUrl("/private-sessions"),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Private sessions",
      itemListElement: items.map((i) => ({
        "@type": "Offer",
        name: i.title,
        description: i.description,
        ...(i.price !== null ? { price: i.price, priceCurrency: site.currency.code } : {}),
      })),
    },
  };
}

export function workshopEventSchema(w: Workshop, teacher?: Teacher): Json {
  const online = w.mode === "Online";
  const mixed = w.mode === "Both";
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: w.title,
    description: w.summary,
    startDate: `${w.date}T${w.time}:00+05:30`,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: mixed
      ? "https://schema.org/MixedEventAttendanceMode"
      : online
        ? "https://schema.org/OnlineEventAttendanceMode"
        : "https://schema.org/OfflineEventAttendanceMode",
    image: [w.image.src],
    location: online
      ? { "@type": "VirtualLocation", url: absoluteUrl("/workshops") }
      : {
          "@type": "Place",
          name: `${site.name} studio`,
          address: {
            "@type": "PostalAddress",
            addressLocality: site.address.city,
            addressCountry: "IN",
          },
        },
    performer: teacher ? { "@type": "Person", name: teacher.name } : undefined,
    organizer: provider(),
    offers: {
      "@type": "Offer",
      price: w.price,
      priceCurrency: site.currency.code,
      availability: "https://schema.org/InStock",
      url: absoluteUrl("/workshops"),
    },
  };
}

export function courseSchema(c: YogaClass): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: c.name,
    description: c.short,
    url: absoluteUrl(`/classes/${c.slug}`),
    provider: provider(),
    educationalLevel: c.level,
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: ["online", "onsite"],
      courseWorkload: `PT${c.durationMinutes}M`,
    },
  };
}

export function recipeSchema(r: Recipe): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Recipe",
    name: r.title,
    description: r.summary,
    image: r.image.src,
    url: absoluteUrl(`/nutrition/recipes/${r.slug}`),
    author: { "@type": "Organization", name: site.name },
    recipeCategory: r.category,
    suitableForDiet:
      r.diet === "Vegan"
        ? "https://schema.org/VeganDiet"
        : r.diet === "Vegetarian"
          ? "https://schema.org/VegetarianDiet"
          : undefined,
    prepTime: `PT${r.prepMinutes}M`,
    cookTime: `PT${r.cookMinutes}M`,
    totalTime: `PT${r.prepMinutes + r.cookMinutes}M`,
    recipeYield: `${r.serves} serving${r.serves > 1 ? "s" : ""}`,
    recipeIngredient: r.ingredients,
    recipeInstructions: r.steps.map((text) => ({ "@type": "HowToStep", text })),
    nutrition: {
      "@type": "NutritionInformation",
      calories: `${r.nutrition.calories} calories`,
      proteinContent: `${r.nutrition.protein} g`,
      carbohydrateContent: `${r.nutrition.carbs} g`,
      fatContent: `${r.nutrition.fat} g`,
      fiberContent: `${r.nutrition.fibre} g`,
    },
  };
}

export function wellnessPlanSchema(p: WellnessPlan): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: p.title,
    description: p.description,
    serviceType: "Yoga and nutrition program",
    image: p.image.src,
    url: absoluteUrl(`/wellness-plans#${p.slug}`),
    provider: provider(),
    offers: { "@type": "Offer", price: p.price, priceCurrency: site.currency.code },
  };
}
