const ApplicationTrackerShimmer = () => {
  const tabWidths = ["w-20", "w-24", "w-32", "w-28", "w-20", "w-28"];

  const cellWidths = [
    "w-28",
    "w-32",
    "w-20",
    "w-24",
    "w-24",
    "w-20",
    "w-16",
  ];

  return (
    <div
      aria-hidden="true"
      className="p-8 w-full max-w-7xl mx-auto motion-safe:animate-pulse"
    >
      {/* Header */}
      <div className="flex justify-between gap-6">
        <div className="flex flex-col gap-4 w-full">
          <div className="h-10 md:h-12 w-72 max-w-full rounded-lg bg-muted/20" />
          <div className="h-4 w-full max-w-xl rounded bg-muted/20" />
          <div className="h-4 w-2/3 max-w-md rounded bg-muted/20 md:hidden" />
        </div>

        <div className="hidden sm:flex gap-4 items-center shrink-0">
          <div className="w-28 h-11 rounded-lg bg-muted/20" />
          <div className="w-44 h-11 rounded-lg bg-muted/20" />
        </div>
      </div>

      {/* Stats cards */}
      <div className="my-8 w-full grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="w-full rounded-xl border border-border p-6 shadow-sm"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex flex-col gap-3">
                <div className="h-4 w-28 rounded bg-muted/20" />
                <div className="h-8 w-16 rounded bg-muted/20" />
              </div>
              <div className="h-12 w-12 shrink-0 rounded-xl bg-muted/20" />
            </div>
          </div>
        ))}
      </div>

      {/* Tabs, search and table */}
      <div className="my-8 w-full border border-border py-6 shadow-lg rounded-xl overflow-hidden">
        <div className="flex justify-between gap-4 items-center px-6">
          <div className="flex items-center gap-3 overflow-hidden">
            {tabWidths.map((width, index) => (
              <div
                key={index}
                className={`${width} h-9 shrink-0 rounded-md bg-muted/20`}
              />
            ))}
          </div>

          <div className="hidden xl:flex items-center gap-4 shrink-0">
            <div className="w-64 h-10 rounded-lg bg-muted/20" />
            <div className="w-10 h-4 rounded bg-muted/20" />
            <div className="w-32 h-12 rounded-lg bg-muted/20" />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-y border-border my-4">
            <thead>
              <tr className="border-b border-border">
                {cellWidths.map((width, index) => (
                  <th key={index} className="px-6 py-3">
                    <div className={`${width} h-4 rounded bg-muted/20`} />
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {Array.from({ length: 10 }).map((_, rowIndex) => (
                <tr key={rowIndex} className="border-b border-border">
                  {cellWidths.map((width, cellIndex) => (
                    <td key={cellIndex} className="px-6 py-4">
                      <div
                        className={`${width} h-4 rounded bg-muted/20 ${
                          cellIndex === 5 ? "h-6 rounded-full" : ""
                        }`}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>

            <tfoot>
              <tr>
                <td colSpan={4} className="px-4 py-3">
                  <div className="h-4 w-48 rounded bg-muted/20" />
                </td>
                <td colSpan={3} className="px-4 py-3">
                  <div className="flex justify-end gap-4">
                    <div className="h-8 w-24 rounded-lg bg-muted/20" />
                    <div className="h-8 w-10 rounded-lg bg-muted/20" />
                    <div className="h-8 w-20 rounded-lg bg-muted/20" />
                  </div>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ApplicationTrackerShimmer;