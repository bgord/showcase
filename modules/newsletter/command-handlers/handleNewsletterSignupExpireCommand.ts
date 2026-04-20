
import type * as Newsletter from "+newsletter";

export const handleNewsletterSignupExpireCommand =
  (repo: Newsletter.Ports.NewsletterSignupRepositoryPort) =>
  async (command: Newsletter.Commands.NewsletterSignupExpireCommandType) => {
    const newsletterSignup = await repo.load(command.payload.id);
    command.revision.validate(newsletterSignup.revision.value);
    newsletterSignup.tryToExpire();
    await repo.save(newsletterSignup);
  };
