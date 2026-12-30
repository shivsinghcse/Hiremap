import NotLoggedIn from "../components/NotLoggedIn";
import EmptyState from "../components/EmptyState";
import {
  BadgeCheck,
  BriefcaseBusiness,
  ChartPie,
  ClipboardList,
  Download,
  Plus,
  Users,
} from "lucide-react";
import { useState, useEffect } from "react";
import StatsCard from "../components/StatsCard";
import toast from "react-hot-toast";
import { supabase } from "../lib/supabaseClient";
import ApplicationFormDrawer from "../components/ApplicationFormDrawer";
import ApplicationTrackerShimmer from "../components/ApplicationTrackerShimmer"

const ApplicationTracker = ({ session }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [selectedTab, setSelectedTab] = useState("All");
  const [openForm, setOpenForm] = useState(false);
  const [applicationFormData, setApplicationFormData] =
    useState(getInitialFormData);
  const [searchText, setSearchText] = useState("");
  const [applicationList, setApplicationList] = useState([]);
  const [statusList, setStatusList] = useState([]);
  const [sortBy, setSortBy] = useState("Recent");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  const pageSize = 10;
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;
  const totalPages = Math.ceil(totalCount / pageSize);

  const handleSearchText = (e) => {
    setSearchText(e.target.value);
    setPage(1);
  };

  const handleFormChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    setApplicationFormData({
      ...applicationFormData,
      [name]: value,
    });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    const { error } = await supabase.from("applications").insert({
      company_name: applicationFormData.companyName.trim(),
      role: applicationFormData.role.trim(),
      work_type: applicationFormData.workType || null,
      work_mode: applicationFormData.workMode || null,
      location: applicationFormData.location.trim() || null,
      date_applied: applicationFormData.dateApplied,
      poc: applicationFormData.poc.trim() || null,
      poc_details: applicationFormData.pocDetails.trim() || null,
      status: applicationFormData.status,
      note: applicationFormData.note.trim() || null,
    });

    if (error) {
      toast.error(error.message);
      return;
    }

    setApplicationFormData(getInitialFormData());

    await fetchApplicationsList();
    await fetchStatusList();
    toast.success("Application added");
    setOpenForm(false);
  };

  useEffect(() => {
    // later -> combine both using Promise.all()

    if (!session) {
      return;
    }

    fetchStatusList();
  }, [session]);

  useEffect(() => {
    if (!session) {
      return;
    }

    fetchApplicationsList();
  }, [session, selectedTab, sortBy, debouncedSearch, page]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchText.trim());
    }, 400);

    return () => clearTimeout(timer);
  }, [searchText]);

  // later both fetchApplicationsList and fetchStatusList should be one function fetchTrackerData and use Promise.all()

  const fetchApplicationsList = async () => {
    let query = supabase.from("applications").select("*", { count: "exact" });

    if (sortBy === "Recent") {
      query = query
        .order("date_applied", { ascending: false })
        .order("created_at", { ascending: false });
    } else if (sortBy === "Oldest") {
      query = query
        .order("date_applied", { ascending: true })
        .order("created_at", { ascending: true });
    } else {
      query = query
        .order("company_name", { ascending: true })
        .order("date_applied", { ascending: false });
    }

    if (selectedTab !== "All") {
      query = query.eq("status", selectedTab);
    }

    if (debouncedSearch) {
      query = query.or(
        `company_name.ilike.%${debouncedSearch}%,role.ilike.%${debouncedSearch}%`,
      );
    }

    const { data, error, count } = await query.range(from, to);

    if (error) {
      toast.error(error.message);
      return;
    }

    setApplicationList(data);
    setTotalCount(count);
  };

  const fetchStatusList = async () => {
    const { data, error } = await supabase
      .from("applications")
      .select("status");

    setIsLoading(false);

    if (error) {
      toast.error(error.message);
      return;
    }

    setStatusList(data);
  };

  function getInitialFormData() {
    return {
      companyName: "",
      role: "",
      workType: "",
      workMode: "",
      location: "",
      dateApplied: new Date().toLocaleDateString("en-CA"),
      poc: "",
      pocDetails: "",
      status: "Applied",
      note: "",
    };
  }

  const all = statusList.length;
  const hasData = all > 0;

  const {
    Applied: applied = 0,
    Interview: interview = 0,
    Offer: offer = 0,
    Rejected: rejected = 0,
    "No Response": noResponse = 0,
  } = statusList.reduce((acc, { status }) => {
    acc[status] = (acc[status] || 0) + 1;
    return acc;
  }, {});

  const responseRate =
    Math.round(((interview + offer + rejected) / all) * 100) || 0;

  const tabs = [
    { label: "All", count: all },
    { label: "Applied", count: applied },
    { label: "No Response", count: noResponse },
    { label: "Interview", count: interview },
    { label: "Offer", count: offer },
    { label: "Rejected", count: rejected },
  ];

  if (!session) {
    return (
      <NotLoggedIn
        title={"Login to see your application tracker"}
        description={
          "Your job applications are linked to your account. Login to add, track and manage them."
        }
      />
    );
  }

  if (isLoading) {
    return (
      <ApplicationTrackerShimmer />
    );
  }

  if (!hasData) {
    return (
      <>
        <EmptyState
          icon={ClipboardList}
          title="You haven't added any applications yet"
          description="Your application tracker is empty. Add your first application and track it from Applied to Offer."
          onAction={()=>setOpenForm(true)}
          buttonLabel={'Add Application'}
        />
        <ApplicationFormDrawer
          isOpen={openForm}
          onClose={() => setOpenForm(false)}
          formData={applicationFormData}
          onChange={handleFormChange}
          onSubmit={handleFormSubmit}
          title="Add Application"
          submitLabel="Add"
        />
      </>
    );
  }

  return (
    <>
      <div className="p-8 w-full max-w-7xl mx-auto">
        <div className="flex justify-between">
          <div className="flex flex-col gap-4">
            <h1 className="text-3xl md:text-5xl font-semibold md:font-bold text-text text-shadow-lg">
              Application Tracker
            </h1>
            <p className="text-sm md:text-base font-medium text-muted">
              Keep track of every application, interview and offer across top
              companies - all in one place.
            </p>
          </div>
          <div className="flex gap-4 items-center">
            <button className="border-2 border-info flex items-center justify-center gap-2 px-5 py-2 rounded-lg bg-background text-base text-info font-semibold cursor-pointer active:scale-98 transition">
              <Download size={16} /> Export
            </button>
            <button
              onClick={() => setOpenForm(true)}
              className="border-2 border-info flex items-center justify-center gap-2 px-5 py-2 rounded-lg bg-info text-base text-on-primary font-semibold cursor-pointer active:scale-98 transition"
            >
              <Plus size={16} /> Add Application
            </button>
          </div>
        </div>

        <div className="my-8 w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 place-items-center gap-8">
          <StatsCard
            icon={BriefcaseBusiness}
            label="Total Applications"
            value={all}
            color="info"
          />
          <StatsCard
            icon={Users}
            label="Interviews"
            value={interview}
            color="primary"
          />
          <StatsCard
            icon={BadgeCheck}
            label="Offers"
            value={offer}
            color="success"
          />
          <StatsCard
            icon={ChartPie}
            label="Response Rate"
            value={`${responseRate}%`}
            color="accent"
          />
        </div>

        <div className="my-8 w-full max-w-7xl mx-auto border border-border py-6 shadow-lg rounded-xl">
          <div className="flex justify-between gap-4 items-center px-6">
            <div className="flex items-center gap-3">
              {tabs.map(({ label, count }) => {
                return (
                  <button
                    onClick={() => {
                      setSelectedTab(label);
                      setPage(1);
                    }}
                    key={label}
                    className={`${selectedTab === label ? "bg-info text-on-primary ring-2 ring-info/10 border border-info" : " border border-border bg-surface text-muted"}   flex items-center justify-center gap-2 leading-none  cursor-pointer px-3 py-2 rounded-md font-medium `}
                  >
                    {label}{" "}
                    <span
                      className={`px-2 py-0.5 text-xs rounded-full ${selectedTab === label ? "bg-white/20" : "bg-gray-600/20"}`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="flex items-center gap-4">
              <input
                type="text"
                name="searchText"
                value={searchText}
                onChange={handleSearchText}
                placeholder="Search companies or role..."
                className="border border-border px-4 py-2 rounded-lg focus:outline-none focus:border-info text-text placeholder:text-muted bg-background"
              />
              <div className="flex items-center gap-2">
                <label htmlFor="sortBy" className="font-medium text-sm">
                  Sort:
                </label>
                <select
                  onChange={(e) => {
                    setSortBy(e.target.value);
                    setPage(1);
                  }}
                  value={sortBy}
                  name="sortBy"
                  id="sortBy"
                  className="border border-border w-full px-4 py-3 rounded-lg focus:outline-none focus:border-info text-muted placeholder:text-muted bg-background"
                >
                  <option value="Recent">Recent</option>
                  <option value="Oldest">Oldest</option>
                  <option value="A-Z">A-Z</option>
                </select>
              </div>
            </div>
          </div>

          <table className="w-full border my-4 rounded">
            <thead>
              <tr className="text-left border-b border-border ">
                <th className="px-6 py-2">Company</th>
                <th className="px-6 py-2">Role</th>
                <th className="px-6 py-2">Work Type</th>
                <th className="px-6 py-2">Location</th>
                <th className="px-6 py-2">Date Applied</th>
                <th className="px-6 py-2">Status</th>
                <th className="px-6 py-2">POC</th>
              </tr>
            </thead>
            <tbody>
              {applicationList.map(
                ({
                  id,
                  company_name,
                  role,
                  work_type,
                  location,
                  date_applied,
                  status,
                  poc,
                }) => (
                  <tr key={id} className="text-left border-b border-border ">
                    <td className="px-6 py-3">{company_name}</td>
                    <td className="px-6 py-3">{role}</td>
                    <td className="px-6 py-3">{work_type}</td>
                    <td className="px-6 py-3">{location}</td>
                    <td className="px-6 py-3">{date_applied}</td>
                    <td className="px-6 py-3">{status}</td>
                    <td className="px-6 py-3">{poc}</td>
                  </tr>
                ),
              )}
            </tbody>
            <tfoot>
              <tr className="">
                <td
                  colSpan={4}
                  className="text-left px-4 py-2 text-sm text-muted font-medium"
                >
                  Showing {from + 1} - {Math.min(to + 1, totalCount)} of{" "}
                  {totalCount}
                  applications
                </td>
                <td
                  colSpan={4}
                  className="text-right px-4 py-2 font-medium space-x-4"
                >
                  <button
                    onClick={() => setPage((prev) => prev - 1)}
                    className={`${page <= 1 ? "bg-background text-text cursor-not-allowed" : "bg-info text-on-primary cursor-pointer"} border border-border py-1 px-4 rounded-lg  active:scale-98`}
                    disabled={page <= 1}
                  >
                    Previous
                  </button>
                  <button className="border border-border py-1 px-4 rounded-lg cursor-pointer active:scale-98">
                    {page}
                  </button>
                  <button
                    onClick={() => setPage((prev) => prev + 1)}
                    className={`${page >= totalPages ? "bg-background text-text cursor-not-allowed" : "bg-info text-on-primary cursor-pointer"} border border-border py-1 px-4 rounded-lg  active:scale-98`}
                    disabled={page >= totalPages}
                  >
                    Next
                  </button>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        <ApplicationFormDrawer
          isOpen={openForm}
          onClose={() => setOpenForm(false)}
          formData={applicationFormData}
          onChange={handleFormChange}
          onSubmit={handleFormSubmit}
          title="Add Application"
          submitLabel="Add"
        />
      </div>
    </>
  );
};

export default ApplicationTracker;
