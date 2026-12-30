import { Link } from "react-router"
import { Lock } from "lucide-react"

const NotLoggedIn = ({title, description}) => {
    return (
        <div className="flex-1 flex flex-col items-center justify-center gap-4 py-20 text-center px-6">
            <div className="p-4 rounded-full bg-info/10">
                <Lock className="text-info" size={32} />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-text">{title}</h2>
            <p className="text-muted max-w-md">{description}</p>
            <Link to="/login" className="mt-2 px-8 py-3 rounded-lg bg-info text-on-primary font-semibold hover:opacity-90 active:scale-95 transition">
                Login
            </Link>
            <p className="text-sm text-muted">
                Don't have an Account? <Link to="/signup" className="text-info font-semibold">Create an account</Link>
            </p>
        </div>
    )
}

export default NotLoggedIn