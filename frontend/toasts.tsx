import { h } from "preact";
import * as bg from "@bgord/frontend";

export function Toasts() {
  const [_toasts] = bg.useToastsContext();
  const toasts = bg.useAnimaList(_toasts, { direction: "tail" });

  if (!toasts.items.filter((item) => item.props.visible).length) return null;

  return (
    <bg.AnimaList
      data-display="flex"
      data-direction="column"
      data-main="end"
      data-position="fixed"
      data-bottom="0"
      data-right="0"
      data-mb="12"
      data-pt="12"
      data-width="100%"
      style={{
        ...bg.Rhythm().times(24).maxHeight,
        ...bg.Rhythm().times(24).maxWidth,
      }}
    >
      {toasts.items.map((toast) => (
        <bg.Anima key={toast.item.id} effect="opacity" {...toast.props}>
          <Toast {...toast} />
        </bg.Anima>
      ))}
    </bg.AnimaList>
  );
}

function Toast(props: bg.UseAnimaListItemType<bg.BaseToastType>) {
  const t = bg.useTranslations();

  return (
    <li
      aria-live="polite"
      data-py="6"
      data-px="12"
      data-mt="12"
      data-fs="14"
      data-color="gray-700"
      data-bg="gray-200"
      data-br="2"
      box-shadow
    >
      <span data-transform="upper-first">{t(props.item.message)}</span>
    </li>
  );
}
