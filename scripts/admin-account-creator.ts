import * as bg from "@bgord/bun";
import type * as tools from "@bgord/tools";
import { eq } from "drizzle-orm";
import * as v from "valibot";
import * as Auth from "+auth";
import { db } from "+infra/db";
import * as Schema from "+infra/schema";
import type { AuthInstance } from "+infra/tools/shield-auth.strategy";

type Dependencies = {
  Logger: bg.LoggerPort;
  IdProvider: bg.IdProviderPort;
  Clock: bg.ClockPort;
  CommitConfig: bg.StaticConfigPort<bg.CommitShaValueType>;
  Auth: AuthInstance;
  EventStore: bg.EventStorePort<Auth.Events.AccountCreatedEventType>;
};

export class AdminAccountCreator {
  constructor(private readonly deps: Dependencies) {}

  async create(email: tools.EmailType, password: bg.BasicAuthPasswordType) {
    const correlationId = v.parse(bg.CorrelationId, this.deps.IdProvider.generate());

    await bg.CorrelationStorage.run(correlationId, async () => {
      const existing = await db.$count(Schema.users, eq(Schema.users.email, email));

      if (existing > 0) {
        return this.deps.Logger.info({
          message: "Admin account exists",
          component: "infra",
          operation: "admin_account_creator",
        });
      }

      const account = await this.deps.Auth.api.signUpEmail({ body: { email, name: email, password } });

      await db.update(Schema.users).set({ emailVerified: true }).where(eq(Schema.users.email, email));

      const event = bg.event(
        Auth.Events.AccountCreatedEvent,
        `account_${account.user.id}`,
        { userId: v.parse(Auth.VO.UserId, account.user.id), timestamp: this.deps.Clock.now().ms },
        this.deps,
      );

      await this.deps.EventStore.save([event]);
    });
  }
}
