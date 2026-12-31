import NotLoggedIn from "../components/NotLoggedIn";
import EmptyState from "../components/EmptyState";
import {
  BadgeCheck,
  BriefcaseBusiness,
  ChartPie,
  ClipboardList,
  Download,
  Pencil,
  Plus,
  Trash,
  Users,
} from "lucide-react";
import { useState, useEffect } from "react";
import StatsCard from "../components/StatsCard";
import toast from "react-hot-toast";
import { supabase } from "../lib/supabaseClient";
import ApplicationFormDrawer from "../components/ApplicationFormDrawer";
import ApplicationTrackerShimmer from "../components/ApplicationTrackerShimmer";
import ConfirmModal from "../components/ConfirmModal";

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
  const [editingId, setEditingId] = useState(null);
  const [applicationToDelete, setApplicationToDelete] = useState(null);
  const [isExporting, setIsExporting] = useState(false);

  const pageSize = 10;
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  const totalPages = Math.ceil(totalCount / pageSize);

  const getPageNumbers = () => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    if (page <= 4) {
      return [1, 2, 3, 4, 5, "...", totalPages];
    }

    if (page >= totalPages - 3) {
      return [
        1,
        "...",
        totalPages - 4,
        totalPages - 3,
        totalPages - 2,
        totalPages - 1,
        totalPages,
      ];
    }

    return [1, "...", page - 1, page, page + 1, "...", totalPages];
  };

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

    const payload = {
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
    };

    const query = editingId
      ? supabase.from("applications").update(payload).eq("id", editingId)
      : supabase.from("applications").insert(payload);

    const { error } = await query;

    if (error) {
      toast.error(error.message);
      return;
    }

    await fetchApplicationsList();
    await fetchStatusList();
    toast.success(`${editingId ? "Application updated" : "Application added"}`);
    handleCloseForm();
  };

  const handleCloseForm = () => {
    setEditingId(null);
    setApplicationFormData(getInitialFormData());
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

  const handleEdit = (application) => {
    setEditingId(application.id);
    setApplicationFormData({
      companyName: application.company_name,
      role: application.role,
      workType: application.work_type || "",
      workMode: application.work_mode || "",
      location: application.location || "",
      dateApplied: application.date_applied,
      poc: application.poc || "",
      pocDetails: application.poc_details || "",
      status: application.status,
      note: application.note || "",
    });

    setOpenForm(true);
  };

  const handleDelete = async () => {
    if (!applicationToDelete) return;

    const { error } = await supabase
      .from("applications")
      .delete()
      .eq("id", applicationToDelete.id);

    if (error) {
      toast.error(error.message);
      return;
    }

    toast.success("Application deleted");
    setApplicationToDelete(null);

    if (applicationList.length === 1 && page > 1) {
      setPage(page - 1);
    } else {
      await fetchApplicationsList();
    }
    await fetchStatusList();
  };

  const handleStatusChange = async (id, newStatus) => {
    const { error } = await supabase
      .from("applications")
      .update({ status: newStatus })
      .eq("id", id);

    if (error) {
      toast.error(error.message);
      return;
    }

    const willLeaveList = selectedTab !== "All" && newStatus !== selectedTab;

    if (willLeaveList && applicationList.length === 1 && page > 1) {
      setPage(page - 1);
    } else {
      await fetchApplicationsList();
    }
    await fetchStatusList();
  };

  const formatDate = (dateString) => {
    return new Date(`${dateString}T00:00:00`).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const handleExport = async () => {
    if (isExporting) return;
    setIsExporting(true);

    try {
      const { data, error } = await supabase
        .from("applications")
        .select("*")
        .order("date_applied", { ascending: false });

      if (error) {
        toast.error(error.message);
        return;
      }

      if (!data || data.length === 0) {
        toast.error("No applications to export");
        return;
      }

      const headers = [
        "Company",
        "Role",
        "Work Type",
        "Work Mode",
        "Location",
        "Date Applied",
        "Status",
        "POC",
        "POC Details",
        "Note",
      ];

      const escapeCsv = (value) => {
        const text = value === null || value === undefined ? "" : String(value);
        return `"${text.replaceAll('"', '""')}"`;
      };

      const rows = data.map((application) =>
        [
          application.company_name,
          application.role,
          application.work_type,
          application.work_mode,
          application.location,
          application.date_applied,
          application.status,
          application.poc,
          application.poc_details,
          application.note,
        ]
          .map(escapeCsv)
          .join(","),
      );

      const csv = [headers.map(escapeCsv).join(","), ...rows].join("\n");

      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = "hiremap-applications.csv";
      link.click();

      URL.revokeObjectURL(url);
      toast.success("Applications exported");
    } finally {
      setIsExporting(false);
    }
  };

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

  const statusStyles = {
    Applied: "bg-info/10 text-info border-info/30",
    "No Response": "bg-muted/10 text-muted border-muted/30",
    Interview: "bg-primary/10 text-primary border-primary/30",
    Offer: "bg-success/10 text-success border-success/30",
    Rejected: "bg-danger/10 text-danger border-danger/30",
  };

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
    return <ApplicationTrackerShimmer />;
  }

  if (!hasData) {
    return (
      <>
        <EmptyState
          icon={ClipboardList}
          title="You haven't added any applications yet"
          description="Your application tracker is empty. Add your first application and track it from Applied to Offer."
          onAction={() => setOpenForm(true)}
          buttonLabel={"Add Application"}
        />
        <ApplicationFormDrawer
          isOpen={openForm}
          onClose={handleCloseForm}
          formData={applicationFormData}
          onChange={handleFormChange}
          onSubmit={handleFormSubmit}
          title={editingId ? "Edit Application" : "Add Application"}
          submitLabel={editingId ? "Save" : "Add"}
        />
      </>
    );
  }

  return (
    <>
      <div className="p-4 sm:p-6 lg:p-8 w-full md:max-w-[80%] mx-auto">
        {/* Header */}
        <div className="flex flex-col gap-6 md:flex-row md:justify-between md:items-start">
          <div className="flex flex-col gap-3 sm:gap-4">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold lg:font-bold text-text text-shadow-lg">
              Application Tracker
            </h1>
            <p className="text-sm sm:text-base font-medium text-muted max-w-xl">
              Keep track of every application, interview and offer across top
              companies - all in one place.
            </p>
          </div>
          <div className="flex gap-3 sm:gap-4 items-center shrink-0">
            <button
              onClick={handleExport}
              disabled={isExporting}
              className="flex-1 sm:flex-none border-2 border-info flex items-center justify-center gap-2 px-4 sm:px-5 py-2 rounded-lg bg-background text-sm sm:text-base text-info font-semibold cursor-pointer active:scale-98 transition whitespace-nowrap disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <Download size={16} /> {isExporting ? "Exporting..." : "Export"}
            </button>
            <button
              onClick={() => setOpenForm(true)}
              className="flex-1 sm:flex-none border-2 border-info flex items-center justify-center gap-2 px-4 sm:px-5 py-2 rounded-lg bg-info text-sm sm:text-base text-on-primary font-semibold cursor-pointer active:scale-98 transition whitespace-nowrap"
            >
              <Plus size={16} /> Add Application
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="my-6 sm:my-8 w-full grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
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

        {/* Table card */}
        <div className="my-6 sm:my-8 w-full border border-border py-4 sm:py-6 shadow-lg rounded-xl overflow-hidden">
          {/* Tabs + Search + Sort */}
          <div className="flex flex-col gap-4 px-4 sm:px-6 xl:flex-row xl:justify-between xl:items-center">
            <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0">
              {tabs.map(({ label, count }) => {
                return (
                  <button
                    onClick={() => {
                      setSelectedTab(label);
                      setPage(1);
                    }}
                    key={label}
                    className={`${
                      selectedTab === label
                        ? "bg-info text-on-primary ring-2 ring-info/10 border border-info"
                        : "border border-border bg-surface text-muted"
                    } shrink-0 whitespace-nowrap flex items-center justify-center gap-2 leading-none cursor-pointer px-3 py-2 rounded-md font-medium text-sm sm:text-base`}
                  >
                    {label}{" "}
                    <span
                      className={`px-2 py-0.5 text-xs rounded-full ${
                        selectedTab === label ? "bg-white/20" : "bg-gray-600/20"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <input
                type="text"
                name="searchText"
                value={searchText}
                onChange={handleSearchText}
                placeholder="Search companies or role..."
                className="w-full sm:w-64 border border-border px-4 py-2.5 rounded-lg focus:outline-none focus:border-info text-text placeholder:text-muted bg-background"
              />
              <div className="flex items-center gap-2">
                <label
                  htmlFor="sortBy"
                  className="font-medium text-sm shrink-0"
                >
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
                  className="flex-1 sm:flex-none border border-border px-4 py-2.5 rounded-lg focus:outline-none focus:border-info text-muted bg-background cursor-pointer"
                >
                  <option value="Recent">Recent</option>
                  <option value="Oldest">Oldest</option>
                  <option value="A-Z">A-Z</option>
                </select>
              </div>
            </div>
          </div>

          {/* Table: page nahi hilega, table side me scroll hogi */}
          <div className="overflow-x-auto mt-4">
            <table className="w-full min-w-[960px] border-y border-border">
              <thead>
                <tr className="text-left border-b border-border">
                  <th className="px-4 lg:px-6 py-3 whitespace-nowrap">
                    Company
                  </th>
                  <th className="px-4 lg:px-6 py-3 whitespace-nowrap">Role</th>
                  <th className="px-4 lg:px-6 py-3 whitespace-nowrap">
                    Work Type
                  </th>
                  <th className="px-4 lg:px-6 py-3 whitespace-nowrap">
                    Location
                  </th>
                  <th className="px-4 lg:px-6 py-3 whitespace-nowrap">
                    Date Applied
                  </th>
                  <th className="px-4 lg:px-6 py-3 whitespace-nowrap">
                    Status
                  </th>
                  <th className="px-4 lg:px-6 py-3 whitespace-nowrap">POC</th>
                  <th className="px-4 lg:px-6 py-3 whitespace-nowrap">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {applicationList.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-6 py-12 text-center">
                      <p className="font-medium">
                        {debouncedSearch
                          ? `No applications match "${debouncedSearch}"`
                          : `No ${selectedTab} applications yet`}
                      </p>
                      <p className="mt-1 text-sm text-muted">
                        {debouncedSearch
                          ? "Try a different company or role name."
                          : "Applications with this status will appear here."}
                      </p>
                      {debouncedSearch && (
                        <button
                          onClick={() => setSearchText("")}
                          className="mt-4 border border-border px-4 py-2 rounded-lg font-medium cursor-pointer active:scale-98 transition"
                        >
                          Clear search
                        </button>
                      )}
                    </td>
                  </tr>
                ) : (
                  applicationList.map((application) => (
                    <tr
                      key={application.id}
                      className="text-left border-b border-border"
                    >
                      <td className="px-4 lg:px-6 py-3 font-medium">
                        {application.company_name}
                      </td>
                      <td className="px-4 lg:px-6 py-3">{application.role}</td>
                      <td className="px-4 lg:px-6 py-3 whitespace-nowrap">
                        {application.work_type || (
                          <span className="text-muted">—</span>
                        )}
                      </td>
                      <td className="px-4 lg:px-6 py-3">
                        {application.location || (
                          <span className="text-muted">—</span>
                        )}
                      </td>
                      <td className="px-4 lg:px-6 py-3 whitespace-nowrap">
                        {formatDate(application.date_applied)}
                      </td>
                      <td className="px-4 lg:px-6 py-3">
                        <select
                          value={application.status}
                          onChange={(e) =>
                            handleStatusChange(application.id, e.target.value)
                          }
                          className={`border rounded-lg px-3 py-1.5 cursor-pointer font-medium focus:outline-none ${statusStyles[application.status]}`}
                        >
                          <option value="Applied">Applied</option>
                          <option value="No Response">No Response</option>
                          <option value="Interview">Interview</option>
                          <option value="Offer">Offer</option>
                          <option value="Rejected">Rejected</option>
                        </select>
                      </td>
                      <td className="px-4 lg:px-6 py-3">
                        <p>
                          {application.poc || (
                            <span className="text-muted">—</span>
                          )}
                        </p>
                        <small className="text-muted">
                          {application.poc_details}
                        </small>
                      </td>
                      <td className="px-4 lg:px-6 py-3">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleEdit(application)}
                            className="border border-border w-10 h-10 shrink-0 rounded-full flex items-center justify-center cursor-pointer hover:bg-info hover:text-on-primary active:scale-98"
                          >
                            <Pencil size={16} />
                          </button>
                          <button
                            onClick={() => setApplicationToDelete(application)}
                            className="border border-border w-10 h-10 shrink-0 rounded-full flex items-center justify-center cursor-pointer hover:bg-danger/20 text-danger active:scale-98"
                          >
                            <Trash size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination yahan */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between px-4 sm:px-6 pt-4">
            <p className="text-sm text-muted font-medium">
              {totalCount === 0
                ? "Showing 0 applications"
                : `Showing ${from + 1} - ${Math.min(to + 1, totalCount)} of ${totalCount} applications`}
            </p>

            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={() => setPage((prev) => prev - 1)}
                disabled={page <= 1}
                className={`${
                  page <= 1
                    ? "bg-background text-muted cursor-not-allowed"
                    : "bg-info text-on-primary cursor-pointer"
                } border border-border py-1.5 px-3 sm:px-4 rounded-lg font-medium active:scale-98 transition`}
              >
                Previous
              </button>

              {getPageNumbers().map((pageNumber, index) =>
                pageNumber === "..." ? (
                  <span key={`dots-${index}`} className="px-1 text-muted">
                    ...
                  </span>
                ) : (
                  <button
                    key={pageNumber}
                    onClick={() => setPage(pageNumber)}
                    className={`${
                      page === pageNumber
                        ? "bg-info text-on-primary border-info"
                        : "bg-background text-text border-border cursor-pointer"
                    } border py-1.5 px-3 rounded-lg font-medium active:scale-98 transition`}
                  >
                    {pageNumber}
                  </button>
                ),
              )}

              <button
                onClick={() => setPage((prev) => prev + 1)}
                disabled={page >= totalPages}
                className={`${
                  page >= totalPages
                    ? "bg-background text-muted cursor-not-allowed"
                    : "bg-info text-on-primary cursor-pointer"
                } border border-border py-1.5 px-3 sm:px-4 rounded-lg font-medium active:scale-98 transition`}
              >
                Next
              </button>
            </div>
          </div>
        </div>

        <ApplicationFormDrawer
          isOpen={openForm}
          onClose={handleCloseForm}
          formData={applicationFormData}
          onChange={handleFormChange}
          onSubmit={handleFormSubmit}
          title={editingId ? "Edit Application" : "Add Application"}
          submitLabel={editingId ? "Save" : "Add"}
        />

        {applicationToDelete && (
          <ConfirmModal
            title="Delete application?"
            description={`Are you sure you want to delete your ${applicationToDelete.company_name} application?`}
            confirmLabel="Delete"
            onCancel={() => setApplicationToDelete(null)}
            onConfirm={handleDelete}
          />
        )}
      </div>
    </>
  );
};

export default ApplicationTracker;
