
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import RingModel from "../../3d-model/RingModel";

gsap.registerPlugin(ScrollTrigger);

const HeroSection = ({sectionRef , ringRef}) => {




  return (
    <section
      ref={sectionRef}
      className="
        relative isolate
        min-h-[100svh] w-full
        bg-background text-primary
      "
    >
      {/* Background glow */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-x-0 top-0 z-0
          mx-auto h-[55svh] max-h-[42rem] w-full max-w-6xl
          rounded-full
          bg-[radial-gradient(ellipse_at_center,rgba(33,82,141,0.42)_0%,rgba(33,82,141,0.16)_40%,transparent_72%)]
          blur-3xl
        "
      />

      {/* Background dots */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-x-0 top-0 z-0
          flex justify-center overflow-hidden
        "
      >
        <img
          src="/images/bg-dot.png"
          alt=""
          className="h-auto w-[min(100%,58rem)] object-contain opacity-80"
        />
      </div>

      {/* Bottom rainbow */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-x-0 bottom-0 z-0
          hidden overflow-hidden md:block
        "
      >
        <img
          src="/images/white-rainbow.png"
          alt=""
          className="h-auto w-full object-contain object-bottom"
        />
      </div>

      {/* Hero content */}
      <div
        className="
          relative z-30 mx-auto flex w-full max-w-7xl
          flex-col items-center px-4
          pt-[clamp(5.5rem,12svh,9rem)]
          text-center sm:px-6 md:px-8 lg:px-12
        "
      >
        <span
          className="
            text-[0.625rem] font-medium uppercase
            tracking-[0.3em] text-muted
            sm:text-xs sm:tracking-[0.4em]
          "
        >
          Timeless <span aria-hidden="true">•</span> Refined{" "}
          <span aria-hidden="true">•</span> Iconic
        </span>

        <h1
          className="
            mt-4 max-w-5xl font-serif font-semibold italic
            text-primary
            text-[clamp(2rem,5vw,4.75rem)]
            leading-[1.05] tracking-[-0.045em]
          "
        >
          Crafted to Be
          <span className="text-accent"> Your Forever</span>
        </h1>

        <p
          className="
            mt-4 max-w-xl text-secondary
            text-[clamp(0.8rem,1.2vw,1rem)]
            leading-relaxed sm:mt-5 sm:leading-7
          "
        >
          Discover beautifully crafted engagement and fine jewelry rings
          designed to celebrate the moments that last a lifetime.
        </p>
      </div>

      {/* Ring lighting */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          bottom-[3%] left-1/2 z-10
          w-[min(70vw,32rem)]
          -translate-x-1/2
          sm:w-[min(60vw,36rem)]
          lg:w-[min(42vw,39rem)]
        "
      >
        <svg
          viewBox="0 0 633 1211"
          xmlns="http://www.w3.org/2000/svg"
          className="h-auto w-full"
          preserveAspectRatio="xMidYMid meet"
        >
          <use href="/svg/ring-light.svg#ring-light" />
        </svg>
      </div>

      {/* Ring wrapper */}
      <div
        className="
          pointer-events-none absolute
          inset-x-0 bottom-0 z-50
          flex justify-center
        "
      >
        {/* GSAP moves this div */}
        <div
          ref={ringRef}
          className="
            relative flex shrink-0 items-end justify-center
            h-[min(65svh,34rem)]
            w-[min(100vw,34rem)]
            sm:h-[min(65svh,39rem)]
            sm:w-[min(85vw,39rem)]
            md:h-[min(68svh,43rem)]
            md:w-[min(78vw,43rem)]
            lg:h-[min(72svh,48rem)]
            lg:w-[min(65vw,48rem)]
            xl:h-[min(74svh,52rem)]
            xl:w-[min(58vw,52rem)]
          "
        >
          <div className="absolute inset-0 h-full w-full">
            <RingModel />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;