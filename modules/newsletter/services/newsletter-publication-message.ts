import * as bg from "@bgord/node";

import * as Publishing from "../../publishing";
import * as VO from "../value-objects";
import * as infra from "../../../infra";

type NewsletterPublicationMessageType = {
  subject: bg.Schema.EmailSubjectType;
  html: bg.Schema.EmailContentHtmlType;
};

type NewsletterPublicationMessageConfigType = Pick<
  VO.NewsletterSignupType,
  "id" | "requestToken"
>;

export class NewsletterPublicationMessage {
  message: NewsletterPublicationMessageType;

  constructor(
    config: NewsletterPublicationMessageConfigType,
    resourceId: Publishing.VO.ResourceIdType
  ) {
    const year = new Date().getFullYear();

    this.message = {
      subject: bg.Schema.EmailSubject.parse("New SHOWCASE publication"),
      html: bg.Schema.EmailContentHtml.parse(/* HTML */ `
        <h1>Showcase</h1>

        <p>New SHOWCASE publication just dropped.</p>

        <a href="${this.getShowcaseLink(resourceId)}">VISIT NEW SHOWCASE</a>.

        <p>
          If you no longer want to receive this emails, you can
          <a href="${this.getUnsubscribeLink(config)}">unsubscribe</a>.
        </p>

        <footer>SHOWCASE ${year}</footer>
      `),
    };
  }

  send(to: bg.Schema.EmailToType) {
    return infra.Mailer.send({
      from: infra.Env.EMAIL_FROM,
      to,
      subject: this.message.subject,
      text: this.message.html,
      html: this.message.html,
    });
  }

  private getUnsubscribeLink(payload: NewsletterPublicationMessageConfigType) {
    return `${infra.Env.BASE_URL}/newsletter-signup/${payload.id}/unsubscribe/${payload.requestToken}`;
  }

  private getShowcaseLink(resourceId: Publishing.VO.ResourceIdType) {
    return `${infra.Env.BASE_URL}/showcase#${resourceId}`;
  }
}
