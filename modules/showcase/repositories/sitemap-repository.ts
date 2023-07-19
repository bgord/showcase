import * as bg from "@bgord/node";

export class SitemapRepository {
  static async getEntries(): Promise<bg.SitemapEntryType[]> {
    return ["/", "/showcase"].map((loc) =>
      bg.SitemapEntry.parse({ loc, changefreq: "weekly" })
    );
  }
}
