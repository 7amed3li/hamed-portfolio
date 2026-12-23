import type { MetadataRoute } from "next";
import { servicesData } from "@/lib/services-data";
import { caseStudiesData } from "@/lib/case-studies-data";
import { posts } from "#site/content";
import { CONTENT_LAST_MODIFIED, SITE_URL } from "@/lib/seo-config";
import { HUB_SLUG, STORIES_LAST_MODIFIED, spokeDefs } from "@/lib/nodesecure-pr-meta";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL;
  const locales = ["en", "ar", "tr"];

  const entries: MetadataRoute.Sitemap = [];

  // Main pages per locale
  for (const locale of locales) {
    entries.push({
      url: `${baseUrl}/${locale}`,
      lastModified: new Date(CONTENT_LAST_MODIFIED.home),
      alternates: {
        languages: {
          "x-default": `${baseUrl}/en`,
          ...Object.fromEntries(locales.map((l) => [l, `${baseUrl}/${l}`])),
        },
      },
    });

    entries.push({
      url: `${baseUrl}/${locale}/hire`,
      lastModified: new Date(CONTENT_LAST_MODIFIED.hire),
      alternates: {
        languages: {
          "x-default": `${baseUrl}/en/hire`,
          ...Object.fromEntries(locales.map((l) => [l, `${baseUrl}/${l}/hire`])),
        },
      },
    });

    entries.push({
      url: `${baseUrl}/${locale}/faq`,
      lastModified: new Date(CONTENT_LAST_MODIFIED.faq),
      alternates: {
        languages: {
          "x-default": `${baseUrl}/en/faq`,
          ...Object.fromEntries(locales.map((l) => [l, `${baseUrl}/${l}/faq`])),
        },
      },
    });

    entries.push({
      url: `${baseUrl}/${locale}/web-tasarim-fiyatlari`,
      lastModified: new Date(CONTENT_LAST_MODIFIED.pricingGuide),
      alternates: {
        languages: {
          "x-default": `${baseUrl}/en/web-tasarim-fiyatlari`,
          ...Object.fromEntries(locales.map((l) => [l, `${baseUrl}/${l}/web-tasarim-fiyatlari`])),
        },
      },
    });

    entries.push({
      url: `${baseUrl}/${locale}/services`,
      lastModified: new Date(CONTENT_LAST_MODIFIED.services),
      alternates: {
        languages: {
          "x-default": `${baseUrl}/en/services`,
          ...Object.fromEntries(locales.map((l) => [l, `${baseUrl}/${l}/services`])),
        },
      },
    });

    // Service pages for all locales
    const currentServices = servicesData[locale] || servicesData.en;
    for (const service of currentServices) {
      entries.push({
        url: `${baseUrl}/${locale}/services/${service.slug}`,
        lastModified: new Date(CONTENT_LAST_MODIFIED.services),
        alternates: {
          languages: {
            "x-default": `${baseUrl}/en/services/${service.slug}`,
            en: `${baseUrl}/en/services/${service.slug}`,
            ar: `${baseUrl}/ar/services/${service.slug}`,
            tr: `${baseUrl}/tr/services/${service.slug}`,
          },
        },
      });
    }

    // Case study pages
    const currentCaseStudies = caseStudiesData[locale] || caseStudiesData.en;
    for (const cs of currentCaseStudies) {
      entries.push({
        url: `${baseUrl}/${locale}/case-studies/${cs.slug}`,
        // The NodeSecure hub's pull request section was rebuilt on the
        // stories date; other case studies keep their own honest date.
        lastModified: new Date(
          cs.slug === HUB_SLUG ? STORIES_LAST_MODIFIED : CONTENT_LAST_MODIFIED.caseStudies
        ),
        ...(cs.images && cs.images.length > 0
          ? { images: cs.images.map((img) => `${baseUrl}${img.src}`) }
          : {}),
        alternates: {
          languages: {
            "x-default": `${baseUrl}/en/case-studies/${cs.slug}`,
            ...Object.fromEntries(locales.map((l) => [l, `${baseUrl}/${l}/case-studies/${cs.slug}`])),
          },
        },
      });
    }

    // NodeSecure pull request story pages (spokes under the hub)
    for (const spoke of spokeDefs) {
      entries.push({
        url: `${baseUrl}/${locale}/case-studies/${HUB_SLUG}/${spoke.slug}`,
        lastModified: new Date(STORIES_LAST_MODIFIED),
        alternates: {
          languages: {
            "x-default": `${baseUrl}/en/case-studies/${HUB_SLUG}/${spoke.slug}`,
            ...Object.fromEntries(
              locales.map((l) => [l, `${baseUrl}/${l}/case-studies/${HUB_SLUG}/${spoke.slug}`])
            ),
          },
        },
      });
    }

    // App pages
    entries.push({
      url: `${baseUrl}/${locale}/apps/sila`,
      lastModified: new Date(CONTENT_LAST_MODIFIED.sila),
      images: [`${baseUrl}/apps/sila/icon.png`],
      alternates: {
        languages: {
          "x-default": `${baseUrl}/en/apps/sila`,
          ...Object.fromEntries(locales.map((l) => [l, `${baseUrl}/${l}/apps/sila`])),
        },
      },
    });

    entries.push({
      url: `${baseUrl}/${locale}/apps/hamedprint`,
      lastModified: new Date(CONTENT_LAST_MODIFIED.hamedprint),
      images: [`${baseUrl}/apps/hamedprint/og.jpg`],
      alternates: {
        languages: {
          "x-default": `${baseUrl}/en/apps/hamedprint`,
          ...Object.fromEntries(
            [...locales, "pt", "id"].map((l) => [l, `${baseUrl}/${l}/apps/hamedprint`])
          ),
        },
      },
    });

    entries.push({
      url: `${baseUrl}/${locale}/apps`,
      lastModified: new Date(CONTENT_LAST_MODIFIED.hamedprint),
      alternates: {
        languages: {
          "x-default": `${baseUrl}/en/apps`,
          ...Object.fromEntries(locales.map((l) => [l, `${baseUrl}/${l}/apps`])),
        },
      },
    });

    // Blog Post Pages & latest post date for blog index
    const localePosts = posts.filter((post) => post.published && post.lang === locale);
    const latestPostDate = localePosts.reduce((latest, p) => {
      const d = new Date(p.updated || p.date);
      return d > latest ? d : latest;
    }, new Date("2026-10-15"));

    // Blog Main Page
    entries.push({
      url: `${baseUrl}/${locale}/blog`,
      lastModified: latestPostDate,
      alternates: {
        languages: {
          "x-default": `${baseUrl}/en/blog`,
          ...Object.fromEntries(locales.map((l) => [l, `${baseUrl}/${l}/blog`])),
        },
      },
    });

    for (const post of localePosts) {
      const slug = post.slug.split("/").pop() || post.slug;
      entries.push({
        url: `${baseUrl}/${locale}/blog/${slug}`,
        lastModified: new Date(post.updated || post.date),
        ...(post.coverImage ? { images: [`${baseUrl}${post.coverImage}`] } : {}),
        alternates: {
          languages: {
            "x-default": `${baseUrl}/en/blog/${slug}`,
            en: `${baseUrl}/en/blog/${slug}`,
            ar: `${baseUrl}/ar/blog/${slug}`,
            tr: `${baseUrl}/tr/blog/${slug}`,
          },
        },
      });
    }
  }

  for (const locale of ["pt", "id"]) {
    entries.push({
      url: `${baseUrl}/${locale}/apps/hamedprint`,
      lastModified: new Date(CONTENT_LAST_MODIFIED.hamedprint),
      images: [`${baseUrl}/apps/hamedprint/og.jpg`],
      alternates: {
        languages: {
          "x-default": `${baseUrl}/en/apps/hamedprint`,
          ...Object.fromEntries(
            [...locales, "pt", "id"].map((l) => [l, `${baseUrl}/${l}/apps/hamedprint`])
          ),
        },
      },
    });
  }

  return entries;
}
