import { useEffect, useState } from "react"
import { useParams, Link, useNavigate } from "react-router"
import ErrorPage from "./ErrorPage";
import toast from "react-hot-toast";
import { supabase } from "../lib/supabaseClient";
import { Heart } from "lucide-react";

const CompanyDetails = ({session}) => {
    const [company, setCompany] = useState(null);
    const [error, setError] = useState(null)
    const [isFavourite, setIsFavourite] = useState(false)
    const {slug} = useParams()
    const navigate = useNavigate()

    useEffect(()=>{
        const fetchCompanyDetails = async () => {
            try{
                const response = await fetch('https://yc-oss.github.io/api/companies/all.json')

                if(!response.ok){
                    throw new Error(`HTTP error! status: ${response.status}`)
                }
                const data = await response.json()
                
                const res = data.find((company) => {
                    return company.slug === slug
                })

                setCompany(res)
            }catch(err){
                setError({
                    name: err.name,
                    message: err.message
                })
                console.log(err.message);
            }
        }

        fetchCompanyDetails()

    }, [slug])

    useEffect(()=>{
        const fetchFavouriteStatus = async () => {
            if(!session){
                setIsFavourite(false)
                return
            }

            const { data, error } = await supabase.from('favourites').select('company_slug').eq('company_slug', slug).maybeSingle()

            if(error){
                console.log(error.message)
                return
            }

            setIsFavourite(data !== null)
        }

        fetchFavouriteStatus()
    }, [session, slug])

    const handleAddToFavourite = async () => {
        if(!session){
            toast.error("Login to Add to Favourites")
            navigate('/login')
            return
        }

        const { error } = isFavourite ? await supabase.from('favourites').delete().eq('company_slug', slug) : await supabase.from('favourites').insert({company_slug: slug})

        if(error){
            toast.error('Failed to update favourite')
            return
        }

        toast.success(isFavourite ? "Removed from Favourite" : "Added to Favourite")
        setIsFavourite(!isFavourite)
    }

    // console.log(company)

    return(
        error ? <ErrorPage error={error}/> :

        company
        ?
        <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-12">
            <nav className="mb-8 flex justify-between gap-3">
                <button
                    type="button"
                    onClick={() => window.history.back()}
                    className="cursor-pointer rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-foreground hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                    Go back
                </button>
                <Link
                    to="/"
                    className="rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-foreground hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                    Home page
                </Link>
            </nav>

            <header className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-8 pb-10 border-b border-border">
                <div className="size-28 sm:size-36 shrink-0 flex justify-center items-center overflow-hidden rounded-3xl border border-border bg-white shadow-lg">
                    <img
                        src={company.small_logo_thumb_url !== '/company/thumb/missing.png' ? company.small_logo_thumb_url : 'https://placehold.co/400'}
                        alt={`${company.name} logo`}
                        className="w-full h-full object-contain p-3"
                    />
                </div>

                <div className="min-w-0">
                    <h1 className="text-foreground text-5xl sm:text-6xl font-extrabold tracking-tight wrap-break-words">{company.name}</h1>
                    <p className="mt-3 max-w-2xl text-xl text-muted">{company.one_liner}</p>

                    {company.former_names?.length > 0 && (
                        <p className="mt-2 text-sm text-muted">Formerly: {company.former_names.join(', ')}</p>
                    )}

                    {(company.isHiring || company.top_company) && (
                        <div className="mt-4 flex flex-wrap gap-2">
                            {company.isHiring && (
                                <span className="rounded-full border border-success text-success px-3 py-1 text-sm font-medium">Hiring</span>
                            )}
                            {company.top_company && (
                                <span className="rounded-full border border-accent text-accent px-3 py-1 text-sm font-medium">Top Company</span>
                            )}
                        </div>
                    )}

                    <div className="mt-7 flex flex-col sm:flex-row gap-3">
                        <a
                            href={company.website}
                            target="_blank"
                            rel="noreferrer"
                            className="w-full sm:w-auto min-w-48 inline-flex justify-center items-center rounded-xl border-2 border-primary px-8 py-3.5 text-lg font-semibold transition motion-safe:hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary bg-primary text-on-primary shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40"
                        >
                            Visit website
                        </a>
                        <button
                            type="button"
                            onClick={handleAddToFavourite}
                            className={`w-full sm:w-auto min-w-48 inline-flex justify-center items-center rounded-xl border-2 ${isFavourite ? 'border-danger' : 'border-primary'} px-8 py-3.5 text-lg font-semibold transition motion-safe:hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer text-primary hover:bg-primary/10`}
                        >
                            {isFavourite ? <span className="flex items-center gap-2 text-danger border-danger">Added to Favourites <Heart color="red" fill="red" size={16}/></span> : <span className="flex items-center gap-2">Add to favourite <Heart size={16}/></span>}
                        </button>
                    </div>
                </div>
            </header>

            <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_20rem]">
                <section>
                    <h2 className="text-foreground font-semibold text-2xl">About {company.name}</h2>
                    <p className="mt-4 max-w-prose whitespace-pre-line text-lg leading-8 text-muted">{company.long_description}</p>

                    {company.tags?.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-8">
                            {company.tags.map((tag) => (
                                <span key={tag} className="px-4 py-1.5 rounded-full border border-border bg-surface text-sm text-muted">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    )}
                </section>

                <aside className="self-start overflow-hidden rounded-2xl border border-border bg-surface lg:sticky lg:top-6">
                    <div className="bg-primary text-on-primary p-6">
                        <p className="text-3xl font-bold">{company.batch}</p>
                        <p className="mt-1 text-sm opacity-80">Y Combinator batch</p>
                    </div>
                    <dl className="divide-y divide-border px-6">
                        {[
                            ['Location', company.all_locations || '—'],
                            ['Team size', company.team_size || '—'],
                            ['Stage', company.stage],
                            ['Industry', company.industry],
                            ['Status', company.status],
                            ['Regions', company.regions?.join(', ')],
                        ].map(([label, value]) => (
                            <div key={label} className="flex justify-between gap-6 py-3.5">
                                <dt className="text-sm text-muted">{label}</dt>
                                <dd className="text-right text-sm font-medium text-foreground">{value}</dd>
                            </div>
                        ))}
                    </dl>
                </aside>
            </div>
        </main>

        :
        <h1 className="flex-1 py-24 text-center text-xl text-muted motion-safe:animate-pulse">Loading...</h1>
    )
    
}

export default CompanyDetails