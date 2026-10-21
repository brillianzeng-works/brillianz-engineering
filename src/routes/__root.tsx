import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { WhatsAppFloat } from "@/components/site/WhatsAppFloat";
import { siteContentQuery } from "@/lib/site-query";
import { company as companyOf, fallbackContent } from "@/lib/cms-types";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-background px-6 py-24">
      <div className="max-w-md text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--accent-strong)]">
          Error 404
        </p>
        <h1 className="mt-4 text-6xl font-black text-primary">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">
          We couldn't find that page
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page may have moved. Try our services, projects or gallery instead.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
          <Link
            to="/services"
            className="inline-flex min-h-11 items-center justify-center rounded-md border border-border px-5 text-sm font-semibold transition-colors hover:bg-secondary"
          >
            Our services
          </Link>
          <Link
            to="/contact"
            className="inline-flex min-h-11 items-center justify-center rounded-md border border-border px-5 text-sm font-semibold transition-colors hover:bg-secondary"
          >
            Contact us
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-background px-4 py-24">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex min-h-11 items-center justify-center rounded-md border border-input bg-background px-4 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Brillianz Engineering Works | Engineering Contractor in Eldoret, Kenya" },
      {
        name: "description",
        content:
          "Eldoret-based engineering contractor for elevated water towers, solar power, plumbing, electrical works and tiling across Kenya.",
      },
      { name: "author", content: "Brillianz Engineering Works" },
      { property: "og:site_name", content: "Brillianz Engineering Works" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "shortcut icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "@id": "https://brillianz-engineering.lovable.app/#business",
          name: "Brillianz Engineering Works",
          description:
            "Engineering contractor in Eldoret, Kenya delivering water towers, solar power, plumbing, electrical works and tiling.",
          url: "https://brillianz-engineering.lovable.app",
          telephone: "+254718774575",
          email: "brillianzeng@gmail.com",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Eldoret",
            addressRegion: "Uasin Gishu County",
            addressCountry: "KE",
          },
          geo: { "@type": "GeoCoordinates", latitude: 0.5143, longitude: 35.2698 },
          areaServed: { "@type": "Country", name: "Kenya" },
          openingHours: "Mo-Sa 08:00-18:00",
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function SiteChrome() {
  const { data } = useQuery({ ...siteContentQuery, initialData: fallbackContent });
  const company = companyOf(data);

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Header company={company} services={data.services} />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <Footer company={company} services={data.services} />
      <WhatsAppFloat whatsapp={company.whatsapp} />
    </div>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <SiteChrome />
    </QueryClientProvider>
  );
}
