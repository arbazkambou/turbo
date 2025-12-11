import esimMain from "@/assets/images/esim-main.png";
import stars from "@/assets/svgs/5Star.svg";
import greenstar from "@/assets/svgs/greenStar.svg";
import Image, { StaticImageData } from "next/image";

interface PropsType {
  heading: React.ReactNode;
  description: string | React.ReactNode;
  imageSrc?: StaticImageData;
}
function CountryRegionsHero({ heading, description, imageSrc }: PropsType) {
  return (
    <section className="xl:container-fluid bg-primary-lightest">
      <div className="grid gap-y-[2.5rem] px-[1rem] py-[1.5rem] xl:grid-cols-2 xl:rounded-[2.5rem] container">
        <div className="flex flex-col justify-center gap-[1rem] xl:col-span-1">
          <p className="flex items-center justify-center gap-4 text-xs xl:justify-start">
            <span className="font-700">Excellent</span>
            <span>
              <span className="font-700">4.8</span> out of 5
            </span>
            <span className="flex items-center gap-1 font-700">
              <Image
                src={greenstar}
                alt="Trustpilot Rating"
                height={14}
                width={13}
                sizes="auto"
              />
              Trustpilot
            </span>
          </p>
          <div className="flex items-center justify-center gap-4 xl:justify-start">
            <div className="relative h-[21.5px] w-[120px]">
              <Image src={stars} alt="5 stars rating" fill sizes="auto" />
            </div>
            <p className="text-body-sm font-700">500,000+ Downloads</p>
          </div>
          <h1 className="text-center font-montserrat text-h1-base font-600 leading-none  md:text-h1-md xl:text-start xl:text-h1-xl">
            {heading}
          </h1>
          <p className="text-center text-xs leading-normal opacity-80 md:text-[1.25rem] xl:text-start">
            {description}
          </p>
        </div>
        <div className="hidden xl:col-span-1 xl:flex xl:items-center xl:justify-end">
          <div className="relative h-[450px] w-[433px] -bottom-6">
            {imageSrc ? (
              <Image
                src={imageSrc}
                alt="eSIMs for Easy Travel Connectivity"
                fill
                sizes="auto"
              />
            ) : (
              <Image
                src={esimMain}
                alt="eSIMs for Easy Travel Connectivity"
                quality={60}
                fill
                sizes="auto"
                priority
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default CountryRegionsHero;
