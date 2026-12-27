import Card from "../universal/Card";
import ringImage from "/images/ring.png";

const BestSellers = ({ gallerySectionRef, galleryRef }) => {
  return (
    <div
      ref={gallerySectionRef}
      className="relative flex h-screen w-full flex-col justify-center overflow-hidden bg-[#111111]"
    >
      {/* BACKGROUND ATMOSPHERE */}

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[1100px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d6b477]/[0.025] blur-[140px]" />

      <div className="pointer-events-none absolute left-0 top-1/2 h-[350px] w-[350px] -translate-y-1/2 rounded-full bg-[#5C698A]/[0.04] blur-[120px]" />

      {/* TITLE */}

      <div className="relative z-10 mx-auto w-full max-w-5xl px-6 text-center">

        {/* Label */}
        <p className="text-[11px] font-medium uppercase tracking-[0.4em] text-[#d6b477]">
          Best Seller
        </p>

        {/* Heading */}
        <h2 className="mt-4 font-serif text-5xl font-medium leading-none tracking-[-0.025em] text-white md:text-6xl">
          Our Most Loved Pieces
        </h2>

        {/* Decorative line */}
        <div className="mt-5 flex items-center justify-center gap-3">
          <span className="h-px w-12 bg-[#d6b477]/40" />

          <span className="text-[9px] text-[#d6b477]">
            ✦
          </span>

          <span className="h-px w-12 bg-[#d6b477]/40" />
        </div>

        {/* Description */}
        <p className="mx-auto mt-5 max-w-2xl text-sm font-light leading-6 tracking-wide text-white/40">
          Discover our most cherished creations, crafted with exceptional
          materials, timeless design, and meticulous attention to every detail.
        </p>
      </div>

      {/* HORIZONTAL PRODUCT TRACK */}

      <div className="relative z-10 mt-8 w-full overflow-hidden sm:mt-10 md:mt-12">

        <div
          ref={galleryRef}
          className="flex w-max gap-4 px-4 sm:gap-5 sm:px-6 md:gap-6 md:px-[6vw] my-3"
        >
          {Array.from({ length: 10 }).map((_, index) => (

          <Card  ringImage={ringImage} index={index} />
          ))}
        </div>
      </div>

      {/* BOTTOM SCROLL INDICATOR */}

      <div className="relative z-10 mt-10 flex items-center justify-center gap-4">

        <span className="h-px w-12 bg-white/10" />

        <span className="text-[10px] uppercase tracking-[0.35em] text-white/25">
          Scroll to explore
        </span>

        <span className="text-sm text-[#d6b477]">
          →
        </span>

        <span className="h-px w-12 bg-white/10" />
      </div>
    </div>
  );
};

export default BestSellers;