import { Link } from "react-router"
const navLinks = [
    {
        id: 101,
        label: 'Home',
        path: '/'
    },
    {
        id: 102,
        label: 'Features',
        path: '/#features'
    },
    {
        id: 103,
        label: 'Companies',
        path: '/companies'
    },
    {
        id: 104,
        label: 'About',
        path: '/#about'

    },
    {
        id: 105,
        label: 'Contact',
        path: '/#contact'
    },
]

const Header = () => {

    return (
        <header className="fixed top-0 w-full bg-background">
            <nav className="flex justify-around items-center shadow-lg py-4">
                <div>
                    <Link to="/" className="text-2xl font-bold text-primary">Hiremap</Link>
                </div>
                <ul className="flex items-center gap-2">
                    {
                        navLinks.map(({id, label, path}) => {
                            return (
                                <li key={id}>
                                    <Link to={path} className="text-text px-4 font-medium hover:text-primary">{label}</Link>
                                </li>
                            )
                            
                        })
                    }
                </ul>
                <div className="space-x-6">
                    <Link to="/login" className="px-6 py-1.5 rounded font-medium border-2 border-primary text-primary">Login</Link>
                    <Link to="/signup" className="px-6 py-2 rounded font-medium bg-primary text-on-primary ">Get started</Link>
                </div>
            </nav>
        </header>
    )
}

export default Header;