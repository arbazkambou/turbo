import esimSS from "@/assets/images/esimSS.png";
import Image from "next/image";
import PrimaryButton from "../buttons/PrimaryButton";

function EsimCompatible() {
  const sampleDevices = [
    "iPhone XS and newer",
    "Samsung Galaxy S20–S23 series",
    "Google Pixel 4 and later",
    "Huawei P40 and later",
  ];
  return (
    <section className="mt-20 bg-accent/10">
      <div className="container flex flex-col items-center gap-[2.31rem] px-8 py-12 md:gap-[2.88rem] md:px-17 md:py-[5.38rem] xl:grid xl:grid-cols-[1fr_minmax(600px,680px)] xl:items-start xl:gap-x-12 xl:gap-y-8 xl:px-8 xl:py-16 xxl:gap-y-8 2xl:grid-cols-[1fr_minmax(600px,778px)]">
        {/* text section  */}
        <div className="flex flex-col gap-[1.31rem] xl:mt-4 xl:gap-[3.06rem]">
          <h2 className="text-center font-montserrat text-h2-base font-500 md:text-h2-md xl:text-start">
            CHECK IF YOUR PHONE SUPPORTS ESIM TECHNOLOGY
          </h2>
          <p className="text-center text-body-sm md:text-body-md xl:text-start">
            Most modern smartphones are already eSIM-ready. Since iPhone XS and
            afterwards, all models are eSIM supported. Some Android companies
            release flagship eSIM-supported models.
          </p>
          <div className="hidden xl:block">
            <PrimaryButton
              className="bg-primary text-background cursor-pointer hover:scale-105 transition-all duration-300"
              variant="link"
              href={"/esim-compatible"}
            >
              All eSlM-compatible phones
            </PrimaryButton>
          </div>
        </div>

        {/* sample devices on mobile  */}
        <div className="grid place-content-start gap-[0.56rem] sm:grid-cols-2 xl:hidden">
          <h3 className="sr-only">Some phones that support eSIM technology</h3>
          {sampleDevices.map((item, index) => (
            <div
              className={`w-max place-self-center rounded-pill bg-background px-6 py-4 text-body-sm font-500 text-foreground/80 ${index % 2 === 0 ? "sm:place-self-end" : `sm:place-self-start`}`}
              key={index}
            >
              {item}
            </div>
          ))}
        </div>

        {/* link button on mobile  */}
        <div className="xl:hidden">
          <PrimaryButton
            variant="link"
            href={"/esim-compatible"}
            className="group flex bg-primary text-background cursor-pointer hover:scale-105 transition-all duration-300 items-center gap-3 text-sm"
          >
            All eSlM-compatible phones
          </PrimaryButton>
        </div>

        <div className="hidden w-full sm:block">
          {/* hero image  */}
          <div className="relative h-[412px] w-full">
            <Image
              src={esimSS}
              alt="Distribution Partner with Yaalo eSIM"
              width={780}
              height={434}
              className="rounded-4xl w-[780px] h-[434px] object-cover"
              quality={70}
            />
          </div>

          <div className="hidden xl:flex xl:items-center xl:justify-between xl:gap-1">
            <h3 className="sr-only">
              Some phones that support eSIM technology
            </h3>

            {/* devices on desktop  */}
            {sampleDevices.map((item, index) => (
              <div key={index} className="mt-10">
                <p className="w-max rounded-pill bg-primary text-background px-4 py-2 text-xs font-500 md:place-self-end 2xl:text-body-sm">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default EsimCompatible;
