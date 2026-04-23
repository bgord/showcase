import { Form as form } from "@bgord/ui";

export const Form = {
  title: { pattern: { min: 1, max: 128 }, field: { name: "title", defaultValue: "" } },
  date: {
    pattern: { max: form.date.max.today() },
    field: { name: "date", defaultValue: form.date.min.today() },
  },
};
