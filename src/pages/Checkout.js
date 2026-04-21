import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";

export default function Checkout() {
    const { cartItems, getTotalPrice, clearCart, user } = useContext(CartContext);
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        fullName: user?.name || "",
        email: user?.email || "",
        phone: "",
        address: "",
        city: "",
        state: "",
        zipCode: "",
        cardNumber: "",
        expiryDate: "",
        cvv: "",
    });
    const [orderPlaced, setOrderPlaced] = useState(false);
    const [loading, setLoading] = useState(false);

    if (cartItems.length === 0 && !orderPlaced) {
        return (
            <div style={styles.root}>
                <div style={{ textAlign: "center", padding: "100px 20px" }}>
                    <p style={{ fontSize: 18, color: "#666" }}>No items in cart</p>
                    <button style={styles.btn} onClick={() => navigate("/products")}>
                        Continue Shopping
                    </button>
                </div>
            </div>
        );
    }

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        // Simulate payment processing
        setTimeout(() => {
            setOrderPlaced(true);
            clearCart();
            setLoading(false);
        }, 2000);
    };

    if (orderPlaced) {
        return (
            <div style={styles.root}>
                <div style={styles.successBox}>
                    <div style={styles.successIcon}>✓</div>
                    <h1 style={styles.successTitle}>Order Confirmed!</h1>
                    <p style={styles.successText}>
                        Thank you for your order. We'll deliver your delicious chocolates soon!
                    </p>
                    <div style={styles.orderDetails}>
                        <p>
                            <strong>Order ID:</strong> DM{Math.floor(Math.random() * 1000000)}
                        </p>
                        <p>
                            <strong>Delivery Time:</strong> 2-3 business days
                        </p>
                    </div>
                    <button style={styles.btn} onClick={() => navigate("/")}>
                        Back to Home
                    </button>
                </div>
            </div>
        );
    }

    const total = getTotalPrice();
    const tax = Math.round(total * 0.05);
    const finalTotal = total + tax;

    return (
        <div style={styles.root}>
            <div style={styles.container}>
                <h1 style={styles.title}>Checkout</h1>

                <div style={styles.layout}>
                    <form onSubmit={handleSubmit} style={styles.form}>
                        {/* SHIPPING */}
                        <div style={styles.section}>
                            <h2 style={styles.sectionTitle}>Shipping Address</h2>
                            <div style={styles.formRow}>
                                <input
                                    style={styles.input}
                                    type="text"
                                    name="fullName"
                                    placeholder="Full Name"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div style={styles.formRow}>
                                <input
                                    style={styles.input}
                                    type="email"
                                    name="email"
                                    placeholder="Email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                                <input
                                    style={styles.input}
                                    type="tel"
                                    name="phone"
                                    placeholder="Phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div style={styles.formRow}>
                                <input
                                    style={styles.fullInput}
                                    type="text"
                                    name="address"
                                    placeholder="Street Address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div style={styles.formRow}>
                                <input
                                    style={styles.input}
                                    type="text"
                                    name="city"
                                    placeholder="City"
                                    value={formData.city}
                                    onChange={handleChange}
                                    required
                                />
                                <input
                                    style={styles.input}
                                    type="text"
                                    name="state"
                                    placeholder="State"
                                    value={formData.state}
                                    onChange={handleChange}
                                    required
                                />
                                <input
                                    style={styles.input}
                                    type="text"
                                    name="zipCode"
                                    placeholder="ZIP Code"
                                    value={formData.zipCode}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        {/* PAYMENT */}
                        <div style={styles.section}>
                            <h2 style={styles.sectionTitle}>Payment Method</h2>
                            <div style={styles.formRow}>
                                <input
                                    style={styles.fullInput}
                                    type="text"
                                    name="cardNumber"
                                    placeholder="Card Number"
                                    value={formData.cardNumber}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div style={styles.formRow}>
                                <input
                                    style={styles.input}
                                    type="text"
                                    name="expiryDate"
                                    placeholder="MM/YY"
                                    value={formData.expiryDate}
                                    onChange={handleChange}
                                    required
                                />
                                <input
                                    style={styles.input}
                                    type="text"
                                    name="cvv"
                                    placeholder="CVV"
                                    value={formData.cvv}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        <button style={styles.submitBtn} disabled={loading}>
                            {loading ? "Processing..." : `Pay Rs.${finalTotal}`}
                        </button>
                    </form>

                    {/* ORDER SUMMARY */}
                    <div style={styles.summary}>
                        <h2 style={styles.summaryTitle}>Order Summary</h2>
                        {cartItems.map((item) => (
                            <div key={item._id} style={styles.summaryItem}>
                                <span>{item.name} x{item.quantity}</span>
                                <span>Rs.{item.price * item.quantity}</span>
                            </div>
                        ))}
                        <div style={styles.divider}></div>
                        <div style={styles.summaryRow}>
                            <span>Subtotal:</span>
                            <span>Rs.{total}</span>
                        </div>
                        <div style={styles.summaryRow}>
                            <span>Tax (5%):</span>
                            <span>Rs.{tax}</span>
                        </div>
                        <div style={styles.summaryRow}>
                            <span>Shipping:</span>
                            <span style={{ color: "#27AE60" }}>Free</span>
                        </div>
                        <div style={styles.totalRow}>
                            <span>Total:</span>
                            <span>Rs.{finalTotal}</span>
                        </div>
                    </div>
                </div>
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
    layout: {
        display: "grid",
        gridTemplateColumns: "1fr 350px",
        gap: 32,
    },
    form: {
        background: "#fff",
        padding: 30,
        borderRadius: 12,
        boxShadow: "0 2px 10px rgba(90,30,0,0.08)",
    },
    section: {
        marginBottom: 30,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 900,
        color: "#2D0A00",
        marginBottom: 16,
    },
    formRow: {
        display: "flex",
        gap: 12,
        marginBottom: 12,
    },
    input: {
        flex: 1,
        padding: "12px 16px",
        border: "1px solid #ddd",
        borderRadius: 8,
        fontSize: 14,
        outline: "none",
    },
    fullInput: {
        width: "100%",
        padding: "12px 16px",
        border: "1px solid #ddd",
        borderRadius: 8,
        fontSize: 14,
        outline: "none",
    },
    submitBtn: {
        width: "100%",
        padding: 16,
        background: "#FFD28C",
        border: "2px solid #FFD28C",
        borderRadius: 8,
        fontSize: 16,
        fontWeight: 900,
        color: "#2D0A00",
        cursor: "pointer",
        transition: "all 0.2s",
    },
    summary: {
        background: "#fff",
        padding: 24,
        borderRadius: 12,
        boxShadow: "0 2px 10px rgba(90,30,0,0.08)",
        height: "fit-content",
        position: "sticky",
        top: 120,
    },
    summaryTitle: {
        margin: "0 0 16px",
        fontSize: 18,
        fontWeight: 900,
    },
    summaryItem: {
        display: "flex",
        justifyContent: "space-between",
        marginBottom: 8,
        fontSize: 13,
    },
    divider: {
        borderTop: "1px solid #eee",
        margin: "12px 0",
    },
    summaryRow: {
        display: "flex",
        justifyContent: "space-between",
        marginBottom: 8,
        fontSize: 13,
    },
    totalRow: {
        display: "flex",
        justifyContent: "space-between",
        marginTop: 12,
        fontSize: 16,
        fontWeight: 900,
        paddingTop: 12,
        borderTop: "2px solid #eee",
    },
    successBox: {
        maxWidth: 500,
        margin: "100px auto",
        textAlign: "center",
        background: "#fff",
        padding: 60,
        borderRadius: 16,
        boxShadow: "0 8px 32px rgba(90,30,0,0.1)",
    },
    successIcon: {
        fontSize: 80,
        color: "#27AE60",
        marginBottom: 20,
    },
    successTitle: {
        fontSize: 36,
        fontWeight: 900,
        color: "#2D0A00",
        marginBottom: 10,
    },
    successText: {
        fontSize: 16,
        color: "#666",
        marginBottom: 30,
    },
    orderDetails: {
        background: "#f5f5f5",
        padding: 20,
        borderRadius: 8,
        marginBottom: 30,
    },
    btn: {
        background: "#FFD28C",
        border: "2px solid #FFD28C",
        borderRadius: 8,
        padding: "12px 30px",
        fontSize: 16,
        fontWeight: 900,
        color: "#2D0A00",
        cursor: "pointer",
    },
};
