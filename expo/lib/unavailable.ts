import { actionUnavailable, banner } from "./banner";
import { tick } from "./haptics";

/** What every control without a destination does when tapped: a light tick and the "Action unavailable" notification. */
export function notifyUnavailable() {
  tick();
  banner.show(actionUnavailable);
}
