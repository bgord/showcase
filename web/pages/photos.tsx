import * as Sections from "../sections";
import * as bg from "@bgord/ui";

export function Photos() {
  return (
    <main
      data-stack="y"
      data-gap="12"
      data-mx="auto"
      data-md-px="3"
      {...bg.Rhythm().times(60).style.maxWidth}
    >
      <Sections.PhotoUpload />
      <Sections.PhotoList />
    </main>
  );
}
