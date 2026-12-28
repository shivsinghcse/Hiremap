import NotLoggedIn from "../components/NotLoggedIn"

const ApplicationTracker = ({session}) => {

    return (
        <>
            {
                session ? 
                <>
                Track your application
                </>
                :
                <NotLoggedIn 
                    title={'Login to see your application tracker'} 
                    description={'Your job applications are linked to your account. Login to add, track and manage them.'}
                />
            }
        </>
    )
}

export default ApplicationTracker