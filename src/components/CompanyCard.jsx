import { Link } from "react-router";


const CompanyCard = ({metadata}) => {
    const {small_logo_thumb_url, name, industry, stage, regions, one_liner, slug} = metadata;
    // console.log(small_logo_thumb_url)
    return (
        <Link to={`/companies/${slug}`} className="w-60 border border-border rounded shadow-lg">
                <div>
                    <div className="border-b border-rounded border-border w-60 h-60 flex justify-center items-center">
                        <img src={small_logo_thumb_url !== '/company/thumb/missing.png' ? small_logo_thumb_url : 'https://placehold.co/400'} className="" alt={`${name} logo`} />
                    </div>
                    <div className="px-2 py-2 space-y-2">
                        <div className="flex justify-between  items-center">
                            <h2 className="text-primary font-medium text-lg">{name}</h2>
                            <h1 className="text-sm text-muted ">{regions[0] === 'United States of America' ? 'USA' : regions[0]}</h1>
                        </div>
                        <p className="text-center">{one_liner}</p>
                        <div className="flex justify-between items-center text-muted">
                            <label>{industry}</label>
                            <label>{`${stage} Stage`} </label>
                        </div>
                        </div>
                </div>

            </Link>
    )
}

export default CompanyCard