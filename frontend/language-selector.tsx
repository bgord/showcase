import * as bg from "@bgord/frontend";
import { h } from "preact";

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
        <option
          key={option}
          value={option}
          selected={option === languageSelector.query}
        >
          {option}
        </option>
      ))}
    </UI.Select>
  );
}
