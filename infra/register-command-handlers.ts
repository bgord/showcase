import * as bg from "@bgord/bun";
import { languages } from "+languages";
import type { BootstrapType } from "+infra/bootstrap";
import * as Newsletter from "+newsletter";

export function registerCommandHandlers({ Adapters, Tools }: BootstrapType) {
  const deps = { ...Adapters.System, ...Tools };

  Tools.CommandBus.on(
    bg.Preferences.Commands.SET_USER_LANGUAGE_COMMAND,
    bg.Preferences.CommandHandlers.handleSetUserLanguageCommand(languages, {
      ...deps,
      UserLanguageQuery: Adapters.Preferences.UserLanguageQuery,
    }),
  );

  Tools.CommandBus.on(
    Newsletter.Commands.NEWSLETTER_SIGNUP_REQUEST_COMMAND,
    Newsletter.CommandHandlers.handleNewsletterSignupRequestCommand({
      ...deps,
      GetEmailCountQuery: Adapters.Newsletter.GetEmailCountQuery,
      repo: Adapters.Newsletter.NewsletterSignupRepository,
    }),
  );
  Tools.CommandBus.on(
    Newsletter.Commands.NEWSLETTER_SIGNUP_CONFIRM_COMMAND,
    Newsletter.CommandHandlers.handleNewsletterSignupConfirmCommand(
      Adapters.Newsletter.NewsletterSignupRepository,
    ),
  );
  Tools.CommandBus.on(
    Newsletter.Commands.NEWSLETTER_SIGNUP_EXPIRE_COMMAND,
    Newsletter.CommandHandlers.handleNewsletterSignupExpireCommand(
      Adapters.Newsletter.NewsletterSignupRepository,
    ),
  );
  Tools.CommandBus.on(
    Newsletter.Commands.NEWSLETTER_SIGNUP_UNSUBSCRIBE_COMMAND,
    Newsletter.CommandHandlers.handleNewsletterSignupUnsubscribeCommand(
      Adapters.Newsletter.NewsletterSignupRepository,
    ),
  );
  Tools.CommandBus.on(
    Newsletter.Commands.NEWSLETTER_SIGNUP_CONFIRMATION_RESEND_COMMAND,
    Newsletter.CommandHandlers.handleNewsletterSignupConfirmationResendCommand(
      Adapters.Newsletter.NewsletterSignupRepository,
    ),
  );
}
