import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import {
  fallbackContent,
  type SiteContent,
  type Service,
  type Project,
  type MediaItem,
  type Testimonial,
  type Faq,
} from "@/lib/cms-types";

export const getSiteContent = createServerFn({ method: "GET" }).handler(
  async (): Promise<SiteContent> => {
    const url = process.env["SUPABASE_URL"];
    const key = process.env["SUPABASE_PUBLISHABLE_KEY"] ?? process.env["SUPABASE_ANON_KEY"];
    if (!url || !key) return fallbackContent;

    try {
      const supabase = createClient<Database>(url, key, {
        auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
      });

      const [settings, services, projects, media, testimonials, faqs] = await Promise.all([
        supabase.from("site_settings").select("key,value"),
        supabase.from("services").select("*").eq("published", true).order("sort"),
        supabase.from("projects").select("*").eq("published", true).order("sort"),
        supabase.from("media").select("*").eq("published", true).order("sort"),
        supabase.from("testimonials").select("*").eq("published", true).order("sort"),
        supabase.from("faqs").select("*").eq("published", true).order("sort"),
      ]);

      const settingsMap = Object.fromEntries(
        (settings.data ?? []).map((r) => [r.key, (r.value ?? {}) as Record<string, import('@/lib/cms-types').Json>]),
      );

      return {
        settings: Object.keys(settingsMap).length ? settingsMap : fallbackContent.settings,
        services: (services.data?.length
          ? (services.data as unknown as Service[])
          : fallbackContent.services) as Service[],
        projects: (projects.data?.length
          ? (projects.data as unknown as Project[])
          : fallbackContent.projects) as Project[],
        media: (media.data?.length
          ? (media.data as unknown as MediaItem[])
          : fallbackContent.media) as MediaItem[],
        testimonials: (testimonials.data?.length
          ? (testimonials.data as unknown as Testimonial[])
          : fallbackContent.testimonials) as Testimonial[],
        faqs: (faqs.data?.length ? (faqs.data as unknown as Faq[]) : fallbackContent.faqs) as Faq[],
      };
    } catch {
      return fallbackContent;
    }
  },
);
