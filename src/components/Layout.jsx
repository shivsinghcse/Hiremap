import { Outlet, useLocation } from "react-router"
import Footer from "./Footer"
import Header from "./Header"
import { useEffect } from "react";

const Layout = () => {
    const {hash, key} = useLocation();

    useEffect(()=>{
        if(hash){
            document.getElementById(hash.slice(1))?.scrollIntoView()
        }else{
            window.scrollTo({top: 0, behavior: 'instant'})
        }
    }, [hash, key])
    return (
        <div className="flex flex-col min-h-screen bg-background">
            <Header />
            <Outlet />
            <Footer />
        </div>
    )
}

export default Layout