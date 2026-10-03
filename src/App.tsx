import { Navigate, Route, Routes } from "react-router-dom";
import { RootLayout } from "@/components/layout/root-layout";
import { AboutPage } from "@/pages/about-page";
import { BriefPage } from "@/pages/brief-page";
import { FaqPage } from "@/pages/faq-page";
import { HomePage } from "@/pages/home-page";
import { NotFoundPage } from "@/pages/not-found-page";
import { ServicesPage } from "@/pages/services-page";
import { ServiceDetailPage } from "@/pages/service-detail-page";
import { ProfilePage } from "@/pages/profile-page";

export default function App() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route index element={<HomePage />} />
        <Route path="services" element={<ServicesPage />} />
        <Route path="services/:serviceSlug" element={<ServiceDetailPage />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="work" element={<Navigate replace to="/profile" />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="faq" element={<FaqPage />} />
        <Route path="brief" element={<BriefPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
