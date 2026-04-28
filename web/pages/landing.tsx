import * as bg from "@bgord/ui";
import * as Sections from "../sections";

export function Landing() {
  const t = bg.useTranslations();

  return (
    <main
      data-stack="y"
      data-gap="12"
      data-mx="auto"
      data-md-px="3"
      {...bg.Rhythm().times(60).style.maxWidth}
    >
      <header>{t("app.name")}</header>
      <Sections.NewsletterSignup />
    </main>
  );
}
