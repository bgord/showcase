import { Form as form } from "@bgord/ui";

export const Form = {
  scheduledFor: {
    pattern: { min: form.date.max.tomorrow() },
    field: { name: "scheduledFor", defaultValue: form.date.min.tomorrow() },
  },
};
