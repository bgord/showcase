import * as bg from "@bgord/node";

import * as VO from "../value-objects";
import * as infra from "../../../infra";

type NewsletterSignupConfirmationMessageType = {
  subject: bg.Schema.EmailSubjectType;
  html: bg.Schema.EmailContentHtmlType;
};

export class NewsletterSignupRequestConfirmationMessage {
  message: NewsletterSignupConfirmationMessageType;

  constructor(payload: VO.NewsletterSignupType) {
    const { BASE_URL } = infra.Env;
    const { id, requestToken } = payload;

    const link = `${BASE_URL}/newsletter-signup/${id}/confirm/${requestToken}`;
    const year = new Date().getFullYear();

    this.message = {
      subject: bg.Schema.EmailSubject.parse(
        "SHOWCASE newsletter signup confirmation"
      ),
      html: bg.Schema.EmailContentHtml.parse(/* HTML */ `
        <h1>Showcase</h1>

        <p>
          You requested for access to the SHOWCASE newsletter, which is sent
          every time a new resource is uploaded
        </p>

        <p>
          Click <a href="${link}">this link</a> to confirm the newsletter
          access.
        </p>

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
}
