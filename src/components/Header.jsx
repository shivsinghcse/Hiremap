import { Link, useNavigate } from "react-router";
import { Heart, LogOut, Menu, User } from "lucide-react";
import { useState } from "react";
import { supabase } from "../lib/supabaseClient";
import toast from "react-hot-toast";
import ToggleTheme from "./ToggleTheme";
const navLinks = [
  {
    id: 101,
    label: "Explore companies",
    path: "/companies",
  },
  //   {
  //     id: 102,
  //     label: "Tools",
  //     path: "/tools",
  //   },
  {
    id: 102,
    label: "Application Tracker",
    path: "/application-tracker",
  },
  //   {
  //     id: 103,
  //     label: "AI Resume Reviewer",
  //     path: "/resume-reviewer",
  //   },
  {
    id: 104,
    label: "Features",
    path: "/#features",
  },
  {
    id: 105,
    label: "About",
    path: "/#about",
  },
  {
    id: 106,
    label: "Contact",
    path: "/#contact",
  },
];

const Header = ({ session, theme, handleToggleTheme }) => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isProfileCardOpen, setIsProfileCardOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast.error(error.message);
      return;
    }

    setIsProfileCardOpen(false);
    setIsDrawerOpen(false);
    toast.success("Logged out successfully");
    navigate("/");
  };

  return (
    <header className="sticky top-0  bg-background shadow-lg z-50 border-b border-border select-none ">
      <nav className="hidden lg:flex justify-around items-center  py-3 w-10/12 mx-auto">
        <div>
          <Link to="/" className="flex items-center gap-2">
            <img
              src="/favicon/favicon.svg"
              alt="hiremap company logo"
              className="w-8 h-8 shadow-lg"
            />
            <p className="text-3xl font-bold">
              Hire<span className="text-info">map</span>
            </p>
          </Link>
        </div>

        <ul className="flex items-center gap-2">
          {navLinks.map(({ id, label, path }) => {
            return (
              <li key={id}>
                <Link
                  to={path}
                  className="text-sm text-text px-1 font-medium hover:text-info transition whitespace-nowrap"
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className=" flex items-center justify-center gap-4">
          <ToggleTheme theme={theme} handleToggleTheme={handleToggleTheme} />
          <Link
            to="/add-to-favourite"
            className="text-info transition active:scale-95"
          >
            <Heart size={20} />
          </Link>
          {session ? (
            <div className="relative">
              <button
                onClick={() => setIsProfileCardOpen(!isProfileCardOpen)}
                className="border border-border text-info rounded-full w-8 h-8 cursor-pointer flex items-center justify-center hover:border-info/60 transition duration-300 ring-2 ring-info/20"
              >
                <User size={20} />
              </button>

              {isProfileCardOpen && (
                <div className="absolute top-9 right-[-200%] w-48 mt-3 px-6 py-4 bg-background border border-border rounded-lg shadow-lg ">
                  <div className="flex justify-start items-center gap-2 px-2">
                    <User size={16} />
                    <p className="text-xs text-text font-medium whitespace-nowrap">
                      {session?.user?.user_metadata?.userName ||
                        session?.user?.email}
                    </p>
                  </div>
                  <hr className="border-border my-3" />
                  <button
                    className="text-xs flex items-center gap-2 px-2 cursor-pointer"
                    onClick={handleLogout}
                  >
                    <LogOut size={16} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className="px-3 py-1 rounded text-sm font-medium border-2 border-info text-info transition active:scale-95"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="px-3 py-1 border-2 border-info rounded text-sm font-medium bg-info text-on-info text-on-primary transition active:scale-95 whitespace-nowrap"
              >
                Get Started
              </Link>
            </>
          )}
        </div>
      </nav>

      <nav className=" relative lg:hidden flex justify-between px-4 items-center shadow-lg py-3 border-b border-border">
        <div>
          <Link to="/" className="flex items-center gap-1">
            <img
              src="/favicon/favicon.svg"
              alt="hiremap company logo"
              className="w-6 h-6 shadow-lg"
            />
            <p className="text-xl font-bold">
              Hire<span className="text-info">map</span>
            </p>
          </Link>
        </div>

        <div className="flex items-center gap-5">
          <ToggleTheme theme={theme} handleToggleTheme={handleToggleTheme} />
          {session && (
            <>
              <button
                onClick={() => setIsProfileCardOpen(!isProfileCardOpen)}
                className="border border-border text-info rounded-full w-8 h-8 cursor-pointer flex items-center justify-center hover:border-info/60 transition duration-300 ring-2 ring-info/20"
              >
                <User size={20} />
              </button>

              {isProfileCardOpen && (
                <div className="absolute top-14 right-0 max-w-xl px-6 py-4 bg-background border border-border rounded-lg shadow-lg ">
                  <div className="flex justify-start items-center gap-2 px-2">
                    <User size={16} />
                    <p className="text-xs text-text font-medium whitespace-nowrap">
                      {session?.user?.user_metadata?.userName ||
                        session?.user?.email}
                    </p>
                  </div>
                  <hr className="border-border my-3" />
                  <button
                    className="flex text-xs items-center gap-2 px-2 cursor-pointer"
                    onClick={handleLogout}
                  >
                    <LogOut size={16} />
                    Logout
                  </button>
                </div>
              )}
            </>
          )}

          <button
            onClick={() => setIsDrawerOpen(!isDrawerOpen)}
            className="border-2 border-info text-info rounded-md p-1 active:scale-95 transition"
          >
            <Menu size={20} />
          </button>
        </div>
      </nav>

      <div
        className={`lg:hidden bg-background w-full h-[92vh] pb-6 px-6 py-4 fixed top-15 right-0 flex flex-col justify-between transition-transform duration-300 ${isDrawerOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <ul className="flex flex-col justify-center items-start gap-1">
          {navLinks.map(({ id, label, path }) => {
            return (
              <li key={id} className="w-full">
                <Link
                  to={path}
                  onClick={() => setIsDrawerOpen(false)}
                  className="text-sm text-text px-4 font-medium hover:text-info transition  border-b border-border block py-2 whitespace-nowrap"
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div>
          {!session && (
            <div className="w-full  flex items-center justify-center gap-6 p-6 ">
              <Link
                to="/login"
                onClick={() => setIsDrawerOpen(false)}
                className="px-6 py-1.5 rounded text-sm font-medium border-2 border-info text-info"
              >
                Login
              </Link>
              <Link
                to="/signup"
                onClick={() => setIsDrawerOpen(false)}
                className="px-6 py-2 rounded text-sm whitespace-nowrap font-medium bg-info text-on-primary "
              >
                Get started
              </Link>
            </div>
          )}
          <Link
            to="/add-to-favourite"
            onClick={() => setIsDrawerOpen(false)}
            className="text-sm text-info flex justify-center items-center gap-2 py-2 mb-6 rounded-md border-2 border-info  px-6 "
          >
            <Heart size={16}/>
            Favourite
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
