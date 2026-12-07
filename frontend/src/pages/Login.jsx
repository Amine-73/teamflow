import "../auth.css"
import { useState } from "react";
import { useAuth } from "../context/useAuth";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";


export const Login=()=>{
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();


    const { login } =useAuth();

    const handleSubmit=async (event)=>{
        event.preventDefault()
        setLoading(true);
        setError("");
        try {
            const credentials={
                email:email,
                password:password
            }
            await login(credentials)
            navigate("/dashboard");
        } catch (error) {
            const message =
                error.response?.data?.message ||
                "Something went wrong. Please try again.";

            setError(error.message);
        }finally{
            setLoading(false)
        }
    }


    return (
        <main className="auth-page">
        <section className="auth-card">

            <div className="auth-brand">
                <h1>TeamFlow</h1>
                <p>Welcome back! Sign in to continue.</p>
            </div>

            <form className="auth-form" onSubmit={handleSubmit}>

                <div className="form-group">
                    <label htmlFor="email">Email address</label>
                    <input
                        type="email"
                        id="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="password">Password</label>

                    <div className="password-wrapper">
                        <input
                            type={showPassword ? "text" : "password"}
                            id="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />

                        {password && (
                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() => setShowPassword(!showPassword)}
                                aria-label={showPassword ? "Hide password" : "Show password"}
                            >
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        )}
                    </div>
                </div>
                {error && (
                    <p className="auth-error">{error}</p>
                )}

                <button
                    className="auth-button"
                    type="submit"
                    disabled={loading}
                >
                    {loading ? "Signing in..." : "Sign in"}
                </button>

            </form>

            <div className="auth-footer">
                Don't have an account? <a href="/register">Create account</a>
            </div>

        </section>
    </main>
    )
}