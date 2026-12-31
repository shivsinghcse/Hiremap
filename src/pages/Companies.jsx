import { useEffect, useState } from "react";
import CompanyCard from "../components/CompanyCard";
import CompaniesShimmer from "../components/CompaniesShimmer";
import ErrorPage from "./ErrorPage";
import SearchCompanies from "../components/SearchCompanies";
import { supabase } from "../lib/supabaseClient";
import EmptyState from "../components/EmptyState";
import { BuildingComplex } from "lucide-react";

const Companies = ({session}) => {
    const [companiesList, setCompaniesList] = useState(null);
    const [pageNo, setPageNo] = useState(0);  
    const [error, setError] = useState(null)    
    const [searchText, setSearchText] = useState("");
    const [savedSlugs, setSavedSlugs] = useState([])

    const handleToggleSavedSlug = (slug) => {
        if(savedSlugs.includes(slug)){
            setSavedSlugs(savedSlugs.filter(item => item !== slug))
        } else {
            setSavedSlugs([...savedSlugs, slug])
        }
    }


    useEffect(()=>{
       const fetchCompaniesData = async() => {
            try{
                const response = await fetch('https://yc-oss.github.io/api/companies/all.json')

                if(!response.ok){
                    throw new Error(`HTTP error! Status: ${response.status}`)
                }

                const data = await response.json()

                setCompaniesList(data?.filter((company) => company?.small_logo_thumb_url !== '/company/thumb/missing.png'))

            }catch(err){
                setError({
                    name: err.name,
                    message: err.message,
                })
                // console.log(err.message)
            }
        }
        
        fetchCompaniesData()
        
    }, [])

    
    
    const searchedCompanies = companiesList ?  companiesList.filter((company) => {
        return company.name.toLowerCase().includes(searchText.trim().toLowerCase())
    })
    : null

    let showingCompanyList;
    if(searchedCompanies && companiesList){
        showingCompanyList = searchedCompanies.slice(0, (pageNo + 1) * 12)
    }else if(companiesList){
        showingCompanyList = companiesList.slice(0, (pageNo + 1) * 12)
    }
    

    
    // console.log(showingCompanyList)
    // console.log(searchText)

    useEffect(()=>{
        const fetchAddToFavourites = async () => {
            if(!session){
                setSavedSlugs([])
                return
            }

            const { data, error } = await supabase.from('favourites').select('company_slug')

            if(error){
                console.log(error.message)
                return
            }

            const slugs = data.map(item => item.company_slug)
            setSavedSlugs(slugs)
        }

        fetchAddToFavourites()
        
    }, [session])


    return (
        error ? <ErrorPage  error={error}/> :

        showingCompanyList 
            ? 
            <>
                <SearchCompanies searchText={searchText} setSearchText={setSearchText} />
                    
                    {   
                        showingCompanyList.length === 0 ? 
                        <>
                            <EmptyState
                                icon={BuildingComplex}
                                title={`No companies found for "${searchText}"`}
                                description={`Check the spelling or try a different name. Still can't find it? Tell us through the contact form and we will add it.`}
                            />
                        </>
                        :
                        <main className="w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 place-items-center gap-8 px-6 py-16">
                            {
                                showingCompanyList.map((company) => {   
                                    return (
                                        <CompanyCard 
                                            key={company.id} 
                                            metadata={company} 
                                            session={session}
                                            isAddToFavourite={savedSlugs.includes(company.slug)}
                                            onToggleFavourite={handleToggleSavedSlug} 
                                        />
                                    )
                                })
                            }
                                
                        </main>
                    }
                {
                    showingCompanyList.length !== 0 && <button onClick={() => setPageNo(prev => prev + 1)} className={`${showingCompanyList.length === companiesList.length ? 'hidden' : 'block'} w-fit text-center mx-auto py-4 px-12 text-lg font-medium shadow-lg hover:scale-102 active:scale-95 transition duration-300 cursor-pointer rounded-md bg-info text-on-primary mb-10 select-none`}>Load more</button>
                }
            </>
            :
            <CompaniesShimmer />

    )
}

export default Companies;