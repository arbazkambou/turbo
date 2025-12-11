import CountryPackagesSection from "@/components/packages/CountryPackagesSection";
import PagesMeta from "@/components/packages/PagesMeta";
import EmailReceive from "@/components/presentational/EmailReceive";
import AppInstall from "@/components/ui/sections/AppInstall";
import EsimAdvantages from "@/components/ui/sections/EsimAdvantages";
import EsimSteps from "@/components/ui/sections/EsimSteps";
import FAQs from "@/components/ui/sections/FAQs";
import WiderCoverage from "@/components/ui/sections/WiderCoverage";
import { getAccordionData } from "@/constants/AccordionData";
import { HOST } from "@workspace/core/constants/host.constants";
import { generateDynamicSeo } from "@workspace/core/helpers/generateDynamicSeo";
import {
  getMetaDataOfRegion,
  getPackagesOfRegion,
  getRegionsThatHavePackages,
} from "@workspace/core/services/packages/packages.services";

type PropsType = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const response = await getRegionsThatHavePackages();

  return response.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PropsType) {
  const { slug } = await params;
  const data = await getMetaDataOfRegion(slug);

  const {
    head_title,
    meta_description,
    meta_keywords,
    image_url,
    created_at,
    updated_at,
  } = data;

  return generateDynamicSeo({
    head_title,
    meta_description,
    meta_keywords,
    url: `${HOST}region/${slug}/`,
    image: image_url || "https://yaalo.com/images/logo-1x1-new.png",
    publishedTime: created_at || updated_at,
    modifiedTime: created_at || updated_at,
  });
}

async function Page({ params }: PropsType) {
  const { slug } = await params;

  const getPackagesOfRegionPromise = getPackagesOfRegion(slug);
  const getMetaDataOfRegionPromise = getMetaDataOfRegion(slug);

  const [packagesOfRegion, metaDataOfRegion] = await Promise.all([
    getPackagesOfRegionPromise,
    getMetaDataOfRegionPromise,
  ]);

  const { region, data: packages } = packagesOfRegion;

  const {
    name: regionName,
    banner: regionImage,
    image_url: regionFlag,
  } = region;

  const { page_description, page_technical_specs, page_features } =
    metaDataOfRegion;

  const showMetaDataOfPages =
    page_description && page_technical_specs && page_features;
  const accordionData = getAccordionData(regionName);

  return (
    <>
      <section className="container mt-16">
        <CountryPackagesSection
          packages={packages}
          countryFlag={regionFlag}
          countryImage={regionImage}
          countryName={regionName}
        />
      </section>

      {/* {showMetaDataOfPages && (
        <section className="container mt-16">
          <PagesMeta
            regionName={regionName}
            description={page_description}
            features={page_features}
            technicalSpecs={page_technical_specs}
          />
        </section>
      )} */}

      <section className="container grid xl:grid-cols-[35fr_65fr] gap-6 sm:grid-cols-1 py-12">
        <div className="order-2 sm:order-1">
          <WiderCoverage />
        </div>
        <div className="order-1 sm:order-2">
          {/* <PaymentMethods /> */}
          {showMetaDataOfPages && (
            <section className="container">
              <PagesMeta
                countryName={regionName}
                description={page_description}
                features={page_features}
                technicalSpecs={page_technical_specs}
              />
            </section>
          )}
        </div>
      </section>

      <EsimSteps />

      <EsimAdvantages countryName={regionName} />

      <EmailReceive />

      <FAQs countryName={regionName} accordionsData={accordionData} />
      <AppInstall />
    </>
  );
}

export default Page;
