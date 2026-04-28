import type * as tools from "@bgord/tools";
import type * as Newsletter from "+newsletter";

export interface ListNewsletterSignupsExpired {
  execute(
    now: tools.Timestamp,
  ): Promise<ReadonlyArray<Pick<Newsletter.VO.NewsletterSignupSnapshot, "id" | "revision">>>;
}
