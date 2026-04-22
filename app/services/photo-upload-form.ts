import { Form as form } from "@bgord/ui";

export const Form = {
  title: { pattern: { min: 1, max: 128 }, field: { name: "title", defaultValue: "" } },
  location: { pattern: { min: 1, max: 64 }, field: { name: "location", defaultValue: "" } },
  date: {
    pattern: { max: form.date.max.today() },
    field: { name: "scheduledFor", defaultValue: form.date.min.today() },
  },
};
