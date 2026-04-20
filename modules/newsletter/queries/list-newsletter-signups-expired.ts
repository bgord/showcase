import * as tools from "@bgord/tools";
import * as Newsletter from "+newsletter";

export interface ListNewsletterSignupsExpired {
  execute(
    now: tools.TimestampValueType,
  ): Promise<ReadonlyArray<Pick<Newsletter.VO.NewsletterSignupSnapshot, "id" | "revision">>>;
}
