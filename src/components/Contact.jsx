import { MoveRight, ShieldCheck, Sparkles } from "lucide-react";

const Contact = () => {
  return (
    <section
      id="contact"
      className=" scroll-mt-4 mx-auto w-full  px-4 py-12 bg-surface min-h-dvh flex items-center justify-center"
    >
      <div className="flex flex-col items-center justify-center">
        <div className=" border border-border px-6 py-2 md:py-2 w-fit shadow-md md:shadow-lg rounded-full bg-background flex justify-center items-center gap-2 mb-8 md:mb-12 mt-4 md:mt-8 ">
          <Sparkles size={12} />
          <p className="text-xs md:text-sm">Contact Us</p>
        </div>

        <div className=" flex flex-col items-center justify-center gap-2 mb-2 md:mb-4">
          <h2 className="text-3xl md:text-5xl font-extrabold text-text md:text-shadow-lg text-shadow-md text-center max-w-3xl">
            Have a question?
          </h2>
          <h2 className="text-3xl md:text-5xl font-extrabold text-text md:text-shadow-lg text-shadow-md text-center max-w-3xl">
            We'd love to <span className="text-info">hear from you.</span>
          </h2>
        </div>

        <div className=" w-[80%] max-w-2xl text-center py-2 mb-12">
          <p className="text-sm md:text-lg font-medium md:font-semibold text-muted text-center leading-normal">
            Whether you have a question, feedback, or want to partner with us,
            send us a message and we will get back to you soon.
          </p>
        </div>

        <form
          action={"https://formspree.io/f/mpzvkpew"}
          method="POST"
          className="border border-border shadow-lg  px-4 md:px-8  py-6 rounded-lg space-y-6 w-full max-w-2xl bg-surface"
        >
          <div className="grid gap-6 md:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label htmlFor="user_name" className="font-semibold">
                Your Name
              </label>
              <input
                type="text"
                id="user_name"
                name="user_name"
                autoComplete="name"
                required
                placeholder="Alex Johnson"
                className="border border-border px-4 py-3 rounded-lg focus:outline-none focus:border-info bg-background text-text placeholder:text-muted w-full"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="user_email" className="font-semibold">
                Your Email
              </label>
              <input
                type="email"
                id="user_email"
                name="user_email"
                autoComplete="email"
                placeholder="alex@example.com"
                required
                className="border border-border px-4 py-3 rounded-lg focus:outline-none focus:border-info bg-background text-text placeholder:text-muted w-full"
              />
            </div>

            <div
              aria-hidden="true"
              className="fixed left-[-9999px] top-auto h-px w-px overflow-hidden opacity-0 pointer-events-none"
            >
              <label htmlFor="website_url">Website</label>
              <input
                type="text"
                id="website_url"
                name="website_url"
                autoComplete="new-password"
                tabIndex={-1}
                placeholder="https://example.com"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="message" className="font-semibold">
              Message
            </label>
            <textarea
              name="message"
              id="message"
              rows={5}
              placeholder="Tell us how we can help..."
              className="border border-border px-4 py-3 rounded-lg focus:outline-none focus:border-info bg-background text-text placeholder:text-muted w-full"
            ></textarea>
          </div>

          <button
            type="submit"
            className="flex items-center justify-center gap-3 bg-info text-on-primary px-7 py-3 rounded-full w-fit mx-auto active:scale-95 cursor-pointer transition shadow select-none"
          >
            Send Message <MoveRight />
          </button>

          <p className="flex items-center justify-center gap-2 text-muted text-xs">
            <ShieldCheck size={12} /> We typically reply within 1-2 business
            days.
          </p>
        </form>
      </div>
    </section>
  );
};

export default Contact;
