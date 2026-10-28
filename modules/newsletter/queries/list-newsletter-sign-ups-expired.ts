import type * as tools from "@bgord/tools";
import type * as Newsletter from "+newsletter";

export interface ListNewsletterSignUpsExpired {
  execute(
    cutoff: tools.Timestamp,
  ): Promise<ReadonlyArray<Pick<Newsletter.VO.NewsletterSignUpSnapshot, "id" | "revision">>>;
}
