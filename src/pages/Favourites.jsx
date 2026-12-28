import { Heart, PackageOpen, Trash } from "lucide-react"
import { useEffect, useState } from "react"
import { supabase } from "../lib/supabaseClient"
import CompanyCard from "../components/CompanyCard"
import NoData from "../components/NoData"
import toast from "react-hot-toast"
import NotLoggedIn from "../components/NotLoggedIn"


const Favourites = ({session}) => {
    const [companiesList, setCompaniesList] = useState([])
    const [savedSlugs, setSavedSlugs] = useState([])

    const favouriteCompaniesList = companiesList.filter(company => savedSlugs.includes(company.slug))

    const handleToggleSavedSlug = (slug) => {
        if(savedSlugs.includes(slug)){
            setSavedSlugs(savedSlugs.filter(item => item !== slug))
        } else {
            setSavedSlugs([...savedSlugs, slug])
        }
    }

    const handleClearFavourite = async () => {
        if(favouriteCompaniesList.length === 0) return

        const { error } = await supabase.from('favourites').delete().eq('user_id', session.user.id)

        if(error){
            toast.error(error.message)
            return
        }

        setSavedSlugs([])
        toast.success('All favourites removed')

    }


    useEffect(()=>{
        const fetchaddToFavouriteList = async () =>{
            if(!session){
                setSavedSlugs([])
                return
            }

            const {data, error } = await supabase.from('favourites').select('company_slug')

            if(error){
                console.log(error.message)
                return
            }

            const slugs = data.map(item => item.company_slug)
            setSavedSlugs(slugs)
        }

        fetchaddToFavouriteList()
    }, [session])

    useEffect(()=>{
        const fetchCompamiesList = async () => {
            try{
                const response = await fetch('https://yc-oss.github.io/api/companies/all.json')

                if(!response.ok){
                    throw new Error(`HTTP error! Status: ${response.status}`)
                }

                const data = await response.json()
                setCompaniesList(data)
                
            }catch(err){
                console.log(err.message)
            }
        }

        fetchCompamiesList()
    }, [])

    

    return (
        <div>

            <div className="w-full max-w-7xl mx-auto gap-8 px-4 md:px-6 py-12 pb-0">
                {
                    session ? 
                    <>
                        <div className="flex flex-col gap-4 md:gap-6 ">
                            <div className="w-full flex justify-between items-center">
                                <div className="flex items-center gap-3">
                                    <div className="w-fit p-2 rounded-full bg-danger/30">
                                        <Heart color="red" fill="red" />
                                    </div>
                                    <h1 className="text-2xl md:text-5xl font-bold text-text ">Favourite Companies</h1>
                                </div>

                                <div className="flex flex-col md:flex-row gap-2 md:gap-6">
                                    <div className="flex items-center justify-center gap-1 md:gap-2 border border-border px-3 md:px-5 py-1 md:py-2 rounded-lg text-base font-medium whitespace-nowrap">
                                        <Heart color="red" fill="red" size={14}/>
                                        <span className="text-xs md:text-base text-text font-medium md:font-semibold">{savedSlugs.length} Saved</span>
                                        <span className="text-xs md:text-base text-muted">companies</span>
                                    </div>

                                    {
                                        favouriteCompaniesList.length !== 0 &&
                                        <button onClick={handleClearFavourite} type="button" className="flex items-center justify-center gap-1 md:gap-2 border border-border text-danger text-xs md:text-base font-medium px-3 md:px-5 py-1 md:py-2 rounded-lg hover:border-danger hover:bg-danger/10 active:scale-98 transition duration-300 cursor-pointer leading-none">
                                            <Trash size={14} className="shrink-0" />
                                            <span>Remove all</span>
                                        </button>
                                    }
                                </div>

                            </div>
                            
                            <p className="md:max-w-xl text-muted text-base font-medium pl-4">Companies you've saved to explore jobs, culture and growth opportunities - all in one place.</p>    
                        </div>

                            {
                                favouriteCompaniesList.length === 0 ? 
                                <div className="flex items-center justify-center py-6 my-12">
                                    <NoData />
                                </div>
                                :
                                <div className="w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 place-items-center gap-8 px-6 py-16">
                                    {
                                        favouriteCompaniesList.map((company) => {
                                            return <CompanyCard key={company.id} session={session} metadata={company} isAddToFavourite={savedSlugs.includes(company.slug)} onToggleFavourite={handleToggleSavedSlug}/>
                                        })
                                    }
                                </div>
                            }
                    </>
                    :
                    <>
                        <NotLoggedIn
                            title={'Login to see your favourites'}
                            description={'Your saved companies are linked to your account. Login to view and manage them.'}
                        />
                    </>

                }
            </div>
        </div>
    )
}

export default Favourites