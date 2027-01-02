import { Link } from "react-router";

const socialIcons = [
  {
    id: 1,
    icon: "twitter-x",
    path: "https://www.x.com",
  },
  {
    id: 2,
    icon: "linkedin",
    path: "https://www.linkedin.com",
  },
  {
    id: 3,
    icon: "instagram",
    path: "https://www.instagram.com",
  },
  {
    id: 4,
    icon: "github",
    path: "https://www.github.com",
  },
];

const Footer = () => {
  return (
    <footer className="border shadow-xs shadow-black/50 border-border w-full bg-surface">
      <div className="mx-auto w-10/12 px-4 py-8 grid gap-10 md:grid-cols-3">
        <div className="flex flex-col justify-start gap-4">
          <Link to={"/"} className="flex items-center gap-2 select-none">
            <img
              src="/favicon/favicon.svg"
              alt="hiremap logo"
              className="w-8 h-8 shadow-lg"
            />
            <p className="text-3xl font-bold">
              Hire<span className="text-info">map</span>
            </p>
          </Link>
          <p className="text-muted text-xs w-full max-w-xs">
            Search and explore{" "}
            <span className="text-text font-semibold">5,000+</span> top startup
            companies and find your dream company.
          </p>
          <div className="flex items-center gap-4">
            {socialIcons.map(({ id, icon, path }) => (
              <a
                key={id}
                href={path}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit our ${icon} profile`}
                className="flex h-9 w-9 items-center justify-center rounded-full  border border-border bg-surface text-muted transition-all duration-200 hover:border-info hover:bg-info/10 hover:text-info focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-info"
              >
                <i className={`ri-${icon}-line`}></i>
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4 justify-start">
          <h3 className="text-lg font-semibold">Product</h3>
          <ul className="space-y-2 text-muted select-none">
            <li>
              <Link
                to={"/companies"}
                className="text-xs hover:text-info transition"
              >
                Companies
              </Link>
            </li>
            <li>
              <Link
                to={"/application-tracker"}
                className="text-xs hover:text-info transition"
              >
                Application Tracker
              </Link>
            </li>
            <li>
              <Link
                to={"/resume-reviewer"}
                className="text-xs hover:text-info transition"
              >
                AI Resume Reviewer
              </Link>
            </li>
            <li>
              <Link
                to={"/add-to-favourite"}
                className="text-xs hover:text-info transition"
              >
                Favourites{" "}
              </Link>
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-4 justify-start">
          <h3 className="text-lg font-semibold">Company</h3>
          <ul className="space-y-2 text-muted select-none">
            <li>
              <Link
                to={"/#features"}
                className="text-xs hover:text-info transition"
              >
                Features{" "}
              </Link>
            </li>
            <li>
              <Link
                to={"/#about"}
                className="text-xs hover:text-info transition"
              >
                About{" "}
              </Link>
            </li>
            <li>
              <Link
                to={"/#contact"}
                className="text-xs hover:text-info transition"
              >
                Contact{" "}
              </Link>
            </li>
            <li>
              <Link
                to={"/careers"}
                className="text-xs hover:text-info transition"
              >
                Careers
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="md:w-10/12 px-4 py-4 mx-auto border-t border-border">
        <div className="flex flex-col items-center gap-3 md:flex-row md:justify-between">
          <p className="text-xs md:text-xs">
            &copy; {new Date().getFullYear()}{" "}
            <span className="text-text font-medium">Hiremap</span>. All rights
            reserved.
          </p>
          <ul className="flex items-center gap-1 md:gap-2 text-xs select-none whitespace-nowrap ">
            <li>
              <Link to={"/privacy-policy"} className="text-muted transition-colors hover:text-info">Privacy Policy</Link>
            </li>
            <li aria-hidden="true" className="text-muted ">
              |
            </li>
            <li>
              <Link to={"/terms-of-service"} className="text-muted transition-colors hover:text-info">Terms of Service</Link>
            </li>
            <li aria-hidden="true" className="text-muted">
              |
            </li>
            <li>
              <Link to={"/cookie-policy"}  className="text-muted transition-colors hover:text-info">Cookie Policy</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
