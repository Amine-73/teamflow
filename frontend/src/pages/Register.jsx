import '../auth.css'
import { useState } from "react"
import { useNavigate,Link } from "react-router-dom";
import { registerUser } from '../services/authService';
import { Eye, EyeOff } from "lucide-react";


const Register=()=>{
    const [username,setUsername]=useState("");
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const [error,setError]=useState(null);
    const [loading,setLoading]=useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const navigate=useNavigate()

    


    const handleSubmit=async (event)=>{
        event.preventDefault();
        setError("");
        setLoading(true);
        try {
            const credential={
                username:username,
                email:email,
                password:password
            }
            await registerUser(credential);
            navigate("/login");
        } catch (error) {
            const message =
            error.response?.data?.message ||
            "Something went wrong. Please try again.";
            setError(error. message);
        }finally{
            setLoading(false);
        }
    }

    return (
        <main className="auth-page">
        <section className="auth-card">

            <div className="auth-brand">
                <h1>TeamFlow</h1>
                <p>Welcome in TeamFlow! Register to continue.</p>
            </div>

            <form className="auth-form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="username">Username</label>
                    <input
                        type="text"
                        id="username"
                        placeholder="Your Name"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="email">Email address</label>
                    <input
                        type="email"
                        name="email"
                        value={email}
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
                            minLength={6}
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
                    {loading ? "Registering..." : "Register"}
                </button>

            </form>

            <div className="auth-footer">
                You already have account? <Link to="/login">Login</Link>
            </div>

        </section>
    </main>
    )
}


export default Register;