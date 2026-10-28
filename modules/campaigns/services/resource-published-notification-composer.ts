import type * as tools from "@bgord/tools";
import * as Newsletter from "+newsletter";
import type * as Showcase from "+showcase";

export class ResourcePublishedNotificationComposer {
  protected getShowcaseLink(BASE_URL: tools.UrlWithoutSlashType, resourceId: Showcase.VO.ResourceIdType) {
    return `${BASE_URL}#${resourceId}`;
  }

  protected getUnsubscribeLink(BASE_URL: tools.UrlWithoutSlashType, recipient: Newsletter.OHQ.Recipient) {
    return Newsletter.VO.NewsletterSignUpLinks.unsubscribe(BASE_URL, recipient);
  }
}
