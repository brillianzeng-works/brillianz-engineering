import { queryOptions } from "@tanstack/react-query";
import { getSiteContent } from "@/lib/cms.functions";
import { fallbackContent, type SiteContent } from "@/lib/cms-types";

export const siteContentQuery = queryOptions({
  queryKey: ["site-content"],
  queryFn: async (): Promise<SiteContent> => {
    try {
      return (await getSiteContent()) as SiteContent;
    } catch {
      return fallbackContent;
    }
  },
  staleTime: 60_000,
});
