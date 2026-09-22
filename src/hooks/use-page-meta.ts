import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { siteMeta } from "@/data/site";

export function usePageMeta() {
  const location = useLocation();

  useEffect(() => {
    const pageName =
      location.pathname === "/"
        ? siteMeta.homeTitle
        : location.pathname.slice(1);
    document.title = `${pageName.charAt(0).toUpperCase()}${pageName.slice(1)} - ${siteMeta.name}`;
  }, [location.pathname]);
}
