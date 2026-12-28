import { Link } from "react-router"
import { Lock } from "lucide-react"

const NotLoggedIn = () => {
    return (
        <div className="flex flex-col items-center justify-center gap-4 py-20 text-center px-6">
            <div className="p-4 rounded-full bg-primary/10">
                <Lock className="text-primary" size={32} />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-text">Login to see your favourites</h2>
            <p className="text-muted max-w-md">
                Your saved companies are linked to your account. Login to view and manage them.
            </p>
            <Link to="/login" className="mt-2 px-8 py-3 rounded-lg bg-primary text-on-primary font-semibold hover:opacity-90 active:scale-95 transition">
                Login
            </Link>
            <p className="text-sm text-muted">
                New here? <Link to="/signup" className="text-primary font-semibold">Create an account</Link>
            </p>
        </div>
    )
}

export default NotLoggedIn