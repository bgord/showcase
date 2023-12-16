import * as bg from "@bgord/frontend";
import * as Icons from "iconoir-react";
import { RoutableProps } from "preact-router";
import { h } from "preact";
import { useQuery } from "react-query";

import * as types from "./types";
import * as api from "./api";
import * as UI from "./ui";

import { NewsletterUnsubscribe } from "./newsletter-unsubscribe";
import { NewsletterResendConfirmationEmail } from "./newsletter-resend-confirmation-email";

export type InitialNewsletterDataType = {
  newsletterSignups: types.NewsletterSignupType[];
};

export function Newsletter(_props: RoutableProps) {
  const t = bg.useTranslations();
  const pluralize = bg.usePluralize();

  const search = bg.useClientSearch();

  const statusFilter = bg.useUrlFilter({
    enum: types.NewsletterSignupStatusEnum,
    name: "status",
  });

  const createdAtFilter = bg.useUrlFilter({
    enum: types.TimestampFiltersEnum,
    defaultQuery: types.TimestampFiltersEnum.all,
    name: "created-at",
  });

  const filters = {
    status: statusFilter.query,
    createdAt: createdAtFilter.query,
  };

  const signupsQuery = useQuery(api.keys.newsletterSignups(filters), () =>
    api.NewsletterSignup.list(filters)
  );

  const signups =
    signupsQuery.data?.filter((signup) => search.filterFn(signup.email)) ?? [];

  if (signupsQuery.isLoading) {
    return (
      <UI.Text data-transform="center">
        {t("newsletter.signups.loading")}
      </UI.Text>
    );
  }

  if (signupsQuery.isError) {
    return (
      <UI.Text data-transform="center">{t("newsletter.signups.error")}</UI.Text>
    );
  }

  return (
    <main
      data-display="flex"
      data-direction="column"
      data-mx="auto"
      data-width="100%"
      data-gap="24"
      data-md-px="6"
      {...bg.Rhythm().times(60).style.maxWidth}
    >
      <div
        data-mt="24"
        data-pb="6"
        data-fw="700"
        data-fs="14"
        data-bwb="2"
        data-bcb="gray-200"
        data-color="gray-500"
      >
        {t("newsletter.signups")}
      </div>

      <div
        data-display="flex"
        data-gap="24"
        data-cross="end"
        data-wrap="nowrap"
      >
        <UI.Search
          {...search}
          placeholder={t("newsletter.signups.search.placeholder")}
        />

        <div data-display="flex" data-direction="column">
          <label class="c-label" {...statusFilter.label.props}>
            {t("newsletter.signup.status")}
          </label>

          <UI.Select
            value={statusFilter.query}
            onInput={statusFilter.onChange}
            {...statusFilter.input.props}
          >
            <option selected>{t("newsletter.signup.status.all")}</option>
            <hr />
            {statusFilter.options.map((status) => (
              <option key={status} value={status}>
                {t(`newsletter.signup.status.${String(status)}`)}
              </option>
            ))}
          </UI.Select>
        </div>

        <div data-display="flex" data-direction="column">
          <label class="c-label" {...createdAtFilter.label.props}>
            {t("newsletter.signup.created_at")}
          </label>

          <UI.Select
            value={createdAtFilter.query}
            onInput={createdAtFilter.onChange}
            {...createdAtFilter.input.props}
          >
            {createdAtFilter.options.map((status) => (
              <option key={status} value={status}>
                {t(`newsletter.signup.created_at.filter.${String(status)}`)}
              </option>
            ))}
          </UI.Select>
        </div>

        <button
          type="button"
          class="c-button"
          onClick={bg.exec([
            statusFilter.clear,
            createdAtFilter.clear,
            search.clear,
          ])}
          disabled={
            statusFilter.unchanged &&
            createdAtFilter.unchanged &&
            search.unchanged
          }
          data-variant="bare"
        >
          {t("app.clear")}
        </button>

        <UI.Text data-mb="6" {...bg.Rhythm().times(9).style.minWidth}>
          {t("newsletter.signups.count", {
            count: signups.length,
            noun: pluralize({
              singular: t("newsletter.signup.singular"),
              plural: t("newsletter.signup.plural"),
              genitive: t("newsletter.signup.genitive"),
              value: signups.length,
            }),
          })}
        </UI.Text>
      </div>

      {signupsQuery.isSuccess && signups.length === 0 && (
        <UI.Text data-mx="auto">{t("newsletter.signups.empty")}</UI.Text>
      )}

      <ul
        data-display="flex"
        data-direction="column"
        data-gap="24"
        data-mt="24"
        data-max-width="100%"
      >
        {signups.map((signup) => (
          <li
            data-display="flex"
            data-cross="center"
            data-wrap="nowrap"
            data-gap="12"
            data-max-width="100%"
            key={signup.id}
          >
            {signup.status === "unconfirmed" && (
              <div class="c-badge" {...bg.Rhythm().times(9).style.minWidth}>
                {signup.status}
              </div>
            )}

            {signup.status === "active" && (
              <div
                class="c-badge"
                data-color="green-700"
                data-bg="green-100"
                {...bg.Rhythm().times(9).style.minWidth}
              >
                {signup.status}
              </div>
            )}

            <div
              data-fs="14"
              data-transform="truncate"
              title={signup.email}
              data-max-width="100%"
            >
              {signup.email}
            </div>

            <UI.Text
              data-ml="auto"
              data-display="flex"
              data-cross="center"
              data-gap="6"
              data-transform="nowrap"
              data-wrap="nowrap"
              title={bg.DateFormatter.datetime(signup.updatedAt.raw)}
            >
              <Icons.Clock height="14" width="14" />
              {t("newsletter.signups.updated_at", {
                when: signup.updatedAt.relative,
              })}
            </UI.Text>

            {signup.status === types.NewsletterSignupStatusEnum.active && (
              <NewsletterUnsubscribe {...signup} />
            )}

            {signup.status === types.NewsletterSignupStatusEnum.unconfirmed && (
              <NewsletterResendConfirmationEmail {...signup} />
            )}
          </li>
        ))}
      </ul>
    </main>
  );
}
