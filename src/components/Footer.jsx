import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="border-t shadow-lg shadow-black/50 border-border bg-surface">
      <div className="mx-auto w-full max-w-7xl px-4 py-12 grid gap-10 md:grid-cols-3">
        
        <div className="flex flex-col justify-start gap-6">
            <Link to={'/'} className="flex items-center gap-2">
                <img src="/favicon/favicon.svg" alt="hiremap logo" className="w-8 md:w-12 h-8 md:h-12 shadow-lg"/>
                <p className="text-3xl md:text-5xl font-bold">Hire<span className="text-info">map</span></p>
            </Link>
            <p className="text-muted w-full max-w-xs">Search and explore <span className="text-text font-semibold">5,000+</span> top startup companies and find your dream company.</p>
            <div className="flex items-center gap-4">
                <a href='https://www.x.com' target="_blank" rel="noreferrer" aria-label="x-icon" className="border border-border  p-3 rounded-full bg-surface drop-shadow-2xl">
                    <i className="ri-twitter-x-line"></i>
                </a>
                <a href='https://www.linkedin.com' target="_blank" rel="noreferrer" aria-label="linkedin icon" className="border border-border p-3 rounded-full bg-surface drop-shadow-2xl">
                    <i className="ri-linkedin-line"></i>
                </a>
                <a href='https://www.instagram.com' target="_blank" rel="noreferrer" aria-label="instagram-icon" className="border border-border p-3 rounded-full bg-surface drop-shadow-2xl">
                    <i className="ri-instagram-line"></i>
                </a>
                <a href='https://www.github.com' target="_blank" rel="noreferrer" aria-label="github-icon" className="border border-border p-3 rounded-full bg-surface drop-shadow-2xl">
                    <i className="ri-github-line"></i>
                </a>
            </div>
        </div>


        <div className="flex flex-col gap-6 justify-start">
            <h3 className="text-2xl font-semibold">Product</h3>
            <ul className="space-y-3 text-muted">
                <li><Link to={'/companies'} className="hover:text-info transition">Companies</Link></li>
                <li><Link to={'/application-tracker'} className="hover:text-info transition">Application Tracker</Link></li>
                <li><Link to={'/resume-reviewer'} className="hover:text-info transition">AI Resume Reviewer</Link></li>
                <li><Link to={'/add-to-favourite'} className="hover:text-info transition">Favourites </Link></li>
            </ul>
        </div>


        <div className="flex flex-col gap-6 justify-start">
            <h3 className="text-2xl font-semibold">Company</h3>
            <ul className="space-y-3 text-muted">
                <li><Link to={'/#features'} className="hover:text-info transition">Features </Link></li>
                <li><Link to={'/#about'} className="hover:text-info transition">About </Link></li>
                <li><Link to={'/#contact'} className="hover:text-info transition">Contact </Link></li>
                <li><Link to={'/careers'} className="hover:text-info transition">Careers</Link></li>
            </ul>
        </div>

      </div>


      <div className="max-w-7xl px-4 py-6 mx-auto">
        <div className="flex flex-col items-center gap-4 md:flex-row md:justify-between">
            <p className="text-xs md:text-sm">&copy; {new Date().getFullYear()} <span className="text-text font-medium">Hiremap</span>. All rights reserved.</p>
            <ul className="flex items-center gap-4 text-xs md:text-sm">
            <li>
                <Link to={"/privacy-policy"}>Privacy Policy</Link>
            </li>
            <li aria-hidden="true" className="text-muted">
                |
            </li>
            <li>
                <Link to={"/terms-of-service"}>Terms of Service</Link>
            </li>
            <li aria-hidden="true" className="text-muted">
                |
            </li>
            <li><Link to={"/cookie-policy"}>Cookie Policy</Link></li>
            </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
