import * as bg from "@bgord/frontend";
import * as Icons from "iconoir-react";
import { Link } from "preact-router/match";
import { h, Fragment } from "preact";

import * as UI from "./ui";
import { SupportedLanguages } from "../infra/supported-languages";

export function LanguageSelector() {
  const languageSelector = bg.useLanguageSelector(SupportedLanguages);

  return (
    <UI.Select
      value={languageSelector.query}
      onChange={languageSelector.onChange}
    >
      {languageSelector.options.map((option) => (
        <option value={option} selected={option === languageSelector.query}>
          {option}
        </option>
      ))}
    </UI.Select>
  );
}

export function Navigation() {
  const { width } = bg.useWindowDimensions();

  if (!width) return <NavigationShell />; // Don't SSR navigation
  if (width <= 768) return <NavigationMobile />;
  return <NavigationDesktop />;
}

function NavigationDesktop() {
  const t = bg.useTranslations();

  return (
    <nav
      data-display="flex"
      data-cross="center"
      data-main="between"
      data-p="12"
      data-bg="gray-800"
    >
      <NavigationLogo />

      <OfflineIndicator />

      <div data-display="flex" data-gap="24">
        <NavigationLink href="/photos">{t("app.photos")}</NavigationLink>

        <NavigationLink href="/audios">{t("app.audios")}</NavigationLink>

        <LanguageSelector />

        <strong data-mx="12" data-color="white">
          admin
        </strong>

        <NavigationLink href="/logout">{t("app.logout")}</NavigationLink>
      </div>
    </nav>
  );
}

function NavigationMobile() {
  const navigation = bg.useToggle();
  const t = bg.useTranslations();

  bg.useScrollLock(navigation.on);

  return (
    <Fragment>
      <nav
        data-display="flex"
        data-main="between"
        data-cross="center"
        data-py="6"
        data-px="12"
        data-bg="gray-800"
      >
        <NavigationLogo />

        <OfflineIndicator data-fs="14" />

        <button
          type="button"
          class="c-button"
          data-variant="bare"
          onClick={navigation.enable}
          title={t("app.menu.show")}
        >
          <Icons.Menu data-color="white" height="24" width="24" />
        </button>
      </nav>

      <bg.Anima visible={navigation.on} effect="opacity">
        <nav
          data-display="flex"
          data-direction="column"
          data-wrap="nowrap"
          data-overflow="auto"
          data-position="fixed"
          data-inset="0"
          data-z="1"
          data-bg="gray-800"
        >
          <div
            data-display="flex"
            data-main="between"
            data-cross="center"
            data-py="6"
            data-px="12"
          >
            <NavigationLogo onClick={navigation.disable} />

            <button
              type="button"
              class="c-button"
              data-variant="bare"
              onClick={navigation.disable}
              title={t("app.menu.close")}
            >
              <Icons.Cancel data-color="white" height="30" width="30" />
            </button>
          </div>

          <div
            data-display="flex"
            data-direction="column"
            data-cross="center"
            data-gap="24"
            data-my="24"
          >
            <NavigationLink href="/photos">{t("app.photos")}</NavigationLink>

            <NavigationLink href="/audios">{t("app.audios")}</NavigationLink>

            <strong data-color="white">admin</strong>

            <LanguageSelector />

            <NavigationLink onClick={navigation.disable} href="/logout">
              {t("app.logout")}
            </NavigationLink>
          </div>
        </nav>
      </bg.Anima>
    </Fragment>
  );
}

function NavigationShell() {
  return (
    <nav data-p="12" data-bg="gray-800" {...bg.Rhythm().times(4).style.height}>
      <NavigationLogo />
    </nav>
  );
}

function NavigationLink(props: h.JSX.HTMLAttributes) {
  return (
    <Link
      activeClassName="c-link--active"
      class="c-link"
      data-transform="capitalize"
      data-color="white"
      data-variant="bare"
      {...props}
    />
  );
}

function NavigationLogo(props: h.JSX.HTMLAttributes) {
  const t = bg.useTranslations();

  return (
    <NavigationLink
      href="/"
      data-fs="20"
      data-ls="2"
      data-color="gray-100"
      data-fw="500"
      data-transform="uppercase"
      {...props}
    >
      {t("app.name")}
    </NavigationLink>
  );
}

function OfflineIndicator(props: h.JSX.IntrinsicElements["div"]) {
  const t = bg.useTranslations();

  return (
    <bg.OfflineIndicator>
      <div
        class="c-link"
        data-transform="upper-first,center"
        data-color="white"
        data-variant="bare"
        data-mx="auto"
        {...props}
      >
        {t("app.no_internet_connection")}
      </div>
    </bg.OfflineIndicator>
  );
}
