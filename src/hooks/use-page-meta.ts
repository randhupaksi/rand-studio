import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { siteMeta } from "@/data/site";
import { services } from "@/data/services";

export function usePageMeta() {
  const location = useLocation();

  useEffect(() => {
    const serviceSlug = location.pathname.match(/^\/services\/([^/]+)$/)?.[1];
    const service = services.find((item) => item.slug === serviceSlug);
    const pageName = location.pathname === "/"
      ? siteMeta.homeTitle
      : service?.title ?? location.pathname.slice(1);
    document.title = `${pageName.charAt(0).toUpperCase()}${pageName.slice(1)} - ${siteMeta.name}`;
  }, [location.pathname]);
}
