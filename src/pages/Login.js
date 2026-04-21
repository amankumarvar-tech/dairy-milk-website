import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { apiClient } from "../api/client";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const { login } = useContext(CartContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const data = await apiClient.login(email, password);
            if (data.success) {
                login({ ...data.user, token: data.token });
                localStorage.setItem("token", data.token);
                navigate("/");
            } else {
                setError(data.message || "Login failed");
            }
        } catch (err) {
            setError(err.message || "Invalid credentials");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.root}>
            <div style={styles.container}>
                <div style={styles.formBox}>
                    <h1 style={styles.title}>Login</h1>
                    <p style={styles.subtitle}>Welcome back! Sign in to your account</p>

                    {error && <div style={styles.error}>{error}</div>}

                    <form onSubmit={handleSubmit} style={styles.form}>
                        <div style={styles.formGroup}>
                            <label style={styles.label}>Email Address</label>
                            <input
                                style={styles.input}
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                placeholder="your@email.com"
                            />
                        </div>

                        <div style={styles.formGroup}>
                            <label style={styles.label}>Password</label>
                            <input
                                style={styles.input}
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                placeholder="••••••••"
                            />
                        </div>

                        <button style={styles.submitBtn} disabled={loading}>
                            {loading ? "Signing in..." : "Sign In"}
                        </button>
                    </form>

                    <div style={styles.divider}>or</div>

                    <button style={styles.guestBtn} onClick={() => navigate("/")}>
                        Continue as Guest
                    </button>

                    <p style={styles.footerText}>
                        Don't have an account?{" "}
                        <Link to="/register" style={styles.link}>
                            Create one
                        </Link>
                    </p>
                </div>

                <div style={styles.infoBox}>
                    <h2 style={styles.infoTitle}>Why Create an Account?</h2>
                    <div style={styles.benefits}>
                        {[
                            { icon: "🚚", title: "Fast Checkout", desc: "Save your details for quick purchases" },
                            { icon: "📦", title: "Track Orders", desc: "Monitor your deliveries in real-time" },
                            { icon: "❤️", title: "Wishlists", desc: "Save your favorite products" },
                            { icon: "💝", title: "Exclusive Deals", desc: "Get special offers & early access" },
                        ].map((benefit, i) => (
                            <div key={i} style={styles.benefit}>
                                <div style={styles.benefitIcon}>{benefit.icon}</div>
                                <div>
                                    <h3 style={styles.benefitTitle}>{benefit.title}</h3>
                                    <p style={styles.benefitDesc}>{benefit.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

const styles = {
    root: {
        background: "linear-gradient(135deg, #FFF8F0 0%, #FFE0C0 100%)",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        padding: "100px 40px 60px",
        fontFamily: "Georgia, serif",
    },
    container: {
        maxWidth: 1000,
        margin: "0 auto",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 60,
        alignItems: "center",
    },
    formBox: {
        background: "#fff",
        padding: 40,
        borderRadius: 16,
        boxShadow: "0 8px 32px rgba(90,30,0,0.1)",
    },
    title: {
        margin: "0 0 8px",
        fontSize: 36,
        fontWeight: 900,
        color: "#2D0A00",
        letterSpacing: "-1px",
    },
    subtitle: {
        margin: "0 0 24px",
        fontSize: 14,
        color: "#666",
    },
    error: {
        background: "#ffebee",
        color: "#c62828",
        padding: 12,
        borderRadius: 8,
        marginBottom: 20,
        fontSize: 14,
        fontWeight: 600,
    },
    form: {
        marginBottom: 20,
    },
    formGroup: {
        marginBottom: 20,
    },
    label: {
        display: "block",
        fontSize: 13,
        fontWeight: 700,
        color: "#333",
        marginBottom: 6,
    },
    input: {
        width: "100%",
        padding: "12px 16px",
        border: "1px solid #ddd",
        borderRadius: 8,
        fontSize: 14,
        outline: "none",
        boxSizing: "border-box",
    },
    submitBtn: {
        width: "100%",
        padding: 14,
        background: "#FFD28C",
        border: "2px solid #FFD28C",
        borderRadius: 8,
        fontSize: 16,
        fontWeight: 900,
        color: "#2D0A00",
        cursor: "pointer",
        transition: "all 0.2s",
    },
    divider: {
        textAlign: "center",
        margin: "20px 0",
        color: "#999",
        fontSize: 12,
    },
    guestBtn: {
        width: "100%",
        padding: 14,
        background: "#f5f5f5",
        border: "1px solid #ddd",
        borderRadius: 8,
        fontSize: 16,
        fontWeight: 900,
        color: "#333",
        cursor: "pointer",
        marginBottom: 20,
    },
    footerText: {
        textAlign: "center",
        fontSize: 13,
        color: "#666",
    },
    link: {
        color: "#3D1200",
        textDecoration: "none",
        fontWeight: 700,
    },
    infoBox: {
        padding: 20,
    },
    infoTitle: {
        fontSize: 24,
        fontWeight: 900,
        color: "#2D0A00",
        marginBottom: 20,
    },
    benefits: {
        display: "flex",
        flexDirection: "column",
        gap: 16,
    },
    benefit: {
        display: "flex",
        gap: 12,
    },
    benefitIcon: {
        fontSize: 32,
        minWidth: 40,
    },
    benefitTitle: {
        margin: 0,
        fontSize: 14,
        fontWeight: 700,
        color: "#2D0A00",
    },
    benefitDesc: {
        margin: "4px 0 0",
        fontSize: 12,
        color: "#666",
    },
};
