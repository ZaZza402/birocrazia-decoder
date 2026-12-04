import LandingPage from "@/components/LandingPage";
import ImageJsonLd from "@/components/ImageJsonLd";
import { OG_IMAGES } from "@/lib/page-images";

export default function Home() {
  return (
    <>
      <ImageJsonLd image={OG_IMAGES.home} pageUrl="https://burzero.alemstudio.it" />
      <LandingPage />
    </>
  );
}
