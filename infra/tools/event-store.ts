import * as bg from "@bgord/bun";
import * as tools from "@bgord/tools";
import { and, asc, desc, eq, gte, inArray, sql } from "drizzle-orm";
import type { AccountCreatedEventType, AccountDeletedEventType } from "+auth/events";
import type { CampaignRequestedEventType } from "+campaigns/events";
import { db } from "+infra/db";
import type { EnvironmentResultType } from "+infra/env";
import * as schema from "+infra/schema";
import type { NewsletterSignUpEventType } from "+newsletter/aggregates";
import type { AudioEventType, PhotoEventType, ResourceEventType, VideoEventType } from "+showcase/aggregates";

type Dependencies = {
  EventBus: bg.EventBusPort<AcceptedEventType>;
  Logger: bg.LoggerPort;
  Clock: bg.ClockPort;
};

export type AcceptedEventType =
  | NewsletterSignUpEventType
  | ResourceEventType
  | PhotoEventType
  | AudioEventType
  | VideoEventType
  | CampaignRequestedEventType
  | bg.System.Events.HourHasPassedEventType
  | bg.System.Events.SecurityViolationDetectedEventType
  | AccountCreatedEventType
  | AccountDeletedEventType
  | bg.History.Events.HistoryClearedEventType
  | bg.History.Events.HistoryPopulatedEventType
  | bg.Preferences.Events.UserLanguageSetEventType;

export function createEventStore(
  Env: EnvironmentResultType,
  deps: Dependencies,
): bg.EventStorePort<AcceptedEventType> {
  const revision = new bg.EventRevisionAssignerAdapter();
  const serializer = new bg.PayloadSerializerJsonAdapter();

  const finder: bg.EventFinderPort = {
    find: async (stream, names, config) => {
      const conditions = [eq(schema.events.stream, stream), inArray(schema.events.name, names)];

      if (config?.fromRevision) conditions.push(gte(schema.events.revision, config.fromRevision));

      return db
        .select()
        .from(schema.events)
        .where(and(...conditions))
        .orderBy(asc(schema.events.revision));
    },
  };

  const finderLast: bg.EventFinderLastPort = {
    findLast: async (stream, names) => {
      const result = await db
        .select()
        .from(schema.events)
        .where(and(eq(schema.events.stream, stream), inArray(schema.events.name, names)))
        .orderBy(desc(schema.events.revision))
        .limit(1);

      return result[0] ?? null;
    },
  };

  const inserter: bg.EventInserterPort = {
    insert: async (incoming) => {
      const first = incoming[0];

      if (!first) return [];

      const stream = first.stream;

      return db.transaction(async (tx) => {
        const current = await tx
          .select({ max: sql<number>`max(${schema.events.revision})` })
          .from(schema.events)
          .where(eq(schema.events.stream, stream));

        const rows = revision.assign(incoming, current[0]?.max);

        try {
          await tx.insert(schema.events).values([...rows]);

          return rows;
        } catch (error: any) {
          if (error.code === "SQLITE_CONSTRAINT_UNIQUE")
            throw new Error(tools.RevisionError.Mismatch, { cause: error });
          throw error;
        }
      });
    },
  };

  const EventStore = new bg.EventStoreAdapter<AcceptedEventType>({
    finder,
    finderLast,
    inserter,
    serializer,
  });

  const EventStoreDispatching = new bg.EventStoreDispatchingAdapter<AcceptedEventType>({
    inner: EventStore,
    ...deps,
  });

  const EventStoreWithLogger = new bg.EventStoreWithLoggerAdapter<AcceptedEventType>({
    inner: EventStoreDispatching,
    ...deps,
  });

  return {
    [bg.NodeEnvironmentEnum.local]: EventStoreWithLogger,
    [bg.NodeEnvironmentEnum.test]: new bg.EventStoreAdapter<AcceptedEventType>({
      finder,
      finderLast,
      inserter: new bg.EventInserterNoopAdapter(),
      serializer,
    }),
    [bg.NodeEnvironmentEnum.staging]: EventStoreWithLogger,
    [bg.NodeEnvironmentEnum.production]: EventStoreWithLogger,
  }[Env.type];
}
