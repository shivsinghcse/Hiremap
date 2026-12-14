import { useLocation, Link, useNavigate } from "react-router";

const ComingSoon = () => {
    const { pathname, key } = useLocation();
    const navigate = useNavigate();
    const title = pathname.slice(1).replaceAll('/', ' ');

    return (
        <main className="relative flex flex-1 flex-col items-center justify-center overflow-hidden px-6 py-16 text-center border">
            {/* faint map grid, fading out toward the edges */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-50 mask-[radial-gradient(ellipse_at_center,black,transparent_70%)]"
                style={{
                    backgroundImage:
                        'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
                    backgroundSize: '40px 40px',
                }}
            />

            {/* pin with radar rings (the only animation) */}
            <div aria-hidden="true" className="relative flex size-36 items-center justify-center">
                <span className="absolute inset-4 rounded-full border-2 border-primary/40 motion-safe:animate-ping" />
                <svg viewBox="11 5 42 51" className="relative h-20 w-auto text-primary">
                    <path
                        d="M32 8C22.6 8 15 15.6 15 25c0 12.5 17 27 17 27s17-14.5 17-27C49 15.6 41.4 8 32 8z"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="4"
                        strokeLinejoin="round"
                    />
                    <circle cx="32" cy="25" r="6" className="fill-accent" />
                </svg>
            </div>

            <span className="relative mt-4 rounded-full border border-border bg-surface px-3 py-1 text-sm text-muted">
                Coming soon
            </span>

            <h1 className="relative mt-5 text-4xl font-semibold text-foreground sm:text-5xl">
                <span className="capitalize text-primary">{title}</span> is on its way
            </h1>
            <p className="relative mt-3 max-w-md text-lg text-muted">
                We're still building this part of Hiremap. Check back soon, it'll be worth the wait.
            </p>

            <div className="relative mt-10 flex items-center gap-4">
                <Link to="/" className="inline-block rounded bg-primary px-6 py-2 font-medium text-on-primary hover:opacity-90">
                    Back to home
                </Link>

                {key !== 'default' && (
                    <button
                        onClick={() => navigate(-1)}
                        className="cursor-pointer rounded border-2 border-primary px-6 py-1.5 font-medium text-primary"
                    >
                        Go back
                    </button>
                )}
            </div>
        </main>
    )
}

export default ComingSoon;