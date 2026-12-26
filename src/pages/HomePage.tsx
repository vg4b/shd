import React, { useEffect } from "react";
import Layout from "../components/Layout";
import InfoTile from "../components/InfoTile";
import { useLanguage } from "../contexts/LanguageContext";
import { DiscountCoupon } from "../types";
import { domainAiCoupon, validCoupons } from "../coupons";
import { translations } from "../i18n/translations";
import { useSeo, currentMonthLabel, SITE_URL } from "../hooks/useSeo";

const getLocalizedUrl = (baseUrl: string, language: string): string => {
  if (language === "cs") return baseUrl;
  if (language === "sk") {
    return baseUrl
      .replace("vedos.cz", "vedos.cz/sk")
      .replace("wedos.com/cs/", "wedos.com/sk/");
  }
  return baseUrl
    .replace("vedos.cz", "vedos.cz/en")
    .replace("wedos.com/cs/", "wedos.com/en/");
};

const HomePage: React.FC = () => {
  const { t, language } = useLanguage();

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const month = currentMonthLabel(language);
  useSeo({
    title: t("homeTitle").replace("{month}", month),
    description: t("homeDescription").replace("{month}", month),
    path: "",
    language,
  });

  const homeSeo = translations[language].homeSeo;

  const coupons: DiscountCoupon[] = [
    {
      description: t("coupons.hostingAi") + ":",
      code: validCoupons.hostingAi.code,
      validUntil: validCoupons.hostingAi.validUntil,
    },
    {
      description: t("coupons.domains") + ":",
      code: validCoupons.domains.code,
    },
    {
      description: t("coupons.domainAi") + ":",
      code: domainAiCoupon.code,
    },
    {
      description: t("coupons.vpsOn") + ":",
      code: validCoupons.vpsOn.code,
    },
    {
      description: t("coupons.vpsSsd") + ":",
      code: validCoupons.vpsSsd.code,
    },
    {
      description: t("coupons.disk") + ":",
      code: validCoupons.disk.code,
    },
    {
      description: t("coupons.mailhosting") + ":",
      code: validCoupons.mailhosting.code,
    },
    {
      description: t("coupons.renewal") + ":",
      code: validCoupons.renewal.code,
      validUntil: validCoupons.renewal.validUntil,
      additionalInfo: {
        text: t("coupons.renewalInfo.text"),
        linkText: t("coupons.renewalInfo.linkText"),
        linkUrl: t("coupons.renewalInfo.linkUrl"),
      },
    },
  ];

  return (
    <Layout>
      {/* Structured Data for AI and Search Engines */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Slevy Hosting Domény",
          url: `https://slevy-hosting-domeny.cz${
            language === "cs" ? "/" : `/${language}/`
          }`,
          description: t("subtitle"),
          inLanguage: language,
        })}
      </script>
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "@id": `${SITE_URL}/#organization`,
          name: "Slevy Hosting Domény",
          url: SITE_URL,
          logo: `${SITE_URL}/android-chrome-512x512.png`,
          description:
            "Ověřené slevové kódy a kupóny na služby Vedos.cz (WEDOS): Hosting AI², Mailhosting AI², domény, VPS a Disk.",
          email: "shd@fixweb.cz",
          founder: { "@type": "Person", name: "Václav Gabriel" },
          address: {
            "@type": "PostalAddress",
            streetAddress: "Krkoškova 37",
            addressLocality: "Brno",
            addressCountry: "CZ",
          },
          sameAs: ["https://fixweb.cz"],
          contactPoint: {
            "@type": "ContactPoint",
            contactType: "customer service",
            email: "shd@fixweb.cz",
            url: `${SITE_URL}/contact/`,
            availableLanguage: [
              "Czech",
              "English",
              "Slovak",
              "German",
              "Polish",
              "Italian",
            ],
          },
        })}
      </script>
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Aktuální slevové kupóny Vedos.cz",
          description: "Seznam aktuálních slevových kupónů na služby Vedos.cz",
          numberOfItems: coupons.length,
          itemListElement: coupons.map((coupon, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "Offer",
              name: coupon.description,
              description: coupon.description,
              priceSpecification: {
                "@type": "PriceSpecification",
                eligibleQuantity: {
                  "@type": "QuantitativeValue",
                  unitText: `Discount Code: ${coupon.code}`,
                },
              },
              seller: {
                "@type": "Organization",
                name: "Vedos.cz",
              },
            },
          })),
        })}
      </script>
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: t("title"),
              item: `https://slevy-hosting-domeny.cz${
                language === "cs" ? "/" : `/${language}/`
              }`,
            },
          ],
        })}
      </script>

      <div className="hero-section">
        <div className="row align-items-center">
          <div className="col-lg-7">
            <h1 className="display-4 fw-bold">{t("title")}</h1>
            <p className="lead mb-4">{t("subtitle")}</p>
            <div className="d-flex flex-wrap gap-3">
              <a
                href={getLocalizedUrl("https://vedos.cz/?ap=Lf2pCY", language)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-modern btn-modern-primary"
              >
                {t("cta")}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
              </a>
            </div>
          </div>
          <div className="col-lg-5 mt-4 mt-lg-0">
            <div className="hero-coupons">
              <h3 className="h5 mb-3 text-white-50">{t("topCoupons")}</h3>
              <div className="hero-coupon-item">
                <span>{t("services.hostingAi.title")}</span>
                <span className="hero-coupon-code">{validCoupons.hostingAi.code}</span>
              </div>
              <div className="hero-coupon-item">
                <span>{t("services.mailhosting.title")}</span>
                <span className="hero-coupon-code">{validCoupons.mailhosting.code}</span>
              </div>
              <div className="hero-coupon-item">
                <span>{t("services.vpsOn.title")}</span>
                <span className="hero-coupon-code">{validCoupons.vpsOn.code}</span>
              </div>
              <div className="hero-coupon-item">
                <span>{t("services.domains.title")}</span>
                <span className="hero-coupon-code">{validCoupons.domains.code}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <InfoTile
          title={t("services.hostingAi.title")}
          content={t("services.hostingAi.content")}
          icon="hosting"
          recommended
          recommendedLabel={t("recommended")}
          discountCode={{
            code: validCoupons.hostingAi.code,
            validUntil: validCoupons.hostingAi.validUntil,
          }}
          internalLink="/hosting-ai"
        />
        <InfoTile
          title={t("services.domains.title")}
          content={t("services.domains.content")}
          icon="domain"
          discountCode={{
            code: validCoupons.domains.code,
            validUntil: validCoupons.domains.validUntil,
          }}
          internalLink="/domains"
        />
        <InfoTile
          title={t("services.domainAi.title")}
          content={t("services.domainAi.content")}
          icon="domain"
          discountCode={{
            code: domainAiCoupon.code,
            validUntil: domainAiCoupon.validUntil,
          }}
          internalLink="/domains"
        />
        <InfoTile
          title={t("services.vpsOn.title")}
          content={t("services.vpsOn.content")}
          icon="vps"
          discountCode={{
            code: validCoupons.vpsOn.code,
            validUntil: validCoupons.vpsOn.validUntil,
          }}
          internalLink="/vps-on"
        />
        <InfoTile
          title={t("services.vpsSsd.title")}
          content={t("services.vpsSsd.content")}
          icon="vps"
          discountCode={{
            code: validCoupons.vpsSsd.code,
            validUntil: validCoupons.vpsSsd.validUntil,
          }}
          internalLink="/vps-ssd"
        />
        <InfoTile
          title={t("services.disk.title")}
          content={t("services.disk.content")}
          icon="disk"
          discountCode={{
            code: validCoupons.disk.code,
            validUntil: validCoupons.disk.validUntil,
          }}
          internalLink="/disk"
        />
        <InfoTile
          title={t("services.mailhosting.title")}
          content={t("services.mailhosting.content")}
          icon="mail"
          discountCode={{
            code: validCoupons.mailhosting.code,
            validUntil: validCoupons.mailhosting.validUntil,
          }}
          internalLink="/mailhosting"
        />
        <InfoTile
          title={t("services.renewal.title")}
          content={t("services.renewal.content")}
          icon="renewal"
          discountCode={{
            code: validCoupons.renewal.code,
            validUntil: validCoupons.renewal.validUntil,
          }}
          internalLink="/renewal"
        />
      </div>

      <section className="seo-content mt-5">
        <h2 className="h3 mb-3">{homeSeo.heading}</h2>
        {homeSeo.paragraphs.map((para) => (
          <p key={para}>{para}</p>
        ))}
      </section>
    </Layout>
  );
};

export default HomePage;
