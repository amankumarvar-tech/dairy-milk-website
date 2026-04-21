import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Gifting() {
    const { addToCart } = useContext(CartContext);

    const giftSets = [
        {
            id: 1,
            name: "Silk Dreams Box",
            emoji: "💎",
            color: "#8B4513",
            items: "2x Dairy Milk Silk + Gift Box",
            price: 299,
            occasion: "Romantic",
        },
        {
            id: 2,
            name: "Sweet Celebration Box",
            emoji: "🎉",
            color: "#FF6B6B",
            items: "6 Assorted Varieties + Ribbon",
            price: 599,
            occasion: "Birthday",
        },
        {
            id: 3,
            name: "Family Bundle Pack",
            emoji: "👨‍👩‍👧‍👦",
            color: "#4ECDC4",
            items: "12 Mixed Flavours + Box",
            price: 999,
            occasion: "Family",
        },
        {
            id: 4,
            name: "Premium Gift Hamper",
            emoji: "👑",
            color: "#FFD700",
            items: "Silk, Dark, Caramel + Premium Box",
            price: 1499,
            occasion: "Corporate",
        },
        {
            id: 5,
            name: "Kids Party Pack",
            emoji: "🎈",
            color: "#FF69B4",
            items: "10 Mini Bars + Fun Box",
            price: 449,
            occasion: "Kids",
        },
        {
            id: 6,
            name: "Dark Lover's Collection",
            emoji: "🖤",
            color: "#2D1B00",
            items: "3x Dairy Milk Dark + Elegant Box",
            price: 399,
            occasion: "Anniversary",
        },
        {
            id: 7,
            name: "Office Thank You Pack",
            emoji: "🏢",
            color: "#4A6FA5",
            items: "8 Assorted Bars + Branded Box",
            price: 699,
            occasion: "Corporate",
        },
        {
            id: 8,
            name: "New Year Deluxe",
            emoji: "✨",
            color: "#9D4EDD",
            items: "15 Premium Selection + Luxury Box",
            price: 1999,
            occasion: "New Year",
        },
    ];

    const handleAddToCart = (giftSet) => {
        const product = {
            _id: `gift-${giftSet.id}`,
            name: giftSet.name,
            price: giftSet.price,
            emoji: giftSet.emoji,
            color: giftSet.color,
            weight: "500g+",
            description: giftSet.items,
        };
        addToCart(product, 1);
    };

    return (
        <div style={styles.root}>
            <section style={styles.hero}>
                <h1 style={styles.title}>Gift Sets</h1>
                <p style={styles.subtitle}>Perfect for every occasion</p>
            </section>

            <div style={styles.container}>
                <div style={styles.intro}>
                    <p style={styles.introText}>
                        Spread the joy of Dairy Milk! Our carefully curated gift sets are perfect for
                        celebrating special moments with loved ones. Beautiful packaging, premium chocolates.
                    </p>
                </div>

                {/* OCCASION FILTERS */}
                <div style={styles.occasions}>
                    {["All Occasions", "Romantic", "Birthday", "Family", "Corporate", "Kids", "Anniversary", "New Year"].map(
                        (occasion) => (
                            <button key={occasion} style={styles.occasionBtn}>
                                {occasion}
                            </button>
                        )
                    )}
                </div>

                {/* GIFT SETS GRID */}
                <div style={styles.giftGrid}>
                    {giftSets.map((giftSet) => (
                        <div key={giftSet.id} style={styles.giftCard}>
                            <div
                                style={{
                                    ...styles.giftTop,
                                    background: `linear-gradient(135deg, ${giftSet.color}22, ${giftSet.color}44)`,
                                }}
                            >
                                <div style={styles.giftEmoji}>{giftSet.emoji}</div>
                                <span style={styles.occasionTag}>{giftSet.occasion}</span>
                            </div>
                            <div style={styles.giftBody}>
                                <h3 style={styles.giftName}>{giftSet.name}</h3>
                                <p style={styles.giftItems}>{giftSet.items}</p>
                                <div style={styles.giftFooter}>
                                    <span style={styles.price}>Rs.{giftSet.price}</span>
                                    <button
                                        style={styles.addBtn}
                                        onClick={() => handleAddToCart(giftSet)}
                                    >
                                        Order
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* CUSTOMIZATION */}
                <section style={styles.customization}>
                    <h2 style={styles.sectionTitle}>Create Your Own Gift Set</h2>
                    <div style={styles.customizationContent}>
                        <p style={styles.customizationText}>
                            Want something unique? Create a personalized gift set with your favorite flavours!
                        </p>
                        <button style={styles.customBtn}>Build Custom Set</button>
                    </div>
                </section>

                {/* FEATURES */}
                <section style={styles.features}>
                    <h2 style={styles.sectionTitle}>Why Choose Our Gift Sets?</h2>
                    <div style={styles.featuresGrid}>
                        {[
                            { icon: "🎁", title: "Beautiful Packaging", desc: "Premium gift boxes with elegant designs" },
                            { icon: "📦", title: "Express Delivery", desc: "Same-day delivery available in select areas" },
                            { icon: "💌", title: "Free Gift Message", desc: "Personalize with a special message" },
                            { icon: "✅", title: "Guaranteed Fresh", desc: "Made fresh, delivered fresh, always" },
                        ].map((feature, i) => (
                            <div key={i} style={styles.featureCard}>
                                <div style={styles.featureIcon}>{feature.icon}</div>
                                <h3 style={styles.featureTitle}>{feature.title}</h3>
                                <p style={styles.featureDesc}>{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}

const styles = {
    root: {
        background: "#FFF8F0",
        fontFamily: "Georgia, serif",
        minHeight: "100vh",
    },
    hero: {
        background: "linear-gradient(135deg, #3D1200 0%, #7A2D00 100%)",
        color: "#fff",
        padding: "120px 40px 80px",
        textAlign: "center",
        marginTop: 72,
    },
    title: {
        fontSize: 48,
        fontWeight: 900,
        margin: "0 0 8px",
        letterSpacing: "-1px",
    },
    subtitle: {
        fontSize: 18,
        color: "rgba(255,255,255,0.8)",
        margin: 0,
    },
    container: {
        maxWidth: 1200,
        margin: "0 auto",
        padding: "60px 40px",
    },
    intro: {
        background: "#fff",
        padding: 30,
        borderRadius: 12,
        marginBottom: 40,
        textAlign: "center",
    },
    introText: {
        fontSize: 16,
        color: "#5A2D10",
        margin: 0,
        lineHeight: 1.6,
        maxWidth: 600,
        marginLeft: "auto",
        marginRight: "auto",
    },
    occasions: {
        display: "flex",
        gap: 12,
        marginBottom: 40,
        flexWrap: "wrap",
        justifyContent: "center",
    },
    occasionBtn: {
        background: "#fff",
        border: "2px solid #ddd",
        borderRadius: 8,
        padding: "8px 16px",
        fontSize: 13,
        fontWeight: 700,
        cursor: "pointer",
        transition: "all 0.2s",
    },
    giftGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
        gap: 24,
        marginBottom: 80,
    },
    giftCard: {
        background: "#fff",
        borderRadius: 16,
        overflow: "hidden",
        boxShadow: "0 4px 20px rgba(90,30,0,0.08)",
        transition: "all 0.3s ease",
    },
    giftTop: {
        padding: "30px 20px",
        textAlign: "center",
        minHeight: 140,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
    },
    giftEmoji: {
        fontSize: 80,
        lineHeight: 1,
        marginBottom: 10,
    },
    occasionTag: {
        position: "absolute",
        top: 12,
        right: 12,
        background: "#3D1200",
        color: "#FFD28C",
        fontSize: 10,
        fontWeight: 900,
        padding: "4px 8px",
        borderRadius: 4,
    },
    giftBody: {
        padding: 20,
    },
    giftName: {
        margin: "0 0 8px",
        fontSize: 18,
        fontWeight: 900,
        color: "#2D0A00",
    },
    giftItems: {
        margin: "0 0 12px",
        fontSize: 13,
        color: "#7A4030",
        lineHeight: 1.5,
    },
    giftFooter: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 10,
    },
    price: {
        fontSize: 18,
        fontWeight: 900,
        color: "#3D1200",
    },
    addBtn: {
        flex: 1,
        background: "#FFD28C",
        border: "2px solid #FFD28C",
        borderRadius: 6,
        padding: 8,
        fontSize: 12,
        fontWeight: 900,
        color: "#2D0A00",
        cursor: "pointer",
        transition: "all 0.2s",
    },
    customization: {
        background: "linear-gradient(135deg, #FFF0E0, #FFE0C0)",
        padding: 40,
        borderRadius: 16,
        textAlign: "center",
        marginBottom: 60,
    },
    customizationContent: {},
    customizationText: {
        fontSize: 16,
        color: "#5A2D10",
        marginBottom: 20,
    },
    customBtn: {
        background: "#3D1200",
        border: "2px solid #3D1200",
        borderRadius: 8,
        padding: "12px 30px",
        fontSize: 16,
        fontWeight: 900,
        color: "#FFD28C",
        cursor: "pointer",
    },
    features: {
        background: "#fff",
        padding: 40,
        borderRadius: 16,
        boxShadow: "0 4px 20px rgba(90,30,0,0.08)",
    },
    sectionTitle: {
        fontSize: 32,
        fontWeight: 900,
        color: "#2D0A00",
        textAlign: "center",
        marginBottom: 40,
    },
    featuresGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: 24,
    },
    featureCard: {
        padding: 24,
        textAlign: "center",
    },
    featureIcon: {
        fontSize: 48,
        marginBottom: 12,
    },
    featureTitle: {
        margin: "0 0 8px",
        fontSize: 16,
        fontWeight: 900,
        color: "#2D0A00",
    },
    featureDesc: {
        margin: 0,
        fontSize: 13,
        color: "#666",
    },
};
