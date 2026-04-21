import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Flavours() {
    const { addToCart } = useContext(CartContext);

    const flavours = [
        {
            id: 1,
            name: "Dairy Milk Silk",
            emoji: "🍫",
            color: "#6B2D0E",
            desc: "Ultra smooth, melt-in-mouth chocolate with the finest cocoa beans",
            taste: "Rich, Creamy, Classic",
            price: 99,
        },
        {
            id: 2,
            name: "Dairy Milk Crackle",
            emoji: "🍬",
            color: "#8B1A1A",
            desc: "Crispy rice puffs within silky milk chocolate",
            taste: "Crunchy, Sweet, Satisfying",
            price: 60,
        },
        {
            id: 3,
            name: "Dairy Milk Fruit & Nut",
            emoji: "🍇",
            color: "#4A2C6E",
            desc: "Juicy raisins and roasted almonds in milk chocolate",
            taste: "Fruity, Nutty, Natural",
            price: 75,
        },
        {
            id: 4,
            name: "Dairy Milk Caramel",
            emoji: "🍮",
            color: "#7A4A00",
            desc: "Golden, flowing caramel filling in milk chocolate",
            taste: "Sweet, Golden, Indulgent",
            price: 85,
        },
        {
            id: 5,
            name: "Dairy Milk Oreo",
            emoji: "🍪",
            color: "#1C1C1C",
            desc: "Beloved chocolate merged with crunchy Oreo pieces",
            taste: "Bold, Crispy, Iconic",
            price: 110,
        },
        {
            id: 6,
            name: "Dairy Milk Dark",
            emoji: "❤️",
            color: "#2D1B00",
            desc: "Intense dark chocolate for true connoisseurs",
            taste: "Rich, Bold, Deep",
            price: 95,
        },
        {
            id: 7,
            name: "Dairy Milk Hazelnut",
            emoji: "🌰",
            color: "#9B6D3E",
            desc: "Roasted hazelnut pieces in smooth milk chocolate",
            taste: "Nutty, Smooth, Luxurious",
            price: 105,
        },
        {
            id: 8,
            name: "Dairy Milk Mint",
            emoji: "🌿",
            color: "#1B4D3E",
            desc: "Refreshing mint flavor in creamy milk chocolate",
            taste: "Cool, Fresh, Minty",
            price: 75,
        },
    ];

    const handleAddToCart = (flavour) => {
        const product = {
            _id: `flavour-${flavour.id}`,
            name: flavour.name,
            price: flavour.price,
            emoji: flavour.emoji,
            color: flavour.color,
            weight: "100g",
            description: flavour.desc,
        };
        addToCart(product, 1);
    };

    return (
        <div style={styles.root}>
            <section style={styles.hero}>
                <h1 style={styles.title}>Our Flavours</h1>
                <p style={styles.subtitle}>Discover your new favorite</p>
            </section>

            <div style={styles.container}>
                <div style={styles.intro}>
                    <p style={styles.introText}>
                        At Dairy Milk, we believe every mood deserves a unique taste. Explore our delicious
                        range of flavours, each crafted with the same premium quality and pure ingredients.
                    </p>
                </div>

                <div style={styles.flavoursGrid}>
                    {flavours.map((flavour) => (
                        <div key={flavour.id} style={styles.flavourCard}>
                            <div
                                style={{
                                    ...styles.flavourTop,
                                    background: `linear-gradient(135deg, ${flavour.color}22, ${flavour.color}44)`,
                                }}
                            >
                                <div style={styles.flavourEmoji}>{flavour.emoji}</div>
                            </div>
                            <div style={styles.flavourBody}>
                                <h3 style={styles.flavourName}>{flavour.name}</h3>
                                <p style={styles.flavourDesc}>{flavour.desc}</p>
                                <div style={styles.flavourTaste}>
                                    <span style={styles.tasteLabel}>Taste Profile:</span>
                                    <p style={styles.tasteValue}>{flavour.taste}</p>
                                </div>
                                <div style={styles.flavourFooter}>
                                    <span style={styles.price}>Rs.{flavour.price}</span>
                                    <button
                                        style={styles.addBtn}
                                        onClick={() => handleAddToCart(flavour)}
                                    >
                                        Add Cart
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <section style={styles.selectionGuide}>
                    <h2 style={styles.sectionTitle}>Find Your Perfect Match</h2>
                    <div style={styles.guideGrid}>
                        {[
                            { emoji: "😋", for: "Classic Lovers", flavour: "Dairy Milk Silk", reason: "Smooth, pure, timeless" },
                            { emoji: "🎉", for: "Party Time", flavour: "Dairy Milk Oreo", reason: "Fun, bold, everyone loves it" },
                            { emoji: "🌱", for: "Health Conscious", flavour: "Dairy Milk Fruit & Nut", reason: "Natural ingredients, wholesome" },
                            { emoji: "🔥", for: "Dark Side Fans", flavour: "Dairy Milk Dark", reason: "Intense, sophisticated, premium" },
                        ].map((item, i) => (
                            <div key={i} style={styles.guideCard}>
                                <div style={styles.guideEmoji}>{item.emoji}</div>
                                <h3 style={styles.guideFor}>{item.for}</h3>
                                <p style={styles.guideFlavour}>→ {item.flavour}</p>
                                <p style={styles.guideReason}>{item.reason}</p>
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
        marginBottom: 60,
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
    flavoursGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
        gap: 24,
        marginBottom: 80,
    },
    flavourCard: {
        background: "#fff",
        borderRadius: 16,
        overflow: "hidden",
        boxShadow: "0 4px 20px rgba(90,30,0,0.08)",
        transition: "all 0.3s ease",
        cursor: "pointer",
    },
    flavourTop: {
        padding: "30px 20px",
        textAlign: "center",
        minHeight: 140,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
    },
    flavourEmoji: {
        fontSize: 80,
        lineHeight: 1,
    },
    flavourBody: {
        padding: 20,
    },
    flavourName: {
        margin: "0 0 8px",
        fontSize: 18,
        fontWeight: 900,
        color: "#2D0A00",
    },
    flavourDesc: {
        margin: "0 0 12px",
        fontSize: 13,
        color: "#7A4030",
        lineHeight: 1.5,
    },
    flavourTaste: {
        marginBottom: 12,
    },
    tasteLabel: {
        fontSize: 11,
        fontWeight: 700,
        color: "#999",
        textTransform: "uppercase",
    },
    tasteValue: {
        margin: "4px 0 0",
        fontSize: 12,
        color: "#666",
        fontStyle: "italic",
    },
    flavourFooter: {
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
        background: "transparent",
        border: "2px solid #000",
        borderRadius: 6,
        padding: 6,
        fontSize: 11,
        fontWeight: 900,
        color: "#000",
        cursor: "pointer",
        transition: "all 0.2s",
    },
    selectionGuide: {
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
    guideGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: 24,
    },
    guideCard: {
        padding: 24,
        background: "linear-gradient(135deg, #FFF8F0, #FFE8D0)",
        borderRadius: 12,
        textAlign: "center",
    },
    guideEmoji: {
        fontSize: 48,
        marginBottom: 12,
    },
    guideFor: {
        margin: "0 0 8px",
        fontSize: 16,
        fontWeight: 900,
        color: "#2D0A00",
    },
    guideFlavour: {
        margin: "8px 0",
        fontSize: 13,
        fontWeight: 700,
        color: "#3D1200",
    },
    guideReason: {
        margin: "8px 0 0",
        fontSize: 12,
        color: "#666",
        fontStyle: "italic",
    },
};
