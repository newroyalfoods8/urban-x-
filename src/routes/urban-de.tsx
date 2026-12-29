import { ServicePageTemplate } from "@/components/site/ServicePageTemplate";
import { SiteLayout } from "@/components/site/Layout";
import { deMarvelFurnishingsData } from "@/lib/brandServiceData";

export default function UrbanDePage() {
  return (
    <SiteLayout
      seo={{
        title: "De Marvel Furnishings | De Marvel Infra Solutions",
        description:
          "Residential, commercial and institutional interior furnishings, space planning and installation support.",
      }}
    >
      <ServicePageTemplate data={deMarvelFurnishingsData} />
    </SiteLayout>
  );
}
