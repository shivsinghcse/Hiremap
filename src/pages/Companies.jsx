import { useEffect, useState } from "react";
import CompanyCard from "../components/CompanyCard";
import CompaniesShimmer from "./CompaniesShimmer";
import ErrorPage from "./ErrorPage";
import SearchCompanies from "../components/SearchCompanies";

const Companies = () => {
    const [companiesList, setCompaniesList] = useState(null);
    const [pageNo, setPageNo] = useState(0);  
    const [error, setError] = useState(null)    
    const [searchText, setSearchText] = useState("");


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
                console.log(err.message)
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
    

    
    console.log(showingCompanyList)
    console.log(searchText)

    return (
        error ? <ErrorPage  error={error}/> :

        showingCompanyList 
            ? 
            <>
                <SearchCompanies searchText={searchText} setSearchText={setSearchText} />
                <main className="mx-auto w-full max-w-6xl flex flex-wrap gap-10 flex-1 px-6 py-16 ">
                    {
                        showingCompanyList.map((company) => {   
                            return (
                                <CompanyCard key={company.id} metadata={company} loading="lazy"/>
                            )
                        })
                    }

                </main>
                <button onClick={() => setPageNo(prev => prev + 1)} className={`${showingCompanyList.length === companiesList.length ? 'hidden' : 'block'} w-fit text-center mx-auto py-4 px-12 text-lg font-medium shadow-lg hover:bg-primary active:scale-95 transition cursor-pointer rounded-md bg-info text-on-primary mb-10`}>Load more</button>
            </>
            :
            <CompaniesShimmer />

    )
}

export default Companies;