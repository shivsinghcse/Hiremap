import { Link, useLocation, useNavigate } from "react-router";

const NotFound = () => {
    const { pathname, key } = useLocation();
    const navigate = useNavigate();
    // console.log(key)

    return (
        <main className="relative flex flex-1 flex-col items-center justify-center overflow-hidden px-6 py-16 text-center">
            {/* faint map grid, fading out toward the edges */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-50 [radial-gradient(ellipse_at_center,black,transparent_70%)]"
                style={{
                    backgroundImage:
                        'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
                    backgroundSize: '40px 40px',
                }}
            />

            {/* 4 [lost pin] 4, the pin bounces (the only animation) */}
            <div aria-hidden="true" className="relative flex items-center justify-center gap-2 sm:gap-4">
                <span className="text-8xl font-bold leading-none text-primary sm:text-9xl">4</span>
                <svg viewBox="11 5 42 51" className="h-24 w-auto text-primary motion-safe:animate-bounce sm:h-28">
                    <path
                        d="M32 8C22.6 8 15 15.6 15 25c0 12.5 17 27 17 27s17-14.5 17-27C49 15.6 41.4 8 32 8z"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="4"
                        strokeLinejoin="round"
                    />
                    <text x="32" y="34" textAnchor="middle" fontSize="26" fontWeight="700" className="fill-accent">
                        ?
                    </text>
                </svg>
                <span className="text-8xl font-bold leading-none text-primary sm:text-9xl">4</span>
            </div>

            <span className="relative mt-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-sm text-muted">
                <span className="size-2 rounded-full bg-danger" />
                Error 404
            </span>

            <h1 className="relative mt-5 text-3xl font-semibold text-foreground sm:text-4xl">
                Oops! This page is off the map.
            </h1>
            <p className="relative mt-3 max-w-md text-lg text-muted">
                Even our pin got lost looking for it. The link may be wrong, or the page may have moved.
            </p>

            <p className="relative mt-6 max-w-full break-all rounded border border-border bg-surface px-4 py-2 font-mono text-sm text-muted">
                No route found for <span className="text-foreground">{pathname}</span>
            </p>

            <div className="relative mt-8 flex items-center gap-4">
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

export default NotFound;