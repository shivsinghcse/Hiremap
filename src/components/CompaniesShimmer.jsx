import CompanyCardShimmer from "./CompanyCardShimmer";

const CompaniesShimmer = () => {
  return (
    <div className="animate-pulse select-none">
      <div className="mx-auto mt-12 w-full max-w-4xl space-y-4 px-6 text-center">
        <h1 className="text-3xl text-text font-bold md:text-5xl">
          Find your <span className="text-info">dream</span> company
        </h1>
        <p className="text-base text-muted md:text-lg">
          Explore top companies and find where you belong.
        </p>

        {/* Search ka dabba, asli input nahi */}
        <div className="w-full h-13.5 md:h-15 rounded-full border-2 border-border bg-surface-raised shadow-sm" />
      </div>

      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 place-items-center gap-8 px-6 py-16">
        {Array.from({ length: 8 }).map((_, i) => {
          return <CompanyCardShimmer key={i} animation={false} />;
        })}
      </div>
    </div>
  );
};

export default CompaniesShimmer;