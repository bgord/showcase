import * as bg from "@bgord/frontend";
import * as Icons from "iconoir-react";
import { h, Fragment } from "preact";
import { useQuery } from "react-query";

import * as types from "../types";
import * as api from "../api";
import * as UI from "../ui";

export function History(
  props: { id: types.ResourceType["id"] } & h.JSX.IntrinsicElements["button"]
) {
  const { id, ...rest } = props;

  const t = bg.useTranslations();
  const dialog = bg.useToggle();

  const pagination = bg.usePagination();

  const history = useQuery(
    api.keys.history(id, pagination.current),
    () => api.History.list(id, pagination.current),
    { onSuccess: (data) => pagination.update(data.meta), enabled: dialog.on }
  );

  return (
    <>
      <button
        type="button"
        onClick={dialog.enable}
        class="c-button"
        data-variant="bare"
        {...rest}
        {...dialog.props.controller}
      >
        {t("resource.history")}
      </button>

      <bg.Dialog
        {...dialog}
        {...dialog.props.target}
        data-wrap="nowrap"
        data-gap="12"
        data-mt="48"
        data-max-width="768"
        data-width="100%"
        data-p="24"
        data-md-p="6"
        {...bg.Rhythm().times(50).style.height}
      >
        <div data-display="flex" data-main="between" data-cross="center">
          <div data-fs="16" data-fw="700">
            {t("resource.history")}
          </div>

          <button
            type="button"
            class="c-button"
            data-variant="with-icon"
            title={t("app.close")}
            onClick={bg.exec([
              dialog.disable,
              pagination.controls.firstPage.go,
              history.remove,
            ])}
          >
            <Icons.Xmark width="20" height="20" />
          </button>
        </div>

        {history.isLoading && (
          <div data-fs="14" data-color="gray-600">
            {t("app.loading")}
          </div>
        )}

        {history.isError && (
          <div data-fs="14" data-color="gray-600">
            {t("history.error")}
          </div>
        )}

        <ul
          data-display="flex"
          data-direction="column"
          data-wrap="nowrap"
          data-md-gap="6"
          data-height="100%"
          data-overflow="scroll"
          {...bg.Rhythm().times(40).style.maxHeight}
        >
          {history.data?.result.map((item) => {
            if (item.operation === "history.resource.scheduled") {
              return (
                <li
                  data-display="flex"
                  data-main="between"
                  data-wrap="nowrap"
                  data-gap="3"
                  key={item.id}
                >
                  <div data-fs="14" data-color="gray-600">
                    -{" "}
                    {t(item.operation, {
                      when: bg.DateFormatter.datetime(item.payload.when),
                    })}
                  </div>

                  <UI.Text
                    data-ml="auto"
                    data-transform="nowrap"
                    title={bg.DateFormatter.datetime(item.createdAt.raw)}
                  >
                    {item.createdAt.relative}
                  </UI.Text>
                </li>
              );
            }

            return (
              <li
                data-display="flex"
                data-main="between"
                data-wrap="nowrap"
                data-gap="6"
                key={item.id}
              >
                <div data-fs="14" data-color="gray-600">
                  - {t(item.operation, item.payload)}
                </div>

                <UI.Text
                  data-ml="auto"
                  data-transform="nowrap"
                  title={bg.DateFormatter.datetime(item.createdAt.raw)}
                >
                  {item.createdAt.relative}
                </UI.Text>
              </li>
            );
          })}
        </ul>

        <div
          data-display="flex"
          data-main="between"
          data-cross="center"
          data-mt="auto"
        >
          <div data-display="flex" data-wrap="nowrap" data-gap="24">
            <button
              type="button"
              class="c-button"
              disabled={pagination.controls.firstPage.active}
              data-variant="bare"
              onClick={pagination.controls.firstPage.go}
            >
              {t("app.pagination.first")}
            </button>

            <button
              type="button"
              class="c-button"
              disabled={pagination.controls.previousPage.disabled}
              data-variant="bare"
              onClick={pagination.controls.previousPage.go}
            >
              {t("app.pagination.previous")}
            </button>
          </div>

          <div>
            {t("history.page", {
              current: pagination.current,
              total: pagination.last ?? pagination.current,
            })}
          </div>

          <div data-display="flex" data-wrap="nowrap" data-gap="24">
            <button
              type="button"
              class="c-button"
              disabled={pagination.controls.nextPage.disabled}
              data-variant="bare"
              onClick={pagination.controls.nextPage.go}
            >
              {t("app.pagination.next")}
            </button>

            <button
              type="button"
              class="c-button"
              disabled={pagination.controls.lastPage.disabled}
              data-variant="bare"
              onClick={pagination.controls.lastPage.go}
            >
              {t("app.pagination.last")}
            </button>
          </div>
        </div>
      </bg.Dialog>
    </>
  );
}
