import { Flame, MoveRight, Play, Users } from "lucide-react";
import { Link } from "react-router";

const Hero = () => {
  return (
    <div className="flex flex-col bg-background items-center relative overflow-hidden min-h-dvh justify-center">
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

      <div className="relative z-10 flex flex-col items-center">
        <div className=" border border-border px-6 py-2 md:py-4 shadow-md md:shadow-lg rounded-full bg-background flex justify-center items-center gap-2 mb-12 md:mb-16 mt-4 md:mt-8 ">
          <span class="relative flex size-3">
            <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-info opacity-75"></span>
            <span class="relative inline-flex size-3 rounded-full bg-info"></span>
          </span>
          <h1 className="font-semibold text-xs md:text-lg">5000+ Companies</h1>
          <div className="w-2 h-2 rounded-full bg-gray-600 "></div>
          <p className="text-xs md:text-lg">Curated & Updated Weekly</p>
        </div>

        <div className=" flex flex-col items-center justify-center gap-2 mb-2 md:mb-4">
          <h1 className="text-3xl md:text-7xl font-extrabold text-text md:text-shadow-lg text-shadow-md">
            Find the <span className="text-info">right</span> company
            <span className="text-info">.</span>
          </h1>
          <h1 className="text-3xl md:text-7xl font-extrabold text-text md:text-shadow-lg text-shadow-md">
            Not just another job.
          </h1>
        </div>

        <div className=" w-[80%] max-w-xl text-center py-2 mb-12">
          <p className="text-sm md:text-lg font-medium md:font-semibold text-muted text-center leading-normal">
            Explore <span className="text-md md:text-lg font-bold">5,000+</span>{" "}
            top companies to find the team, mission and role that truly fit you
            - without applying everywhere.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-12">
          <Link
            to={"/companies"}
            className="flex justify-center items-center gap-2 border py-2 px-6 rounded-lg bg-info text-on-primary font-semibold select-none"
          >
            Explore Companies <MoveRight />
          </Link>
          <Link
            to={"/#features"}
            className="flex justify-center items-center gap-2 border py-2 px-6 rounded-lg font-semibold bg-background select-none"
          >
            <Play /> See How Hiremap works
          </Link>
        </div>

        <div className="border border-border px-4 md:px-6 py-2 md:py-3 shadow-md md:shadow-lg rounded-full bg-background flex justify-center items-center gap-2 mb-8 md:mb-14 md:mt-8">
          <Flame className="text-info" />
          <Users />
          <h1 className="text-xs md:text-lg text-muted font-medium ">
            <span className="font-bold text-xs md:text-lg">Many</span> job
            seekers exploring{" "}
            <span className="font-bold text-xs md:text-lg">
              5,000+ companies
            </span>{" "}
            this week
          </h1>
        </div>
      </div>
    </div>
  );
};

export default Hero;
