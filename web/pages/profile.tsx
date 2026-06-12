// fallow-ignore-file unused-export
import { useTranslations } from "@bgord/ui";
import { Separator } from "../components/separator";
import { authenticatedRoute } from "../router";
import { ProfileLanguageSelector } from "../sections/profile-language-selector";
import { ProfilePasswordChange } from "../sections/profile-password-change";

export function Profile() {
  const t = useTranslations();
  const { session } = authenticatedRoute.useRouteContext();

  return (
    <main
      data-bg="neutral-900"
      data-br="sm"
      data-gap="6"
      data-maxw="md"
      data-md-mt="2"
      data-md-pb="16"
      data-md-px="3"
      data-mt="8"
      data-mx="auto"
      data-p="8"
      data-stack="y"
      data-width="100%"
    >
      <header data-main="between" data-stack="x">
        <h2 data-fw="bold">{t("profile.header")}</h2>
        <div data-fs="sm">{session.user.email}</div>
      </header>
      <Separator />
      <ProfileLanguageSelector />
      <Separator />
      <ProfilePasswordChange />
    </main>
  );
}
