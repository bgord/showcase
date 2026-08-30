import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import * as v from "valibot";
import * as Newsletter from "+newsletter";
import { bootstrap } from "+infra/bootstrap";
import { db } from "+infra/db";
import { registerCommandHandlers } from "+infra/register-command-handlers";
import { registerEventHandlers } from "+infra/register-event-handlers";
import * as Schema from "+infra/schema";

const tables = [
  Schema.events,
  Schema.newsletterSignUps,
  Schema.resources,
  Schema.photos,
  Schema.audios,
  Schema.videos,
  Schema.history,
  Schema.campaigns,
  Schema.userPreferences,
  Schema.users,
  Schema.sessions,
  Schema.accounts,
  Schema.verifications,
];

void (async function main() {
  for (const table of tables) await db.delete(table);

  const di = await bootstrap();
  const deps = { ...di.Adapters.System, ...di.Tools };

  registerEventHandlers(di.Env, di);
  registerCommandHandlers(di);

  const now = di.Adapters.System.Clock.now();
  const correlationId = v.parse(bg.CorrelationId, di.Adapters.System.IdProvider.generate());

  await bg.CorrelationStorage.run(correlationId, async () => {
    const emails = ["example@email.com"];

    for (const email of emails) {
      const facility = Newsletter.Aggregates.NewsletterSignUp.request(
        v.parse(Newsletter.VO.NewsletterSignUpId, di.Adapters.System.IdProvider.generate()),
        v.parse(Newsletter.VO.NewsletterSignUpEmail, email),
        now.ms,
        v.parse(Newsletter.VO.NewsletterSignUpRequestToken, di.Adapters.System.IdProvider.generate()),
        deps,
      );

      await di.Tools.EventStore.save(facility.pullEvents());
    }

    await Bun.sleep(tools.Duration.Ms(10).ms);

    process.exit(0);
  });
})();
