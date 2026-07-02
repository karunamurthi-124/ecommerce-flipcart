import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useAuth } from '../contexts/AuthContext';
import LoginPasswordToggle from '../components/LoginPasswordToggle.jsx';

export default function Login() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const [emailTouched, setEmailTouched] = useState(false);
    const [passwordTouched, setPasswordTouched] = useState(false);

    const [loading, setLoading] = useState(false);
    const [serverError, setServerError] = useState('');

    const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:8000';

    const emailError = email.trim() ? '' : 'Email is required';
    const passwordError = password ? '' : 'Password is required';

    async function onSubmit(e) {
        e.preventDefault();
        setEmailTouched(true);
        setPasswordTouched(true);
        setServerError('');

        // Validate only non-empty fields
        if (!email.trim() || !password) return;

        try {
            setLoading(true);

            const res = await axios.post(`${apiBase}/api/v1/auth/submit-login-data`, {
                email: email.trim(),
                password,
            });

            if (!res.data?.success) {
                throw new Error(res.data?.message || 'Login failed');
            }

            // Backend currently returns a submission id; store it as the auth token to satisfy existing ProtectedRoute logic.
            const returnedId = res.data?.id || '';
            const authData = res.data || null;

            if (typeof returnedId === 'string' && returnedId.trim()) {
                login(returnedId);
                try {
                    localStorage.setItem('userData', JSON.stringify(authData));
                } catch {
                    // ignore storage failures
                }
            }

            toast.success('Login successful');
            setServerError('');
            navigate('/');
        } catch (err) {
            const msg =
                err?.response?.data?.message ||
                err?.response?.data?.error ||
                err?.message ||
                'Login failed. Please try again.';

            setServerError(msg);
            toast.error(msg);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="container">
            <div className="wrapper">
                <div className="col-12 col-md-6 col-lg-4">
                    <h2 className="text-center mb-4">Login</h2>

                    <form onSubmit={onSubmit}>
                        <div className="mb-3">
                            <label htmlFor="email" className="form-label">
                                Email
                            </label>
                            <input
                                id="email"
                                type="email"
                                className="form-control"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                onBlur={() => setEmailTouched(true)}
                                placeholder="Enter your email"
                                autoComplete="username"
                            />
                            {emailTouched && emailError ? (
                                <div className="text-danger small mt-1">{emailError}</div>
                            ) : null}
                        </div>

                        <div className="mb-3">
                            <LoginPasswordToggle
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                onBlur={() => setPasswordTouched(true)}
                                placeholder="Enter your password"
                            />
                            {passwordTouched && passwordError ? (
                                <div className="text-danger small mt-1">{passwordError}</div>
                            ) : null}
                        </div>

                        {serverError ? (
                            <div className="alert alert-danger py-2" role="alert">
                                {serverError}
                            </div>
                        ) : null}

                        <button
                            id="login_btn"
                            className="btn btn-primary w-100"
                            type="submit"
                            disabled={loading}
                        >
                            {loading ? (
                                <span
                                    className="spinner-border spinner-border-sm"
                                    role="status"
                                    aria-hidden="true"
                                />
                            ) : (
                                'Login'
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}


