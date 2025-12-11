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
  getCountriesWithStartingPrice,
  getMetaDataOfCountry,
  getPackagesOfCountry,
} from "@workspace/core/services/packages/packages.services";

type PropsType = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const response = await getCountriesWithStartingPrice();

  return response.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PropsType) {
  const { slug } = await params;
  const data = await getMetaDataOfCountry(slug);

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
    url: `${HOST}esim/${slug}/`,
    image: image_url || "https://yaalo.com/images/logo-1x1-new.png",
    publishedTime: created_at || updated_at,
    modifiedTime: created_at || updated_at,
  });
}

async function Page({ params }: PropsType) {
  const { slug } = await params;

  const getPackagesOfCountryPromise = getPackagesOfCountry(slug);
  const getMetaDataOfCountryPromise = getMetaDataOfCountry(slug);

  const [packagesOfCountry, metaDataOfCountry] = await Promise.all([
    getPackagesOfCountryPromise,
    getMetaDataOfCountryPromise,
  ]);

  const { country, data: packages } = packagesOfCountry;

  const {
    name: countryName,
    banner: countryImage,
    image_url: countryFlag,
  } = country;

  const { page_description, page_technical_specs, page_features } =
    metaDataOfCountry;

  const showMetaDataOfPages =
    page_description && page_technical_specs && page_features;

  const accordionData = getAccordionData(countryName);

  return (
    <>
      <section className="container mt-16">
        <CountryPackagesSection
          packages={packages}
          countryFlag={countryFlag}
          countryImage={countryImage}
          countryName={countryName}
        />
      </section>

      <section className="container grid xl:grid-cols-[35fr_65fr] gap-6 sm:grid-cols-1 py-12">
        <div className="order-2 sm:order-1">
          <WiderCoverage />
        </div>
        <div className="order-1 sm:order-2">
          {/* <PaymentMethods /> */}
          {showMetaDataOfPages && (
            <section className="container">
              <PagesMeta
                countryName={countryName}
                description={page_description}
                features={page_features}
                technicalSpecs={page_technical_specs}
              />
            </section>
          )}
        </div>
      </section>

      {/* {showMetaDataOfPages && (
        <section className="container mt-16">
          <PagesMeta
            countryName={countryName}
            description={page_description}
            features={page_features}
            technicalSpecs={page_technical_specs}
          />
        </section>
      )} */}

      <EsimSteps />

      <EsimAdvantages countryName={countryName} />

      <EmailReceive />

      <FAQs countryName={countryName} accordionsData={accordionData} />
       <AppInstall />
    </>
  );
}

export default Page;
