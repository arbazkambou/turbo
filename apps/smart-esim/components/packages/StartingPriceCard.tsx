import { generateSlug } from "@workspace/core/helpers/generateSlug";
import { Country } from "@workspace/core/types/services/packages/packages.types";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface PropsType {
  country: Country;
}

function StartingPriceCard({ country }: PropsType) {
  return (
    <Link
      className="relative group flex justify-between rounded-lg border px-[1.06rem] py-[0.94rem] hover:border-primary hover:bg-background hover:shadow-xl overflow-hidden"
      href={
        country.slug
          ? `/esim/${country.slug}`
          : `/${generateSlug(country.name)}`
      }
    >
      <div className="flex items-center gap-3">
        <div className="relative h-9 w-[54px]">
          <Image
            src={country.image_url}
            alt={`${country.name} flag`}
            sizes="auto"
            fill
            className="shrink-0 rounded object-cover"
          />
        </div>
        <div className="flex flex-col justify-center">
          <h3 className="text-body-base font-500">{country.name}</h3>
          <p className="text-sm">Starts at ${country.starts_at}</p>
        </div>
        <ChevronRight className="right-4 absolute" />
      </div>
    </Link>
  );
}

export default StartingPriceCard;
