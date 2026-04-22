import { photosRoute } from "../router";
import * as Sections from "../sections";
import * as bg from "@bgord/ui";

export function Photos() {
  const { photos } = photosRoute.useLoaderData();

  return (
    <main data-stack="y" data-gap="3" data-mx="auto" data-md-px="3" {...bg.Rhythm().times(60).style.maxWidth}>
      <Sections.PhotoUpload />
    </main>
  );
}
