import { Toaster } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import AboutSection from "./components/AboutSection";
import AmenitiesSection from "./components/AmenitiesSection";
import BookingSection from "./components/BookingSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import GallerySection from "./components/GallerySection";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import LocationSection from "./components/LocationSection";
import ReviewsSection from "./components/ReviewsSection";
import RoomsSection from "./components/RoomsSection";

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div
        className="min-h-screen"
        style={{ background: "oklch(0.96 0.015 85)" }}
      >
        <Header />
        <main>
          <HeroSection />
          <AboutSection />
          <RoomsSection />
          <AmenitiesSection />
          <LocationSection />
          <ReviewsSection />
          <GallerySection />
          <BookingSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
      <Toaster position="top-right" />
    </QueryClientProvider>
  );
}
