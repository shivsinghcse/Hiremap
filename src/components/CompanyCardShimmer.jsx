const CompanyCardShimmer = ({animation=true}) => {
  console.log(animation)
  return (
    <div
      aria-hidden="true"
      className={`${animation ? 'motion-safe:animate-pulse' : 'motion-safe:animate-none'} w-full max-w-70 p-4 border border-border shadow-lg rounded-lg bg-surface h-full space-y-3`}
    >
      <div className="flex justify-between items-start">
        <div className="w-20 h-20 shrink-0 bg-muted/20 rounded-lg" />
        <div className="w-8 h-8 shrink-0 bg-muted/20 rounded-lg" />
      </div>

      <div className="w-2/3 h-6 rounded bg-muted/20" />

      <div className="space-y-2">
        <div className="w-full h-4 rounded bg-muted/20" />
        <div className="w-1/2 h-4 rounded bg-muted/20" />
      </div>

      <div className="border-b border-border" />

      <div className="flex justify-between items-center gap-3">
        <div className="flex-1 h-10 rounded-lg bg-muted/20" />
        <div className="flex-1 h-10 rounded-lg bg-muted/20" />
      </div>
    </div>
  );
};

export default CompanyCardShimmer;