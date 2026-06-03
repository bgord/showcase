import type * as Newsletter from "+newsletter";

export const handleNewsletterSignupConfirmCommand =
  (repo: Newsletter.Ports.NewsletterSignUpRepositoryPort) =>
  async (command: Newsletter.Commands.NewsletterSignupConfirmCommandType) => {
    const newsletterSignup = await repo.load(command.payload.id);
    command.revision.validate(newsletterSignup.revision.value);
    newsletterSignup.confirm(command.payload.requestToken);
    await repo.save(newsletterSignup);
  };
