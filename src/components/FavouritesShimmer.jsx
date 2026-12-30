import CompanyCardShimmer from "./CompanyCardShimmer";

const FavouritesShimmer = () => {
  return (
    <div
      aria-hidden="true"
      className="w-full max-w-7xl mx-auto px-4 md:px-6 py-12 motion-safe:animate-pulse"
    >
      <div className="flex flex-col gap-4 md:gap-6">
        <div className="w-full flex justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 shrink-0 rounded-full bg-muted/20" />
            <div className="w-40 md:w-72 h-10 md:h-12 rounded-lg bg-muted/20" />
          </div>

          <div className="flex flex-col md:flex-row gap-2 md:gap-6">
            <div className="rounded-lg w-25 h-10 bg-muted/20" />
            <div className="rounded-lg w-25 h-10 bg-muted/20" />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <div className="rounded h-4 w-full max-w-2xl bg-muted/20" />
          <div className="rounded h-4 w-full max-w-xl bg-muted/20" />
          <div className="rounded h-4 w-2/3 max-w-md bg-muted/20" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 place-items-center gap-8 py-16">
        {Array.from({ length: 8 }).map((_, i) => (
          <CompanyCardShimmer key={i} animation={false}/>
        ))}
      </div>
    </div>
  );
};

export default FavouritesShimmer;