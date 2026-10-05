import type { BootstrapType } from "+infra/bootstrap";
import * as Projections from "+infra/projections";

export function registerProjectors({ Adapters, Tools }: Pick<BootstrapType, "Adapters" | "Tools">) {
  const deps = { ...Adapters.System, ...Tools };

  new Projections.HistoryProjector({ ...deps, ...Adapters.History });
  new Projections.PreferencesProjector(deps);
  new Projections.NewsletterSignUpProjector(deps);
  new Projections.ResourceProjector(deps);
  new Projections.PhotoProjector(deps);
  new Projections.AudioProjector(deps);
  new Projections.VideoProjector(deps);
  new Projections.CampaignsProjector(deps);
}
