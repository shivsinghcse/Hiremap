import Hero from '../components/Hero';
import Features from "../components/Features"
import About from "../components/About"
import Contact from "../components/Contact"

const Home = () => {
    return (
        <div className='md:w-[75%] mx-auto py-2 bg-background'>
            <Hero />
            <Features />
            <About />
            <Contact />
        </div>
    )
}

export default Home;

