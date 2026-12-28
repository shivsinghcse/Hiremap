import { PackageOpen } from "lucide-react"
import { Link } from "react-router"

const NoData = () =>{
    return (
        <div className="flex justify-center items-center w-full max-w-4xl p-6 min-h-[50vh]">
            <div className="flex flex-col justify-center items-center gap-6">
                <div className="p-8 shadow-lg ring-4 ring-danger/20 rounded-full bg-danger/20">
                    <PackageOpen size={96} className="text-danger"/>
                </div>
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-text">You haven't added any <span className="text-info">companies</span> yet</h2>
                    <p className="text-muted max-w-md">Your favourites list is empty. Explore companies and tap the heart icon to save them here.</p>
                </div>
                <div className="w-full  flex justify-center gap-6">
                    <Link to='/companies' className="border py-2 px-7 rounded-lg bg-info text-on-primary font-medium cursor-pointer active:scale-98 transition">Explore Companies</Link>
                </div>
            </div>
        </div>
    )
}

export default NoData