import { Heart, Trash } from "lucide-react"


const Favourites = () => {
    return (
        <div className="p-12">
            <div className="p-4 w-full max-w-7x mx-auto">
                <div className="flex justify-between items-start">
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="w-fit p-2 rounded-full bg-danger/30">
                                <Heart color="red" fill="red" />
                            </div>
                            <h1 className="text-3xl md:text-5xl font-bold text-text">Favourite Companies</h1>
                        </div>
                        <p className="max-w-xl text-muted text-base font-medium">Companies you've saved to explore jobs, culter and growth opportunities - all in one place.</p>
                    </div>

                    <div className="flex gap-6">
                        <span className="flex items-center justify-center gap-2 border border-border px-5 py-2 rounded-lg text-base font-medium">
                            <Heart color="red" fill="red" size={16}/>
                            <span className="text-text font-semibold">8 Saved</span>
                            <span className="text-base text-muted">companies</span>
                        </span>

                        <button type="button" className="flex items-center justify-center gap-2 border border-border text-danger text-base font-medium px-5 py-2 rounded-lg hover:border-danger hover:bg-danger/10 active:scale-98 transition duration-300 cursor-pointer leading-none">
                            <Trash size={16} className="shrink-0" />
                            <span>Remove all</span>
                        </button>
                    </div>
                </div>

                
            </div>
        </div>
    )
}

export default Favourites