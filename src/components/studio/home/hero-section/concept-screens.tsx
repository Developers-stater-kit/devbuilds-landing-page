import { AppsScreen } from "./screens/apps-screen";
import { AuditScreen } from "./screens/audit-screen";
import { AutomationScreen } from "./screens/automation-screen";
import { SeoScreen } from "./screens/seo-screen";
import { SocialScreen } from "./screens/social-screen";
import { WebsitesScreen } from "./screens/websites-screen";

/**
 * Six overlapping screens on a 1240 x 660 board (mobile: four on 350 x 740).
 * Between the two sizes the whole board scales down.
 */
export function ConceptScreens() {
  return (
    <div
      role="group"
      aria-label="What we make. Each concept screen opens its service page."
      className="relative left-1/2 mt-10 h-[740px] w-[350px] origin-top -translate-x-1/2 text-left mid:mt-14 mid:-mb-[264px] mid:h-[660px] mid:w-[1240px] mid:scale-60 wide:-mb-[152px] wide:scale-77 min-[82rem]:mb-0 min-[82rem]:scale-100"
    >
      <WebsitesScreen />
      <AutomationScreen />
      <AuditScreen />
      <SocialScreen />
      <SeoScreen />
      <AppsScreen />
    </div>
  );
}
