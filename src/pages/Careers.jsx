import { useState } from "react";
import { Link } from "react-router";
import {
  BriefcaseBusiness,
  Search,
  MapPin,
  Clock,
  ArrowRight,
  ClipboardList,
} from "lucide-react";

const openings = [
  // Jab opening aaye, yahan add karna:
  // {
  //   id: 1,
  //   title: "Frontend Developer",
  //   company: "Hiremap",
  //   location: "Remote",
  //   type: "Full-time",
  //   postedOn: "2026-12-30",
  // },
];

const categories = [
  "All",
  "Engineering",
  "Design",
  "Product",
  "Data",
  "Marketing",
  "Sales",
];

const Careers = () => {
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredOpenings = openings.filter((opening) => {
    const matchesSearch =
      opening.title.toLowerCase().includes(searchText.toLowerCase()) ||
      opening.company.toLowerCase().includes(searchText.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || opening.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="p-4 sm:p-6 lg:p-8 w-full max-w-7xl mx-auto">
      {/* Hero */}
      <div className="flex flex-col items-center text-center gap-4 py-8 sm:py-12">
        <span className="border border-info/30 bg-info/10 text-info text-xs sm:text-sm font-semibold px-3 py-1 rounded-full">
          Careers at Hiremap
        </span>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold lg:font-bold text-text text-shadow-lg max-w-3xl">
          Build the place where people find work they love
        </h1>

        <p className="text-sm sm:text-base font-medium text-muted max-w-2xl">
          We are a small team building Hiremap. When we hire, the opening will
          show up here first.
        </p>

        {/* Search */}
        <div className="mt-4 w-full max-w-xl flex items-center gap-2 border border-border bg-background rounded-xl px-4 py-1 focus-within:border-info transition">
          <Search size={18} className="text-muted shrink-0" />
          <input
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Search openings..."
            className="w-full py-2.5 bg-transparent focus:outline-none text-text placeholder:text-muted"
          />
        </div>

        {/* Categories */}
        <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto max-w-full pb-1 px-1">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`${
                selectedCategory === category
                  ? "bg-info text-on-primary border border-info"
                  : "border border-border bg-surface text-muted"
              } shrink-0 whitespace-nowrap px-3 py-2 rounded-md font-medium text-sm cursor-pointer active:scale-98 transition`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Openings */}
      {filteredOpenings.length === 0 ? (
        <div className="border border-border rounded-xl shadow-lg py-16 px-6 flex flex-col items-center text-center gap-3">
          <div className="w-14 h-14 rounded-full bg-info/10 text-info flex items-center justify-center">
            <BriefcaseBusiness size={26} />
          </div>

          <h2 className="text-xl sm:text-2xl font-semibold text-text">
            No openings right now
          </h2>

          <p className="text-sm sm:text-base text-muted max-w-md">
            We are not hiring at the moment. Meanwhile, explore 5,000+ top
            companies and track your applications in one place.
          </p>

          <div className="mt-4 flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <Link
              to="/companies"
              className="border-2 border-info bg-info text-on-primary font-semibold px-5 py-2.5 rounded-lg flex items-center justify-center gap-2 active:scale-98 transition"
            >
              Explore Companies <ArrowRight size={16} />
            </Link>

            <Link
              to="/application-tracker"
              className="border-2 border-info bg-background text-info font-semibold px-5 py-2.5 rounded-lg flex items-center justify-center gap-2 active:scale-98 transition"
            >
              <ClipboardList size={16} /> Open Tracker
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredOpenings.map((opening) => (
            <div
              key={opening.id}
              className="border border-border rounded-xl p-5 shadow-lg flex flex-col gap-3"
            >
              <h3 className="text-lg font-semibold text-text">
                {opening.title}
              </h3>
              <p className="text-sm font-medium text-muted">
                {opening.company}
              </p>

              <div className="flex flex-wrap gap-2 text-xs font-medium text-muted">
                <span className="flex items-center gap-1 border border-border rounded-full px-2.5 py-1">
                  <MapPin size={12} /> {opening.location}
                </span>
                <span className="flex items-center gap-1 border border-border rounded-full px-2.5 py-1">
                  <Clock size={12} /> {opening.type}
                </span>
              </div>

              <button className="mt-auto border-2 border-info bg-info text-on-primary font-semibold px-4 py-2 rounded-lg cursor-pointer active:scale-98 transition">
                Apply
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Careers;