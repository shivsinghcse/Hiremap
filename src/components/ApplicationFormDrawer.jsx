import { CircleX, MoveRight } from "lucide-react";
import { useEffect } from "react";

const ApplicationFormDrawer = ({
  isOpen,
  formData,
  onChange,
  onSubmit,
  onClose,
  title,
  submitLabel,
}) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={`fixed inset-0 z-98 bg-black/40 transition-opacity duration-300 ${
        isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      <div
        className={`overflow-y-auto border-l border-border w-full md:w-[40%] p-6 h-full absolute top-0 right-0 bg-background ${isOpen ? "translate-x-0" : "translate-x-full"} transition-transform duration-300 shadow-lg`}
      >
        <div className="border-b border-border flex justify-between items-center pb-4">
          <h2 className="text-text text-xl font-semibold">{title}</h2>
          <button
            onClick={onClose}
            className="text-text hover:text-danger active:scale-95 cursor-pointer"
          >
            <CircleX size={18} />
          </button>
        </div>

        <form className="p-4 my-6 " onSubmit={onSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="flex flex-col gap-2">
              <label htmlFor="companyName" className="font-semibold">
                Company Name <span className="text-danger">*</span>
              </label>
              <input
                type="text"
                name="companyName"
                id="companyName"
                value={formData.companyName}
                placeholder="Google"
                autoComplete="organization"
                required
                className="border border-border w-full px-4 py-3 rounded-lg focus:outline-none focus:border-info text-text placeholder:text-muted bg-background"
                onChange={onChange}
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="role" className="font-semibold">
                Role <span className="text-danger">*</span>
              </label>
              <input
                type="text"
                name="role"
                id="role"
                value={formData.role}
                placeholder="Frontend Engineer"
                autoComplete="organization-title"
                required
                className="border border-border w-full px-4 py-3 rounded-lg focus:outline-none focus:border-info text-text placeholder:text-muted bg-background"
                onChange={onChange}
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="workType" className="font-semibold">
                Work Type
              </label>
              <select
                onChange={onChange}
                value={formData.workType}
                name="workType"
                id="workType"
                className="border border-border w-full px-4 py-3 rounded-lg focus:outline-none focus:border-info text-muted placeholder:text-muted bg-background"
              >
                <option value="">Select work type</option>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Internship">Internship</option>
                <option value="Contract">Contract</option>
                <option value="Freelance">Freelance</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="workMode" className="font-semibold">
                Work Mode
              </label>
              <select
                onChange={onChange}
                value={formData.workMode}
                name="workMode"
                id="workMode"
                className="border border-border w-full px-4 py-3 rounded-lg focus:outline-none focus:border-info text-muted placeholder:text-muted bg-background"
              >
                <option value="">Select work mode</option>
                <option value="On-Site">On-Site</option>
                <option value="Work From Home">Work From Home</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Remote">Remote</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="location" className="font-semibold">
                Location
              </label>
              <input
                type="text"
                name="location"
                id="location"
                value={formData.location}
                placeholder="Gurugram"
                autoComplete="off"
                className="border border-border w-full px-4 py-3 rounded-lg focus:outline-none focus:border-info text-text placeholder:text-muted bg-background"
                onChange={onChange}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="dateApplied" className="font-semibold">
                Date Applied
              </label>
              <input
                type="date"
                name="dateApplied"
                id="dateApplied"
                autoComplete="off"
                value={formData.dateApplied}
                className="border border-border w-full px-4 py-3 rounded-lg focus:outline-none focus:border-info text-text placeholder:text-muted bg-background"
                onChange={onChange}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="poc" className="font-semibold">
                POC(Point of Contact)
              </label>
              <input
                type="text"
                name="poc"
                id="poc"
                value={formData.poc}
                placeholder="Jasleen Sinha"
                autoComplete="off"
                className="border border-border w-full px-4 py-3 rounded-lg focus:outline-none focus:border-info text-text placeholder:text-muted bg-background"
                onChange={onChange}
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="pocDetails" className="font-semibold">
                POC Contact Details
              </label>
              <input
                type="text"
                name="pocDetails"
                id="pocDetails"
                value={formData.pocDetails}
                placeholder="jasleen@example.com / 897654323"
                autoComplete="off"
                className="border border-border w-full px-4 py-3 rounded-lg focus:outline-none focus:border-info text-text placeholder:text-muted bg-background"
                onChange={onChange}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="status" className="font-semibold">
                Status
              </label>
              <select
                onChange={onChange}
                name="status"
                id="status"
                value={formData.status}
                className="border border-border w-full px-4 py-3 rounded-lg focus:outline-none focus:border-info text-text placeholder:text-muted bg-background"
              >
                <option value="Applied">Applied</option>
                <option value="Interview">Interview</option>
                <option value="Offer">Offer</option>
                <option value="Rejected">Rejected</option>
                <option value="No Response">No Response</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="note" className="font-semibold">
                Note
              </label>
              <textarea
                onChange={onChange}
                value={formData.note}
                name="note"
                id="note"
                rows={5}
                autoComplete="off"
                placeholder="Write your thoughts here..."
                className="border border-border w-full px-4 py-3 rounded-lg focus:outline-none focus:border-info text-text placeholder:text-muted bg-background"
              ></textarea>
            </div>
          </div>
          <button
            type="submit"
            className="select-none w-full border-2 border-info flex items-center justify-center gap-2 px-5 py-2 rounded-lg bg-info text-base text-on-primary font-semibold cursor-pointer active:scale-98 transition"
          >
            {submitLabel}
            <MoveRight size={16} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ApplicationFormDrawer;
