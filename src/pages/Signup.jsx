import { Eye, EyeOff, MoveRight } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";

const Signup = () => {
    const [showPassword, setShowPassword] = useState(false)
    const [form, setForm] = useState({
        userName: '',
        email: '',
        password: '',
    })

    const handleInputChange = (e) => {
        const name = e.target.name
        const value = e.target.value

        setForm({
            ...form,
            [name]: value
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log(form, "form submit successfully.")

        setForm({
            userName: '',
            email: '',
            password: '',
        })
    }

    return (
        <div className="bg-background min-h-[85vh] px-2 md:px-4 py-12 w-full flex justify-center items-center">
            <div className="bg-surface px-4 md:px-6 py-12 w-full max-w-2xl rounded-lg shadow-lg border border-border flex flex-col justify-center items-center gap-6">

                <div className="flex flex-col justify-center items-center gap-3 md:gap-4">
                    <Link to={'/'} className="flex items-center gap-2">
                        <img src="/favicon/favicon.svg" alt="hiremap logo" className="w-8 md:w-12 h-8 md:h-12 shadow-lg"/>
                        <p className="text-3xl md:text-5xl font-bold">Hire<span className="text-info">map</span></p>
                    </Link>
                    <div className="text-center">
                        <h1 className="text-xl md:text-3xl text-text font-semibold">Create your account</h1>
                        <p className="text-muted font-medium">and find your dream company</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="rounded-lg w-full md:p-4 space-y-4">
                    <div className="flex flex-col gap-2">
                        <label htmlFor="user_name" className="font-semibold">Full Name</label>
                        <input 
                            type='text' 
                            name="userName"
                            id="user_name"
                            value={form.userName}
                            placeholder="Alex Johnson"
                            autoComplete="name"
                            required
                            className="border border-border w-full px-4 py-3 rounded-lg focus:outline-none focus:border-info text-text placeholder:text-muted bg-background"
                            onChange={handleInputChange}
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label htmlFor="email" className="font-semibold">Email</label>
                        <input 
                            type='email' 
                            name="email"
                            id="email"
                            value={form.email}
                            placeholder="alex@example.com"
                            autoComplete="email"
                            required
                            className="border border-border w-full px-4 py-3 rounded-lg focus:outline-none focus:border-info text-text placeholder:text-muted bg-background"
                            onChange={handleInputChange}
                        />
                    </div>

                    <div className="relative flex flex-col gap-2 ">
                        <label htmlFor="password" className="font-semibold">Password</label>
                        <input 
                            type={showPassword ? 'text' : 'password'} 
                            name="password"
                            id="password"
                            value={form.password}
                            placeholder="********"
                            autoComplete="new-password"
                            required
                            className="border border-border w-full px-4 py-3 rounded-lg focus:outline-none focus:border-info text-text placeholder:text-muted bg-background pr-12"
                            onChange={handleInputChange}
                        />
                        <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-12 md:top-11 text-muted" aria-label="Toggle password visibility">
                            { showPassword ? <EyeOff size={18}/> : <Eye size={18}/> }
                        </button>
                    </div>

                    <button className="border flex items-center justify-center gap-2 bg-info rounded-lg text-on-primary font-medium text-lg w-full px-4 py-3 mt-8 cursor-pointer active:scale-99 transition">Create Account <MoveRight /></button>

                </form>

                <p className="text-muted ">Already have an account? <Link to={'/login'} className="text-info font-semibold">Log in</Link></p>
            </div>
        </div>
    )
}

export default Signup;