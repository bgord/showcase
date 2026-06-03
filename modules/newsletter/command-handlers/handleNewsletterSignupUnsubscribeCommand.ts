import type * as Newsletter from "+newsletter";

export const handleNewsletterSignupUnsubscribeCommand =
  (repo: Newsletter.Ports.NewsletterSignUpRepositoryPort) =>
  async (command: Newsletter.Commands.NewsletterSignupUnsubscribeCommandType) => {
    const newsletterSignup = await repo.load(command.payload.id);
    command.revision.validate(newsletterSignup.revision.value);
    newsletterSignup.unsubscribe(command.payload.requestToken);
    await repo.save(newsletterSignup);
  };
