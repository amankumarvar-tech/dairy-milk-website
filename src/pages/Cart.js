import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";

export default function Cart() {
    const { cartItems, removeFromCart, updateQuantity, getTotalPrice, user } = useContext(CartContext);
    const navigate = useNavigate();

    const handleCheckout = () => {
        if (!user) {
            navigate("/login");
            return;
        }
        navigate("/checkout");
    };

    return (
        <div style={styles.root}>
            <div style={styles.container}>
                <h1 style={styles.title}>Shopping Cart</h1>

                {cartItems.length > 0 ? (
                    <div style={styles.cartLayout}>
                        {/* CART ITEMS */}
                        <div style={styles.cartItems}>
                            {cartItems.map((item) => (
                                <div key={item._id} style={styles.cartItem}>
                                    <div style={styles.itemImage}>{item.emoji || "🍫"}</div>
                                    <div style={styles.itemDetails}>
                                        <h3 style={styles.itemName}>{item.name}</h3>
                                        <p style={styles.itemWeight}>{item.weight}</p>
                                        <p style={styles.itemPrice}>Rs.{item.price}</p>
                                    </div>
                                    <div style={styles.quantityControl}>
                                        <button
                                            style={styles.qtyBtn}
                                            onClick={() => updateQuantity(item._id, item.quantity - 1)}
                                        >
                                            −
                                        </button>
                                        <input
                                            style={styles.qtyInput}
                                            type="number"
                                            value={item.quantity}
                                            onChange={(e) =>
                                                updateQuantity(item._id, parseInt(e.target.value) || 1)
                                            }
                                        />
                                        <button
                                            style={styles.qtyBtn}
                                            onClick={() => updateQuantity(item._id, item.quantity + 1)}
                                        >
                                            +
                                        </button>
                                    </div>
                                    <div style={styles.itemTotal}>
                                        Rs.{item.price * item.quantity}
                                    </div>
                                    <button
                                        style={styles.removeBtn}
                                        onClick={() => removeFromCart(item._id)}
                                    >
                                        ✕
                                    </button>
                                </div>
                            ))}
                        </div>

                        {/* SUMMARY */}
                        <div style={styles.summary}>
                            <h2 style={styles.summaryTitle}>Order Summary</h2>
                            <div style={styles.summaryRow}>
                                <span>Subtotal:</span>
                                <span>Rs.{getTotalPrice()}</span>
                            </div>
                            <div style={styles.summaryRow}>
                                <span>Shipping:</span>
                                <span style={{ color: "#27AE60" }}>Free</span>
                            </div>
                            <div style={styles.summaryRow}>
                                <span>Tax (5%):</span>
                                <span>Rs.{Math.round(getTotalPrice() * 0.05)}</span>
                            </div>
                            <div style={styles.divider}></div>
                            <div style={styles.summaryTotal}>
                                <span>Total:</span>
                                <span style={{ fontSize: 28 }}>
                                    Rs.{Math.round(getTotalPrice() * 1.05)}
                                </span>
                            </div>
                            <button style={styles.checkoutBtn} onClick={handleCheckout}>
                                {user ? "Proceed to Checkout" : "Login to Checkout"}
                            </button>
                            <Link to="/products" style={styles.continueShopping}>
                                Continue Shopping
                            </Link>
                        </div>
                    </div>
                ) : (
                    <div style={styles.emptyCart}>
                        <div style={styles.emptyIcon}>🛒</div>
                        <h2 style={styles.emptyTitle}>Your cart is empty</h2>
                        <p style={styles.emptyText}>
                            Looks like you haven't added any products yet.
                        </p>
                        <Link to="/products" style={styles.shopBtn}>
                            Shop Now
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}

const styles = {
    root: {
        background: "#FFF8F0",
        minHeight: "100vh",
        padding: "100px 40px 60px",
        fontFamily: "Georgia, serif",
    },
    container: {
        maxWidth: 1200,
        margin: "0 auto",
    },
    title: {
        fontSize: 48,
        fontWeight: 900,
        color: "#2D0A00",
        marginBottom: 40,
        letterSpacing: "-1px",
    },
    cartLayout: {
        display: "grid",
        gridTemplateColumns: "1fr 350px",
        gap: 32,
    },
    cartItems: {
        display: "flex",
        flexDirection: "column",
        gap: 16,
    },
    cartItem: {
        background: "#fff",
        border: "1px solid #e0e0e0",
        borderRadius: 12,
        padding: 20,
        display: "flex",
        gap: 16,
        alignItems: "center",
        transition: "all 0.2s",
    },
    itemImage: {
        fontSize: 64,
        width: 80,
        textAlign: "center",
    },
    itemDetails: {
        flex: 1,
    },
    itemName: {
        margin: "0 0 4px",
        fontSize: 18,
        fontWeight: 900,
        color: "#2D0A00",
    },
    itemWeight: {
        margin: 0,
        fontSize: 12,
        color: "#999",
    },
    itemPrice: {
        margin: "4px 0 0",
        fontSize: 16,
        fontWeight: 900,
        color: "#3D1200",
    },
    quantityControl: {
        display: "flex",
        gap: 4,
        alignItems: "center",
    },
    qtyBtn: {
        width: 32,
        height: 32,
        border: "1px solid #ddd",
        background: "#f5f5f5",
        cursor: "pointer",
        borderRadius: 4,
        fontSize: 16,
        fontWeight: 900,
    },
    qtyInput: {
        width: 50,
        height: 32,
        border: "1px solid #ddd",
        textAlign: "center",
        fontSize: 14,
        borderRadius: 4,
    },
    itemTotal: {
        minWidth: 80,
        textAlign: "right",
        fontSize: 18,
        fontWeight: 900,
        color: "#3D1200",
    },
    removeBtn: {
        background: "#ffebee",
        border: "none",
        color: "#c62828",
        width: 32,
        height: 32,
        borderRadius: 50,
        cursor: "pointer",
        fontSize: 18,
        fontWeight: 900,
    },
    summary: {
        background: "#fff",
        border: "1px solid #e0e0e0",
        borderRadius: 12,
        padding: 24,
        height: "fit-content",
        position: "sticky",
        top: 100,
    },
    summaryTitle: {
        margin: "0 0 20px",
        fontSize: 20,
        fontWeight: 900,
        color: "#2D0A00",
    },
    summaryRow: {
        display: "flex",
        justifyContent: "space-between",
        marginBottom: 10,
        fontSize: 14,
    },
    divider: {
        borderTop: "2px solid #eee",
        margin: "16px 0",
    },
    summaryTotal: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 20,
        fontSize: 18,
        fontWeight: 900,
    },
    checkoutBtn: {
        width: "100%",
        background: "#FFD28C",
        border: "2px solid #FFD28C",
        borderRadius: 8,
        padding: 12,
        fontSize: 16,
        fontWeight: 900,
        color: "#2D0A00",
        cursor: "pointer",
        marginBottom: 12,
        transition: "all 0.2s",
    },
    continueShopping: {
        display: "block",
        textAlign: "center",
        color: "#3D1200",
        textDecoration: "none",
        fontSize: 14,
        fontWeight: 700,
    },
    emptyCart: {
        textAlign: "center",
        padding: 60,
    },
    emptyIcon: {
        fontSize: 80,
        marginBottom: 20,
    },
    emptyTitle: {
        fontSize: 32,
        fontWeight: 900,
        color: "#2D0A00",
        marginBottom: 10,
    },
    emptyText: {
        fontSize: 16,
        color: "#666",
        marginBottom: 30,
    },
    shopBtn: {
        display: "inline-block",
        background: "#FFD28C",
        border: "2px solid #FFD28C",
        borderRadius: 8,
        padding: "12px 30px",
        fontSize: 16,
        fontWeight: 900,
        color: "#2D0A00",
        cursor: "pointer",
        textDecoration: "none",
    },
};
