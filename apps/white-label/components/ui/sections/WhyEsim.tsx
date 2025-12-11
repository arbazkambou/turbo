"use client";
import { whyeSimCardsData } from "@/constants/UIData";
import PrimaryButton from "../buttons/PrimaryButton";
import AdvantagesCard from "../cards/AdvantagesCard";

function WhyEsim() {
  return (
    <section className="container mt-16 bg-background">
      <div className="flex flex-col gap-[1.31rem] xl:flex-row xl:items-start xl:justify-between">
        <div>
          <h2 className="text-center font-montserrat text-h2-base font-600 text-foreground md:text-h2-md xl:text-start xl:text-h2-xl">
            Why International Travelers Trust Yaalo's eSIM?
          </h2>
          <p className="mt-[1.31rem] text-center text-body-sm text-muted-foreground md:text-body-md xl:text-start">
            Tour internationally with Yaalo: eSIM’s World Knows No Borders. Just{" "}
            <br />
            One Tap to Travel Through Nations
          </p>
        </div>
        <div className="flex items-center justify-center">
          <PrimaryButton href="/esim/" variant="link">
            Show Me eSlM Planss
          </PrimaryButton>
        </div>
      </div>
      <div className="mt-[3.69rem] grid gap-16 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2">
        {whyeSimCardsData.map((item, index) => (
          <AdvantagesCard cardData={item} key={index} index={index} />
        ))}
      </div>
    </section>
  );
}

export default WhyEsim;
