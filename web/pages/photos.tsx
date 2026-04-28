import * as bg from "@bgord/ui";
import * as Sections from "../sections";

export function Photos() {
  return (
    <main
      data-gap="12"
      data-md-px="3"
      data-mx="auto"
      data-stack="y"
      {...bg.Rhythm().times(60).style.maxWidth}
    >
      <Sections.PhotoUpload />
      <Sections.PhotoList />
    </main>
  );
}
