const ErrorPage = ({ error }) => {
  return (
    <div className="flex flex-1 flex-col justify-center items-center px-6 py-16 text-center">
        <div className="w-full max-w-lg rounded-xl border border-border bg-surface px-6 py-10 shadow-lg">
            <p className="text-sm font-semibold uppercase tracking-widest text-danger">
                {error.name}
            </p>

            <h1 className="mt-3 text-3xl font-bold text-text">
                Something went wrong
            </h1>

            <p className="mt-3 wrap-break-words text-base text-muted">
                {error.message}
            </p>

            <p className="mt-2 text-sm text-muted">
                Please check your connection and try again later.
            </p>
        </div>
    </div>    
  )
}

export default ErrorPage