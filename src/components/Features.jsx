import { Building2, ClipboardList, Sparkles, Heart } from "lucide-react";
import FeatureCard from "./FeatureCard";

const featuresList = [
    {
        id: 1,
        icon: Building2,
        title: "Explore 5,000+ Companies",
        description: "Search and discover top startups to find the team and mission that fit you.",
        path: '/companies',
    },
    {
        id: 2,
        icon: ClipboardList,
        title: "Application Tracker",
        description: "Keep every application organized, from applied to interview to offer.",
        path: '/application-tracker',
    },
    {
        id: 3,
        icon: Sparkles,
        title: "AI Resume Reviewer",
        description: "Get instant AI feedback to improve your resume and stand out.",
        path: '/resume-reviewer',
    },
    {
        id: 4,
        icon: Heart,
        title: "Save Favourite Companies",
        description: "Bookmark startups you love and revisit them anytime.",
        path: '/add-to-favourite'
    },
    ];

const Features = () => {


    return (
        <section id="features" className="scroll-mt-4 mx-auto bg-surface w-full flex flex-col items-center px-4 pt-12 pb-24 min-h-dvh justify-center">
            <div className=" border border-border px-6 py-2 md:py-2 w-fit shadow-md md:shadow-lg rounded-full bg-background flex justify-center items-center gap-2 mb-8 md:mb-12 mt-4 md:mt-8 ">
                <Sparkles size={12}/>
                <p className="text-xs md:text-sm">Features</p>
            </div>

            <div className=" flex flex-col items-center justify-center gap-2 mb-2 md:mb-4">
                <h2 className="text-3xl md:text-5xl font-extrabold text-text md:text-shadow-lg text-shadow-md text-center max-w-3xl">
                    Everything you need to find your <span className="text-info">right company.</span> 
                </h2>
            </div>

            <div className=" w-[80%] max-w-xl text-center py-2 mb-12">
                <p className="text-sm md:text-lg font-medium md:font-semibold text-muted text-center leading-normal">
                    Powerful tools to discover, track, and get hired at the companies you love - all in one place.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-7xl">

                {
                    featuresList.map((feature) => (

                        <FeatureCard key={feature.id} info={feature}/>
                    )) 
                }
                
            </div>
        </section>
    )
}

export default Features;