import CountryPackagesSection from "@/components/packages/CountryPackagesSection";
import PagesMeta from "@/components/packages/PagesMeta";
import { generateDynamicSeo } from "@workspace/core/helpers/generateDynamicSeo";
import {
  getRegionsThatHavePackages,
  getMetaDataOfRegion,
  getPackagesOfRegion,
} from "@workspace/core/services/packages/packages.services";
import { Metadata } from "next";

type PropsType = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const response = await getRegionsThatHavePackages();

  return response.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: PropsType): Promise<Metadata> {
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
    url: `https://yaalo.com/region/${slug}/`,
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

      {showMetaDataOfPages && (
        <section className="container mt-16">
          <PagesMeta
            countryName={regionName}
            description={page_description}
            features={page_features}
            technicalSpecs={page_technical_specs}
          />
        </section>
      )}
    </>
  );
}

export default Page;
