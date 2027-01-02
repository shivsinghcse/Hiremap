import { Flame, MoveRight, Play, Users } from "lucide-react";
import { Link } from "react-router";

const Hero = () => {
  return (
    <div
      className=" relative flex min-h-dvh items-center justify-center
                overflow-hidden bg-background px-2 md:px-4 py-4 md:py-8"
    >
      {/* faint map grid, fading out toward the edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50 mask-[radial-gradient(ellipse_at_center,black,transparent_70%)]"
        style={{
          backgroundImage:
            "linear-gradient(var(--accent) 1px, transparent 1px), linear-gradient(90deg, var(--accent) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 flex flex-col items-center ">
        <div className="border border-border px-6 md:px-6 py-2 md:py-2  shadow-md md:shadow-lg rounded-full bg-surface flex flex-col sm:flex-row justify-center items-center gap-2 mb-8 md:mb-10 ">
          <div className="flex items-center gap-2">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-info opacity-75"></span>
              <span className="relative inline-flex size-2 rounded-full bg-info"></span>
            </span>
            <span className="font-semibold md:text-xs whitespace-nowrap">
              5000+ Companies
            </span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-1 h-1 rounded-full bg-gray-600 "></div>
            <span className="text-xs whitespace-nowrap">
              Curated & Updated Weekly
            </span>
          </div>
        </div>

        <div className=" flex flex-col items-center justify-center gap-2 mb-2 md:mb-4 text-center">
          <h1
            className="mb-5 text-[clamp(1.75rem,8.5vw,4.5rem)]
               font-extrabold tracking-tight leading-[1.1]
               text-text text-center"
          >
            Find the <span className="text-info">right</span> company
            <span className="text-info">.</span>
            <span className="block">Not just another job.</span>
            
          </h1>
        </div>

        <div className="w-full max-w-2xl px-4 mb-8 text-center">
          <p className="text-sm md:text-lg leading-relaxed font-medium text-muted">
            Explore <span className="font-bold text-text">5,000+</span> top
            companies to find the team, mission and role that truly fit you -
            without applying everywhere.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <Link
            to={"/companies"}
            className="group flex items-center justify-center gap-2
             rounded-lg bg-info px-6 py-3
             font-semibold text-on-primary
             transition-all duration-200
             hover:brightness-110 hover:shadow-lg
             focus-visible:outline-none focus-visible:ring-2
             focus-visible:ring-info focus-visible:ring-offset-2"
          >
            Explore Companies{" "}
            <MoveRight
              size={20}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
          <Link
            to={"/#features"}
            className="flex justify-center items-center gap-2 border border-info py-2 px-6 rounded-lg font-semibold bg-background select-none transition-all duration-300
             hover:border-info hover:bg-info/5
             focus-visible:outline-none focus-visible:ring-2
             focus-visible:ring-info"
          >
            <Play size={18} /> See How Hiremap works
          </Link>
        </div>

        <div
          className="flex items-center justify-center gap-3
                rounded-full border border-border
                bg-surface px-5 py-3 shadow-sm"
        >
          <Flame className="text-info" size={20} />

          <Users size={20} className="text-muted" />

          <p className="text-xs font-medium text-muted">
            Discover your next opportunity among{" "}
            <span className="font-bold text-text">5,000+ companies</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Hero;
