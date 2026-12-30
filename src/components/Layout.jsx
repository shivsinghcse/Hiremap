import { Outlet, useLocation } from "react-router"
import Footer from "./Footer"
import Header from "./Header"
import { useEffect } from "react";

const Layout = ({session}) => {
    const {hash, key} = useLocation();

    useEffect(()=>{
        if(hash){
            document.getElementById(hash.slice(1))?.scrollIntoView()
        }else{
            window.scrollTo({top: 0, behavior: 'instant'})
        }
    }, [hash, key])
    return (
        <div className="flex flex-col min-h-dvh bg-background">
            <Header session={session}/>
            <main className="flex-1 flex flex-col">
                <Outlet />
            </main>
            <Footer />
        </div>
    )
}

export default Layout