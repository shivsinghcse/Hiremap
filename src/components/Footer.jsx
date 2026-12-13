const Footer = () => {
    return (
        <footer className="border-t border-border bg-surface">
            <div className="mx-auto max-w-6xl px-6 py-4 text-sm text-muted text-center ">
                &copy; {new Date().getFullYear()} Hiremap. All rights reserved.
            </div>
        </footer>
    )
}

export default Footer;