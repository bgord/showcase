import { h } from "preact";
import * as bg from "@bgord/frontend";

import * as UI from "./ui";

export function PhotoUploadPreview(props: bg.UseFileReturnType) {
  const t = bg.useTranslations();

  const photoResolution = bg.useImageFileResolution(props);

  if (props.isIdle || props.isError) return null;

  return (
    <div
      data-display="flex"
      data-cross="center"
      data-gap="12"
      data-mt="12"
      data-mr="auto"
      data-max-width="100%"
    >
      <img
        alt={t("app.preview")}
        src={props.preview}
        height={60}
        data-self="end"
        data-bw="1"
        data-bc="gray-300"
      />

      <div data-display="flex" data-direction="column" data-max-width="100%">
        <UI.Text
          data-transform="truncate"
          data-max-width="100%"
          title={props.data?.name}
        >
          {props.data?.name}
        </UI.Text>
        <UI.Text>
          {t("photo.resolution", {
            width: String(photoResolution.width),
            height: String(photoResolution.height),
          })}
        </UI.Text>
      </div>
    </div>
  );
}
