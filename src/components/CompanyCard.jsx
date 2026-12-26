import { Dot, Heart, MapPin } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";


const CompanyCard = ({metadata}) => {
    const {small_logo_thumb_url, name, industry, stage, all_locations, team_size, slug} = metadata;

    const [isAddedToFavourite, setIsAddedToFavourite] = useState(false)

    const formatter = new Intl.NumberFormat('en-IN');
    
    return (
        <Link to={`/companies/${slug}`} className="p-4 border border-border shadow-md rounded-lg h-full w-full space-y-2 select-none bg-background">
            <div className="flex justify-between items-start">
                <img src={small_logo_thumb_url !== '/company/thumb/missing.png' ? small_logo_thumb_url : 'https://placehold.co/400'} alt={`${name}-logo`} className="w-full max-w-22 shadow-md rounded-lg border border-border"/>
                <button className="text-muted cursor-pointer active:scale-95 transition duration-300" onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    setIsAddedToFavourite(!isAddedToFavourite)
                }}>
                    {isAddedToFavourite ? <Heart color="red" fill="red"/> : <Heart />}
                </button>
            </div>
            <h2 className="text-xl font-semibold">{name}</h2>
            <p className="text-base text-text font-medium  border border-border w-fit px-1 py-0.5 rounded-lg bg-surface-raised">{industry}</p>
            <p className="text-base text-muted flex items-center gap-2 font-medium">
                <MapPin size={16}/>
                <span>{all_locations?.split(';')?.join('')?.split(',')?.slice(0,2)?.join(',')}</span>
            </p>

            <div className="border-b border-border my-4"></div>

            <div className="flex justify-between items-center text-base text-muted font-normal">
                <span>{`${formatter.format(team_size)} employees`}</span>
                <div className="flex items-center">
                    <Dot />
                    <span>{stage}</span>
                </div>
            </div>
        </Link>
    )
}

export default CompanyCard