import {  MoveRight } from "lucide-react";
import { Link } from "react-router";

const FeatureCard = ({info}) => {
    const {icon:Icon, title, description, path} = info

    return (
        <div className="bg-surface flex flex-col items-center justify-start gap-3 border border-border py-6 px-4 w-full h-full rounded-lg shadow-lg text-center hover:border-info hover:-translate-y-1 transition">
            
            <div className="bg-info text-on-primary p-3 rounded-xl shadow-md">
                <Icon size={24} />
            </div>
            <h3 className="text-lg font-semibold text-text max-w-xl">{title}</h3>
            <p className="text-muted">{description}</p>
            <Link to={path} className="flex items-center gap-2 text-info mt-auto pt-2 select-none">Learn more <MoveRight/></Link>
        </div>
    )
}

export default FeatureCard