import { describe, it, expect, beforeEach, afterEach } from "vitest";
import React from "react";
import { render, act, cleanup } from "@testing-library/react";
import fs from "fs";
import path from "path";
import { useBirthdayStore } from "@/features/core/store/useBirthdayStore";
import { useDynamicSEO } from "@/features/core/seo/useDynamicSEO";

const SEOTestComponent = () => {
  const config = useBirthdayStore((state) => state.config);
  useDynamicSEO(config);
  return null;
};

describe("SEO, UX, and PWA Enhancements Test Suite", () => {
  const initialConfig = useBirthdayStore.getState().config;

  beforeEach(() => {
    document.title = "Initial Title";
    useBirthdayStore.setState({ config: { ...initialConfig } });
  });

  afterEach(() => {
    cleanup();
    useBirthdayStore.setState({ config: initialConfig });
  });

  describe("Dynamic Document Title in Index.tsx", () => {
    it("updates document title with English greeting when name is set", () => {
      act(() => {
        useBirthdayStore.setState({
          config: {
            ...initialConfig,
            name: "Alice",
            language: "en",
          },
        });
      });

      act(() => {
        render(<SEOTestComponent />);
      });
      expect(document.title).toBe("Happy Birthday Alice! 🎂");
    });

    it("updates document title with Bengali greeting when language is bn", () => {
      act(() => {
        useBirthdayStore.setState({
          config: {
            ...initialConfig,
            name: "অনিন্দিতা",
            language: "bn",
          },
        });
      });

      act(() => {
        render(<SEOTestComponent />);
      });
      expect(document.title).toBe("শুভ জন্মদিন অনিন্দিতা! 🎂");
    });

    it("updates document title with Hindi greeting when language is hi", () => {
      act(() => {
        useBirthdayStore.setState({
          config: {
            ...initialConfig,
            name: "राहुल",
            language: "hi",
          },
        });
      });

      act(() => {
        render(<SEOTestComponent />);
      });
      expect(document.title).toBe("जन्मदिन मुबारक राहुल! 🎂");
    });

    it("updates document title with French greeting when language is fr", () => {
      act(() => {
        useBirthdayStore.setState({
          config: {
            ...initialConfig,
            name: "Camille",
            language: "fr",
          },
        });
      });

      act(() => {
        render(<SEOTestComponent />);
      });
      expect(document.title).toBe("Joyeux Anniversaire Camille! 🎂");
    });

    it("falls back to default title when name is empty or whitespace", () => {
      act(() => {
        useBirthdayStore.setState({
          config: {
            ...initialConfig,
            name: "   ",
            language: "en",
          },
        });
      });

      act(() => {
        render(<SEOTestComponent />);
      });
      expect(document.title).toBe("Happy Birthday bro! 🎂");
    });
  });

  describe("index.html SEO, Social, and JSON-LD Verification", () => {
    const indexPath = path.resolve(process.cwd(), "index.html");
    const htmlContent = fs.readFileSync(indexPath, "utf-8");

    it("names Vedu and Santhosh in the title and link previews", () => {
      expect(htmlContent).toContain("<title>Happy Birthday Vedu! 🎂</title>");
      expect(htmlContent).toContain('<meta property="og:title" content="Hey Vedu! I\'ve got a little surprise for you 🎁" />');
      expect(htmlContent).toContain('<meta name="twitter:image:alt" content="Happy Birthday Vedu! From your cousin, Santhosh" />');
      expect(htmlContent).toContain('<meta property="og:locale" content="en_US" />');
    });

    it("does not point to the original project's site and asks not to be listed", () => {
      expect(htmlContent).not.toMatch(/naboraj|Birthday Bloom|NSGAMMING/i);
      expect(htmlContent).toContain('<meta name="robots" content="noindex, nofollow" />');
    });

    it("contains valid JSON-LD and a noscript message", () => {
      const jsonLdMatch = htmlContent.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
      const parsed = JSON.parse(jsonLdMatch![1]);
      expect(parsed["@graph"][0]["@type"]).toBe("WebSite");
      expect(htmlContent).toContain("<h1>Happy Birthday, Vedu! 🎂</h1>");
    });
  });

  describe("PWA Manifest Synchronization in public/site.webmanifest", () => {
    const manifestPath = path.resolve(process.cwd(), "public/site.webmanifest");
    const manifestContent = fs.readFileSync(manifestPath, "utf-8");
    const parsedManifest = JSON.parse(manifestContent);

    it("harmonizes theme_color, background_color, categories, and shortcuts", () => {
      expect(parsedManifest.theme_color).toBe("#1d1a40");
      expect(parsedManifest.background_color).toBe("#1d1a40");
      expect(parsedManifest.categories).toContain("entertainment");
      expect(parsedManifest.name).toContain("Vedu");
    });
  });

  describe("Robots.txt and Sitemap.xml Verification", () => {
    const robotsPath = path.resolve(process.cwd(), "public/robots.txt");
    const robotsContent = fs.readFileSync(robotsPath, "utf-8");

    it("robots.txt lets link previews read the page", () => {
      expect(robotsContent).toContain("User-agent: *");
      expect(robotsContent).not.toContain("naborajs.me");
    });

    const sitemapPath = path.resolve(process.cwd(), "public/sitemap.xml");
    const sitemapContent = fs.readFileSync(sitemapPath, "utf-8");

    it("sitemap.xml contains multilingual hreflang and archetypes", () => {
      expect(sitemapContent).toContain('xmlns:xhtml="http://www.w3.org/1999/xhtml"');
      expect(sitemapContent).toContain('hreflang="bn"');
      expect(sitemapContent).toContain('hreflang="hi"');
      expect(sitemapContent).toContain('hreflang="fr"');
      expect(sitemapContent).toContain("relationship=partner");
      expect(sitemapContent).toContain("relationship=friend");
      expect(sitemapContent).toContain("relationship=family");
    });
  });
});
