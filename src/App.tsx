import { Route, Routes } from "react-router-dom";
import { RootLayout } from "@/components/layout/root-layout";
import { AboutPage } from "@/pages/about-page";
import { BriefPage } from "@/pages/brief-page";
import { FaqPage } from "@/pages/faq-page";
import { HomePage } from "@/pages/home-page";
import { NotFoundPage } from "@/pages/not-found-page";
import { ProductsPage } from "@/pages/products-page";
import { ServicesPage } from "@/pages/services-page";
import { WorkPage } from "@/pages/work-page";

export default function App() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route index element={<HomePage />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="services" element={<ServicesPage />} />
        <Route path="work" element={<WorkPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="faq" element={<FaqPage />} />
        <Route path="brief" element={<BriefPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
