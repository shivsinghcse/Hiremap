import { Building2, CalendarCheck, HeartHandshake, Sparkles } from "lucide-react";
import AboutCard from "./AboutCard";

const aboutList = [
  {
    id: 1,
    icon: Building2,
    title: "5,000+ Companies",
    description: "Top companies across industries, locations, and funding stages, all in one place.",
  },
  {
    id: 2,
    icon: CalendarCheck,
    title: "Curated Weekly",
    description: "Fresh companies added every week, so there is always something new to explore.",
  },
  {
    id: 3,
    icon: HeartHandshake,
    title: "Built for Job Seekers",
    description: "Designed to help you discover, track, and get hired, without the noise.",
  },
];

const industries = ["Fintech", "HealthTech", "SaaS", "AI", "EdTech", "E-commerce"];

const About = () => {


    return (
        <section id="about" className=" scroll-mt-4 mx-auto w-full flex flex-col items-center px-4 py-12 bg-background min-h-dvh justify-center">
            <div className=" border border-border px-6 py-2 md:py-2 w-fit shadow-md md:shadow-lg rounded-full bg-background flex justify-center items-center gap-2 mb-8 md:mb-12 mt-4 md:mt-8 ">
                <Sparkles size={12}/>
                <p className="text-xs md:text-sm">About Hiremap</p>
            </div>

            <div className=" flex flex-col items-center justify-center gap-2 mb-2 md:mb-4">
                <h2 className="text-3xl md:text-5xl font-extrabold text-text md:text-shadow-lg text-shadow-md text-center max-w-3xl">
                    We make finding your <span className="text-info">dream company</span> easier. 
                </h2>
            </div>

            <div className=" w-[80%] max-w-2xl text-center py-2 mb-12">
                <p className="text-sm md:text-lg font-medium md:font-semibold text-muted text-center leading-normal">
                    Hiremap was built because you deserve to belong at your dream company. We bring 5,000+ top companies together in one place, so you can explore with confidence, apply with clarity, and find work that truly fits you.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">

                {
                    aboutList.map((about) => (

                        <AboutCard key={about.id} info={about}/>
                    )) 
                }
                
            </div>

            <p className="text-sm text-muted mt-12 mb-4">Explore companies across</p>
            <ul className="flex flex-wrap justify-center gap-2">
                {industries.map((industry) => (
                    <li
                        key={industry}
                        className="border border-border bg-surface text-muted text-sm px-4 py-2 rounded-full"
                    >
                        {industry}
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default About;