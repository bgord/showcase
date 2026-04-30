import * as bg from "@bgord/ui";
import { useRouter } from "@tanstack/react-router";
import { useEffect } from "react";
import * as Components from "../components";
import { newsletterRoute } from "../router";
import * as Sections from "../sections";

export function Newsletter() {
  const t = bg.useTranslations();
  const { signups } = newsletterRoute.useLoaderData();
  const router = useRouter();

  // biome-ignore lint: lint/correctness/useExhaustiveDependencies
  useEffect(() => {
    const source = new EventSource("/api/sse/newsletter");

    source.addEventListener("NEWSLETTER_SIGNUP_REQUESTED_EVENT", () =>
      router.invalidate({ filter: (route) => route.id === newsletterRoute.id, sync: true }),
    );
    source.addEventListener("NEWSLETTER_SIGNUP_CONFIRMED_EVENT", () =>
      router.invalidate({ filter: (route) => route.id === newsletterRoute.id, sync: true }),
    );

    return () => source.close();
  }, []);

  return (
    <main
      data-gap="12"
      data-md-px="3"
      data-mx="auto"
      data-stack="y"
      {...bg.Rhythm().times(60).style.maxWidth}
    >
      <Sections.CampaignList />

      {signups.length === 0 && <Components.Empty data-mt="5">{t("newsletter.empty")}</Components.Empty>}

      <ul data-gap="5" data-stack="y">
        {signups.map((signup) => (
          <li data-gap="3" data-stack="y" key={signup.id}>
            <div data-cross="baseline" data-gap="3" data-stack="x">
              <div className="c-badge" data-variant="outline">
                {t(`newsletter.status.${signup.status}`)}
              </div>

              <div data-mr="auto">{signup.email}</div>

              {signup.status === "unconfirmed" && <Sections.NewsletterResend {...signup} />}
              {signup.status === "active" && <Sections.NewsletterUnsubscribe {...signup} />}
            </div>

            <div data-color="neutral-400" data-fs="xs">
              {/* TODO */}
              {/* biome-ignore lint: lint/style/noRestrictedGlobals */}
              {t("newsletter.updated_at", { date: new Date(signup.updatedAt).toDateString() })}
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
