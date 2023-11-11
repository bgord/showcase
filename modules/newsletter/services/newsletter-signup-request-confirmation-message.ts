import * as bg from "@bgord/node";

import * as VO from "../value-objects";
import * as infra from "../../../infra";

type NewsletterSignupConfirmationMessageType = {
  subject: bg.Schema.EmailSubjectType;
  html: bg.Schema.EmailContentHtmlType;
};

type NewsletterSignupRequestConfirmationMessageConfigType = Pick<
  VO.NewsletterSignupType,
  "id" | "requestToken"
>;

export class NewsletterSignupRequestConfirmationMessage {
  private readonly message: NewsletterSignupConfirmationMessageType;

  constructor(payload: NewsletterSignupRequestConfirmationMessageConfigType) {
    const year = new Date().getFullYear();

    const confirmationLink =
      NewsletterSignupRequestConfirmationMessage.getConfirmationLink(payload);

    this.message = {
      subject: bg.Schema.EmailSubject.parse(
        "SHOWCASE newsletter signup confirmation"
      ),
      html: bg.Schema.EmailContentHtml.parse(/* HTML */ `
        <h1>Showcase</h1>

        <p>
          You requested for access to the SHOWCASE newsletter, which is sent
          every time a new resource is uploaded.
        </p>

        <p>
          Click
          <a href="${confirmationLink}">this link</a>
          to confirm the newsletter access.
        </p>

        <p>The link will be active for 3 days.</p>

        <p>If you received this email by accident, you can safely ignore it.</p>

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

  static getConfirmationLink(
    payload: NewsletterSignupRequestConfirmationMessageConfigType
  ) {
    return `${infra.Env.BASE_URL}/newsletter-signup/${payload.id}/confirm/${payload.requestToken}`;
  }
}
