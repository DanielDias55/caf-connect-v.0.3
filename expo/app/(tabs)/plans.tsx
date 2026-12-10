import { PageShell } from "@/components/app/PageShell";
import { plansEnding } from "@/lib/pageEndings";

export default function PlansScreen() {
  return <PageShell tab="plans" ending={{ icon: "cup", text: plansEnding }} />;
}
