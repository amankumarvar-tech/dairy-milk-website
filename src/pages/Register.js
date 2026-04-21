import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { apiClient } from "../api/client";

export default function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const { login } = useContext(CartContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        if (password.length < 6) {
            setError("Password must be at least 6 characters");
            return;
        }

        setLoading(true);

        try {
            const data = await apiClient.register(name, email, password);
            if (data.success) {
                login({ ...data.user, token: data.token });
                localStorage.setItem("token", data.token);
                navigate("/");
            } else {
                setError(data.message || "Registration failed");
            }
        } catch (err) {
            setError(err.message || "Could not create account");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.root}>
            <div style={styles.container}>
                <div style={styles.formBox}>
                    <h1 style={styles.title}>Create Account</h1>
                    <p style={styles.subtitle}>Join our sweet community!</p>

                    {error && <div style={styles.error}>{error}</div>}

                    <form onSubmit={handleSubmit} style={styles.form}>
                        <div style={styles.formGroup}>
                            <label style={styles.label}>Full Name</label>
                            <input
                                style={styles.input}
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                                placeholder="John Doe"
                            />
                        </div>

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

                        <div style={styles.formGroup}>
                            <label style={styles.label}>Confirm Password</label>
                            <input
                                style={styles.input}
                                type="password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                required
                                placeholder="••••••••"
                            />
                        </div>

                        <button style={styles.submitBtn} disabled={loading}>
                            {loading ? "Creating Account..." : "Create Account"}
                        </button>
                    </form>

                    <p style={styles.footerText}>
                        Already have an account?{" "}
                        <Link to="/login" style={styles.link}>
                            Sign in
                        </Link>
                    </p>
                </div>

                <div style={styles.infoBox}>
                    <h2 style={styles.infoTitle}>🍫 Join the Joy!</h2>
                    <p style={styles.infoText}>
                        Become part of a community that loves Dairy Milk as much as we do.
                    </p>
                    <ul style={styles.list}>
                        <li>✓ Exclusive member-only deals</li>
                        <li>✓ Early access to new flavors</li>
                        <li>✓ Birthday surprises & gifts</li>
                        <li>✓ Rewards with every purchase</li>
                        <li>✓ Priority customer support</li>
                    </ul>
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
        marginBottom: 16,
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
        marginTop: 10,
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
        fontSize: 28,
        fontWeight: 900,
        color: "#2D0A00",
        margin: "0 0 16px",
    },
    infoText: {
        fontSize: 14,
        color: "#666",
        marginBottom: 20,
    },
    list: {
        listStyle: "none",
        padding: 0,
        margin: 0,
    },
};
