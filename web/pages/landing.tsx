import { useTranslations } from "@bgord/ui";

export function Landing() {
  const t = useTranslations();

  return <div>{t("app.name")}</div>;
}
