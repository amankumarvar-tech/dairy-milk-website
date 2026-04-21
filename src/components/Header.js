import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";

export default function Header() {
    const { cartItems, user, logout } = useContext(CartContext);
    const navigate = useNavigate();
    const [showUserMenu, setShowUserMenu] = useState(false);
    const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    const handleLogout = () => {
        logout();
        setShowUserMenu(false);
        navigate("/");
    };

    return (
        <header style={styles.header}>
            <div style={styles.headerInner}>
                <Link to="/" style={styles.logoLink}>
                    <div style={styles.logo}>
                        <span style={styles.logoIcon}>🍫</span>
                        <span style={styles.logoText}>Dairy Milk</span>
                    </div>
                </Link>

                <nav style={styles.nav}>
                    <Link to="/" style={styles.navBtn}>Home</Link>
                    <Link to="/products" style={styles.navBtn}>Products</Link>
                    <Link to="/story" style={styles.navBtn}>Story</Link>
                    <Link to="/flavours" style={styles.navBtn}>Flavours</Link>
                    <Link to="/gifting" style={styles.navBtn}>Gifting</Link>
                    <Link to="/contact" style={styles.navBtn}>Contact</Link>
                </nav>

                <div style={styles.headerActions}>
                    <Link to="/cart" style={styles.cartBtn}>
                        Cart
                        {cartCount > 0 && <span style={styles.cartBadge}>{cartCount}</span>}
                    </Link>

                    {user ? (
                        <div style={styles.userMenu}>
                            <button
                                style={styles.userBtn}
                                onClick={() => setShowUserMenu(!showUserMenu)}
                            >
                                👤 {user.name?.split(" ")[0] || "User"}
                            </button>
                            {showUserMenu && (
                                <div style={styles.dropdown}>
                                    <Link to="/orders" style={styles.dropdownItem}>
                                        Orders
                                    </Link>
                                    <Link to="/profile" style={styles.dropdownItem}>
                                        Profile
                                    </Link>
                                    <button
                                        style={styles.dropdownItem}
                                        onClick={handleLogout}
                                    >
                                        Logout
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <Link to="/login" style={styles.loginBtn}>
                            Login
                        </Link>
                    )}
                </div>
            </div>
        </header>
    );
}

const styles = {
    header: {
        position: "sticky",
        top: 0,
        zIndex: 100,
        background: "rgba(255,248,240,0.95)",
        backdropFilter: "blur(12px)",
        boxShadow: "0 2px 30px rgba(90,30,0,0.12)",
        borderBottom: "1px solid rgba(139,60,20,0.1)",
    },
    headerInner: {
        maxWidth: 1200,
        margin: "0 auto",
        display: "flex",
        alignItems: "center",
        gap: 32,
        height: 72,
        padding: "0 40px",
    },
    logoLink: {
        textDecoration: "none",
        cursor: "pointer",
    },
    logo: {
        display: "flex",
        alignItems: "center",
        gap: 10,
    },
    logoIcon: {
        fontSize: 32,
    },
    logoText: {
        fontSize: 22,
        fontWeight: 900,
        color: "#4A1500",
        letterSpacing: "-0.5px",
    },
    nav: {
        display: "flex",
        gap: 4,
        flex: 1,
        justifyContent: "center",
    },
    navBtn: {
        background: "transparent",
        border: "none",
        cursor: "pointer",
        padding: "8px 16px",
        fontSize: 14,
        fontWeight: 700,
        color: "#4A1500",
        borderRadius: 8,
        transition: "all 0.2s",
        letterSpacing: "0.3px",
        textDecoration: "none",
    },
    headerActions: {
        display: "flex",
        gap: 12,
        alignItems: "center",
    },
    cartBtn: {
        background: "transparent",
        border: "2px solid #000",
        borderRadius: 10,
        padding: "8px 18px",
        fontSize: 14,
        fontWeight: 900,
        color: "#000",
        cursor: "pointer",
        position: "relative",
        transition: "all 0.25s",
        letterSpacing: "0.3px",
        textDecoration: "none",
        display: "inline-flex",
        alignItems: "center",
    },
    cartBadge: {
        marginLeft: 8,
        background: "#C0392B",
        color: "#fff",
        borderRadius: "50%",
        width: 20,
        height: 20,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 11,
        fontWeight: 900,
    },
    userMenu: {
        position: "relative",
    },
    userBtn: {
        background: "#3D1200",
        border: "2px solid #3D1200",
        borderRadius: 10,
        padding: "8px 18px",
        fontSize: 14,
        fontWeight: 900,
        color: "#FFD28C",
        cursor: "pointer",
        transition: "all 0.25s",
    },
    dropdown: {
        position: "absolute",
        top: "100%",
        right: 0,
        background: "#fff",
        border: "1px solid #ddd",
        borderRadius: 10,
        marginTop: 8,
        minWidth: 150,
        boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
    },
    dropdownItem: {
        display: "block",
        width: "100%",
        padding: "12px 16px",
        border: "none",
        background: "none",
        cursor: "pointer",
        textAlign: "left",
        fontSize: 14,
        color: "#333",
        textDecoration: "none",
        transition: "all 0.2s",
    },
    loginBtn: {
        background: "#000",
        border: "2px solid #000",
        borderRadius: 10,
        padding: "8px 22px",
        fontSize: 14,
        fontWeight: 900,
        color: "#fff",
        cursor: "pointer",
        transition: "all 0.25s",
        letterSpacing: "0.3px",
        textDecoration: "none",
        display: "inline-block",
    },
};
