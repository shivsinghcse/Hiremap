const CompanyCardShimmer = () => {
    return (
        <div className="w-60 border border-border rounded shadow-lg bg-surface-raised animate-pulse">
            <div>
                <div className="border-b border-border w-60 h-60 flex justify-center items-center">
                    <div className="w-24 h-24 bg-border rounded"></div>
                </div>

                <div className="px-2 py-2 space-y-2">
                    <div className="flex justify-between items-center">
                        <div className="h-5 w-28 bg-border rounded"></div>
                        <div className="h-4 w-12 bg-border rounded"></div>
                    </div>

                    <div className="h-4 w-full bg-border rounded"></div>

                    <div className="flex justify-between items-center">
                        <div className="h-3 w-16 bg-border rounded"></div>
                        <div className="h-3 w-16 bg-border rounded"></div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CompanyCardShimmer