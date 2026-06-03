import type * as Newsletter from "+newsletter";

export const handleNewsletterSignupConfirmationResendCommand =
  (repo: Newsletter.Ports.NewsletterSignUpRepositoryPort) =>
  async (command: Newsletter.Commands.NewsletterSignupConfirmationResendCommandType) => {
    const newsletterSignup = await repo.load(command.payload.id);
    command.revision.validate(newsletterSignup.revision.value);
    newsletterSignup.resend(command.payload.requestToken);
    await repo.save(newsletterSignup);
  };
