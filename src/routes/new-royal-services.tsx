import { ServicePageTemplate } from "@/components/site/ServicePageTemplate";
import { SiteLayout } from "@/components/site/Layout";
import { newRoyalServicesData } from "@/lib/brandServiceData";

export default function NewRoyalServicesPage() {
  return (
    <SiteLayout
      seo={{
        title: "New Royal Services | De Marvel Infra Solutions",
        description:
          "Landscaping, interior design, architecture and IT support for homes, businesses and institutions.",
      }}
    >
      <ServicePageTemplate data={newRoyalServicesData} />
    </SiteLayout>
  );
}
