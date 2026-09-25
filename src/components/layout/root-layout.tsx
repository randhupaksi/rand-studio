import { Outlet } from "react-router-dom";
import { MotionScope } from "@/components/common/motion-scope";
import { ScrollToTop } from "@/components/common/scroll-to-top";
import { usePageMeta } from "@/hooks/use-page-meta";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { MobileBottomNavigation } from "./mobile-bottom-navigation";

export function RootLayout() {
  usePageMeta();
  useSmoothScroll();

  return (
    <div className="site-frame">
      <ScrollToTop />
      <SiteHeader />
      <MotionScope>
        <main id="main-content">
          <Outlet />
        </main>
      </MotionScope>
      <SiteFooter />
      <MobileBottomNavigation />
    </div>
  );
}
