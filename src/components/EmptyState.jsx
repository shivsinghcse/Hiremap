import { Link } from "react-router"

const EmptyState = ({icon : Icon,title, description, path, buttonLabel, onAction}) =>{
    return (
        <div className="flex-1 flex flex-col items-center justify-center gap-4 py-20 text-center px-6">
            <div className="flex flex-col justify-center items-center gap-6">
                <div className="p-8 shadow-lg ring-4 ring-info/20 rounded-full bg-info/20">
                    <Icon size={96} className="text-info"/>
                </div>
                <div className="flex flex-col items-center justify-center text-center">
                    <h2 className="text-2xl font-bold text-text">{title}</h2>
                    <p className="text-muted max-w-md">{description}</p>
                </div>
                <div className="w-full  flex justify-center gap-6">
                    {
                        onAction ?
                        (<button
                            type="button"
                            onClick={onAction}
                            className="border py-2 px-7 rounded-lg bg-info text-on-primary font-medium cursor-pointer active:scale-98 transition"
                        >{buttonLabel}</button>)
                        :
                        path ? (
                            <Link to={path} className="border py-2 px-7 rounded-lg bg-info text-on-primary font-medium cursor-pointer active:scale-98 transition">{buttonLabel}</Link>
                        ) : null
                    }
                </div>
            </div>
        </div>
    )
}

export default EmptyState