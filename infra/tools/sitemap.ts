import * as bg from "@bgord/bun";
import * as v from "valibot";
import type { EnvironmentResultType } from "+infra/env";

export function createSitemap(Env: EnvironmentResultType): bg.Sitemap {
  return new bg.Sitemap([
    new bg.SitemapEntriesProviderStaticAdapter([
      new bg.SitemapEntry({ loc: v.parse(bg.SitemapUrl, Env.BASE_URL) }),
    ]),
  ]);
}
