const AboutCard = ({info}) => {
    const {icon:Icon, title, description} = info

    return (
        <div className="flex flex-col items-center bg-surface justify-center gap-3 border border-border py-6 px-4 w-full h-full rounded-lg shadow-lg text-center hover:border-info hover:-translate-y-1 transition">
            
            <div className="bg-info text-on-primary p-3 rounded-xl shadow-md">
                <Icon size={24} />
            </div>
            <h3 className="text-lg font-semibold text-text max-w-xl">{title}</h3>
            <p className="text-muted">{description}</p>
        </div>
    )
}

export default AboutCard