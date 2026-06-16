import type * as Newsletter from "+newsletter";

export const handleNewsletterSignUpConfirmationResendCommand =
  (repo: Newsletter.Ports.NewsletterSignUpRepositoryPort) =>
  async (command: Newsletter.Commands.NewsletterSignUpConfirmationResendCommandType) => {
    const newsletterSignup = await repo.load(command.payload.id);
    command.revision.validate(newsletterSignup.revision.value);
    newsletterSignup.resend(command.payload.requestToken);
    await repo.save(newsletterSignup);
  };
