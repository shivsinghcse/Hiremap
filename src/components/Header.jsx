
const navLinks = [
    {
        id: 101,
        label: 'Home'
    },
    {
        id: 102,
        label: 'Features'
    },
    {
        id: 103,
        label: 'Companies'
    },
    {
        id: 104,
        label: 'About'
    },
    {
        id: 105,
        label: 'Contact'
    },
]

const Header = () => {

    return (
        <header>
            <nav className="flex justify-around items-center shadow-lg py-4">
                <div>
                    <a href="#" className="text-2xl font-bold text-primary cursor-pointer">Hiremap</a>
                </div>
                <ul className="flex items-center gap-2">
                    {
                        navLinks.map(({id, label}) => {
                            return (
                                <li key={id}>
                                    <a href="#" className="text-text px-4 font-medium cursor-pointer hover:text-primary">{label}</a>
                                </li>
                            )
                            
                        })
                    }
                </ul>
                <div className="space-x-6">
                    <button className="px-6 py-1.5 rounded font-medium cursor-pointer border-2 border-primary text-primary">Login</button>
                    <button className="px-6 py-2 rounded font-medium cursor-pointer bg-primary text-on-primary ">Get started</button>
                </div>
            </nav>
        </header>
    )
}

export default Header;