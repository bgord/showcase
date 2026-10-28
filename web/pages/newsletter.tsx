// fallow-ignore-file unused-export
import * as bg from "@bgord/ui";
import { useRouter } from "@tanstack/react-router";
import { useEffect } from "react";
import { Empty } from "../components/empty";
import { Timestamp } from "../components/timestamp";
import { newsletterRoute } from "../router";
import { CampaignList } from "../sections/campaign-list";
import { NewsletterResend } from "../sections/newsletter-resend";
import { NewsletterUnsubscribe } from "../sections/newsletter-unsubscribe";

export function Newsletter() {
  const t = bg.useTranslations();
  const { signUps } = newsletterRoute.useLoaderData();
  const router = useRouter();

  // biome-ignore lint: lint/correctness/useExhaustiveDependencies
  useEffect(() => {
    const source = new EventSource("/api/sse/newsletter");

    source.addEventListener("NEWSLETTER_SIGN_UP_REQUESTED_EVENT", () =>
      router.invalidate({ filter: (route) => route.id === newsletterRoute.id, sync: true }),
    );
    source.addEventListener("NEWSLETTER_SIGN_UP_CONFIRMED_EVENT", () =>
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
      <CampaignList />

      {signUps.length === 0 && <Empty data-mt="5">{t("newsletter.empty")}</Empty>}

      <ul data-gap="5" data-stack="y">
        {signUps.map((signUp) => (
          <li data-gap="3" data-stack="y" key={signUp.id}>
            <div data-cross="baseline" data-gap="3" data-stack="x">
              <div className="c-badge" data-variant="outline">
                {t(`newsletter.status.${signUp.status}`)}
              </div>

              <div data-mr="auto">{signUp.email}</div>

              {signUp.actions.resend.available && <NewsletterResend {...signUp} />}
              {signUp.actions.unsubscribe.available && <NewsletterUnsubscribe {...signUp} />}
            </div>

            <Timestamp>
              {/* biome-ignore lint: lint/style/noRestrictedGlobals */}
              {t("newsletter.updated_at", { date: new Date(signUp.updatedAt).toDateString() })}
            </Timestamp>
          </li>
        ))}
      </ul>
    </main>
  );
}
