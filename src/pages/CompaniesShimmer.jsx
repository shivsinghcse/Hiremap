import CompanyCardShimmer from "../components/CompanyCardShimmer"


const CompaniesShimmer = () => {
    const companies = [1, 2, 3, 4, 5, 6, 7, 8]
    return (
        <div className="mx-auto w-full max-w-6xl flex flex-wrap gap-10 flex-1 px-6 py-16 ">
            {
                companies.map((company) => {
                    return (
                        <CompanyCardShimmer key={company}/>
                    )
                })
            }
        </div>
    )
}

export default CompaniesShimmer