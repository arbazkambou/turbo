import stars from "@/assets/svgs/5Star.svg";
import blogHero from "@/assets/svgs/blogHero.svg";
import BlogSearch from "@/components/blog/BlogSearch";
import Image from "next/image";

function BlogsHeader() {
  return (
    <section className="container mt-16 grid bg-primary px-[1rem] py-[1.94rem] text-background sm:px-[3.12rem] xl:grid-cols-5 xl:rounded-[2.5rem]">
      <div className="col-span-5 xl:col-span-3">
        <div className="flex h-full flex-col justify-center gap-[1.5rem]">
          <div className="flex items-center justify-center gap-4 xl:justify-start">
            <div className="relative h-[21.5px] w-[120px]">
              <Image src={stars} alt="5 stars rating" fill sizes="auto" />
            </div>
            <p className="text-body-sm font-700 text-background">
              500,000+ Downloads
            </p>
          </div>
          <h1 className="text-center font-montserrat text-h1-base font-600 tracking-wide md:text-h1-md xl:text-start xl:text-h1-xl">
            Yaalo Blogs
          </h1>
          <p className="text-sm text-background/90 xl:text-[1.25rem]">
            Reach out to the world’s most reliable eSim services.
          </p>

          <BlogSearch />
        </div>
      </div>
      <div className="col-span-2 hidden xl:block">
        <div className="relative h-[286px] w-[305px] place-self-center">
          <Image src={blogHero} alt="Yaalo Blogs" fill sizes="auto" />
        </div>
      </div>
    </section>
  );
}

export default BlogsHeader;
