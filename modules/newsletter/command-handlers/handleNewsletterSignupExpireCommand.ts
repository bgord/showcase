import type * as Newsletter from "+newsletter";

export const handleNewsletterSignupExpireCommand =
  (repo: Newsletter.Ports.NewsletterSignUpRepositoryPort) =>
  async (command: Newsletter.Commands.NewsletterSignupExpireCommandType) => {
    const newsletterSignup = await repo.load(command.payload.id);
    command.revision.validate(newsletterSignup.revision.value);
    newsletterSignup.expire();
    await repo.save(newsletterSignup);
  };
