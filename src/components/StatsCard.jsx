
const StatsCard = ({icon: Icon, label, value, color='info'}) => {

     const colorMap = {
        info: "bg-info/20 text-info ring-info/50",
        primary: "bg-primary/20 text-primary ring-primary/50",
        success: "bg-success/20 text-success ring-success/50",
        accent: "bg-accent/20 text-accent ring-accent/50",
    }


    return (
        <div className="border border-border p-5 shadow-lg rounded-xl w-full  ">
            <div className="flex items-start gap-6">
                <div className={`border border-border flex items-center justify-center w-10 md:w-14 h-10 md:h-14 p-1 md:p-3 rounded-lg ${colorMap[color] || colorMap.info} ring-2`}>
                    <Icon size={26}/>
                </div>
                <div className="space-y-2">
                    <p className="text-muted text-sm uppercase font-semibold tracking-tight whitespace-pre-wrap">{label}</p>
                    <p className="text-3xl md:text-5xl font-bold text-text">{value}</p>
                </div>
            </div>
        </div>
    )
}

export default StatsCard