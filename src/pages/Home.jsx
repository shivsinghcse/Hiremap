import Hero from '../components/Hero';
import Features from "../components/Features"
import About from "../components/About"
import Contact from "../components/Contact"

const Home = () => {
    return (
        <div className=' md:w-[75%] mx-auto px-4 py-8 md:p-8'>
            <Hero />
            <section id="features" className='min-h-screen'>
                <Features />
            </section>
            <section id="about" className='min-h-screen'>
                <About />
            </section>
            <section id="contact" className='min-h-screen'>
                <Contact />
            </section>
        </div>
    )
}

export default Home;

