import React, { useState, useEffect, useRef, useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { apiClient } from "../api/client";

export default function Home() {
    const [products, setProducts] = useState([]);
    const [reviews] = useState([
        { name: "Priya Sharma", text: "The Silk variant literally melts on your tongue. Nothing compares!", stars: 5, city: "Mumbai" },
        { name: "Rahul Verma", text: "Dairy Milk Oreo is my absolute go-to snack. Bought 10 bars last week!", stars: 5, city: "Delhi" },
        { name: "Ananya Iyer", text: "The packaging is gorgeous and the chocolate tastes even better. Love it!", stars: 5, city: "Chennai" },
        { name: "Arjun Patel", text: "Fruit & Nut has been my childhood favourite. Still the best combo ever!", stars: 5, city: "Ahmedabad" },
    ]);
    const [currentReview, setCurrentReview] = useState(0);
    const [heroVisible, setHeroVisible] = useState(false);
    const [addedMap, setAddedMap] = useState({});
    const { addToCart } = useContext(CartContext);
    const heroRef = useRef(null);

    useEffect(() => {
        setTimeout(() => setHeroVisible(true), 100);
    }, []);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentReview((p) => (p + 1) % reviews.length);
        }, 3500);
        return () => clearInterval(timer);
    }, [reviews.length]);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const data = await apiClient.getAllProducts({ limit: 6 });
                if (data.success && data.products) {
                    setProducts(data.products);
                }
            } catch (err) {
                console.warn("Could not fetch products:", err);
            }
        };
        fetchProducts();
    }, []);

    const handleAddToCart = (product) => {
        addToCart(product, 1);
        setAddedMap((m) => ({ ...m, [product._id]: true }));
        setTimeout(() => setAddedMap((m) => ({ ...m, [product._id]: false })), 1500);
    };

    const navLinks = ["Home", "Products", "Story", "Flavours", "Gifting", "Contact"];

    return (
        <div style={styles.root}>
            <style>{globalCSS}</style>

            {/* HERO */}
            <section style={styles.hero} ref={heroRef}>
                <div style={styles.heroBg} />
                <div
                    style={{
                        ...styles.heroContent,
                        opacity: heroVisible ? 1 : 0,
                        transform: heroVisible ? "none" : "translateY(40px)",
                        transition: "all 1s ease",
                    }}
                >
                    <div style={styles.heroBadge} className="pulse-badge">
                        India's Most Loved Chocolate
                    </div>
                    <h1 style={styles.heroTitle}>
                        <span style={styles.heroTitleLine1}>Pure Joy</span>
                        <br />
                        <span style={styles.heroTitleLine2}>In Every Bite</span>
                    </h1>
                    <p style={styles.heroSub}>
                        Crafted with the world's finest cocoa beans, Dairy Milk has been melting hearts since
                        1905. Discover the richest, silkiest chocolate experience you'll ever taste.
                    </p>
                    <div style={styles.heroBtns}>
                        <Link to="/products" style={styles.btnPrimary}>
                            Shop Now
                        </Link>
                        <Link to="/story" style={styles.btnGhost}>
                            Watch Story
                        </Link>
                    </div>
                    <div style={styles.heroStats}>
                        {[["50M+", "Happy Customers"], ["100+", "Years of Joy"], ["30+", "Delicious Flavours"]].map(function (item) {
                            return (
                                <div key={item[0]} style={styles.heroStat}>
                                    <span style={styles.heroStatNum}>{item[0]}</span>
                                    <span style={styles.heroStatLabel}>{item[1]}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>
                <div style={styles.heroChoc} className="choc-float">
                    <div style={styles.bigChoc}>🍫</div>
                    <div style={styles.chocGlow} />
                </div>
                <div style={styles.heroWave}>
                    <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="#FFF8F0" />
                    </svg>
                </div>
            </section>

            {/* PRODUCTS */}
            <section style={styles.section}>
                <div style={styles.sectionHead}>
                    <span style={styles.sectionTag}>Our Range</span>
                    <h2 style={styles.sectionTitle}>Explore Every Flavour</h2>
                    <p style={styles.sectionSub}>
                        From classic milk chocolate to exotic new flavours - there's a Dairy Milk for every mood.
                    </p>
                </div>
                <div style={styles.productsGrid}>
                    {products.length > 0 ? products.map(function (p, i) {
                        return (
                            <div
                                key={p._id}
                                style={{ ...styles.productCard, animationDelay: (i * 0.1) + "s" }}
                                className="product-card"
                            >
                                <div
                                    style={{
                                        ...styles.productTop,
                                        background: "linear-gradient(135deg, " + (p.color || "#6B2D0E") + "22, " + (p.color || "#6B2D0E") + "44)",
                                    }}
                                >
                                    <span style={styles.productTag}>{p.tag || "NEW"}</span>
                                    <div style={styles.productEmoji} className="product-emoji">
                                        {p.emoji || "🍫"}
                                    </div>
                                </div>
                                <div style={styles.productBody}>
                                    <h3 style={styles.productName}>{p.name}</h3>
                                    <p style={styles.productDesc}>{p.description}</p>
                                    <div style={styles.productMeta}>
                                        <span style={styles.productWeight}>{p.weight}</span>
                                        <span style={styles.productPrice}>Rs.{p.price}</span>
                                    </div>
                                    <button
                                        style={addedMap[p._id] ? { ...styles.addBtn, ...styles.addBtnAdded } : styles.addBtn}
                                        className="add-btn"
                                        onClick={() => handleAddToCart(p)}
                                    >
                                        {addedMap[p._id] ? "Added!" : "Add to Cart"}
                                    </button>
                                </div>
                            </div>
                        );
                    }) : <p style={{ gridColumn: "1/-1", textAlign: "center" }}>Loading products...</p>}
                </div>
                <div style={{ textAlign: "center", marginTop: 40 }}>
                    <Link to="/products" style={styles.btnPrimary}>
                        View All Products
                    </Link>
                </div>
            </section>

            {/* STORY */}
            <section style={styles.storySection}>
                <div style={styles.storyContent}>
                    <span style={styles.sectionTag}>Our Heritage</span>
                    <h2 style={styles.storyTitle}>A Century of Sweetness</h2>
                    <p style={styles.storyText}>
                        It all began in 1905 when Cadbury created the first Dairy Milk bar - a revolutionary
                        recipe using more milk than any chocolate before it. Over 100 years later, the same
                        passion for perfection drives every single bar we make.
                    </p>
                    <p style={styles.storyText}>
                        From the lush cocoa farms of Ghana to your hands, every step of our journey is guided
                        by our promise: <strong>Glass and a Half of Full Cream Milk in Every Half Pound.</strong>
                    </p>
                    <Link to="/story" style={styles.btnPrimary}>
                        Read Our Story
                    </Link>
                </div>
            </section>

            {/* REVIEWS */}
            <section style={styles.reviewSection}>
                <div style={styles.sectionHead2}>
                    <span style={styles.sectionTag2}>Customer Love</span>
                    <h2 style={styles.sectionTitle2}>What People Say</h2>
                </div>
                <div style={styles.reviewCarousel}>
                    <div style={styles.reviewCard}>
                        <div style={styles.reviewStars}>
                            {'⭐'.repeat(reviews[currentReview].stars)}
                        </div>
                        <p style={styles.reviewText}>
                            "{reviews[currentReview].text}"
                        </p>
                        <div style={styles.reviewAuthor}>
                            <strong>{reviews[currentReview].name}</strong>
                            {' - ' + reviews[currentReview].city}
                        </div>
                    </div>
                </div>
                <div style={styles.reviewDots}>
                    {reviews.map((_, i) => (
                        <button
                            key={i}
                            style={i === currentReview ? { ...styles.dot, ...styles.dotActive } : styles.dot}
                            onClick={() => setCurrentReview(i)}
                        />
                    ))}
                </div>
            </section>

            {/* NEWSLETTER */}
            <section style={styles.newsletterSection}>
                <div style={styles.newsletterInner}>
                    <h2 style={styles.newsletterTitle}>Stay Sweet, Stay Updated</h2>
                    <p style={styles.newsletterSub}>
                        Get exclusive offers, new flavour launches and behind-the-scenes stories.
                    </p>
                    <div style={styles.newsletterForm}>
                        <input
                            style={styles.emailInput}
                            type="email"
                            placeholder="Enter your email address..."
                        />
                        <button style={styles.btnPrimary}>Subscribe</button>
                    </div>
                </div>
            </section>

            {/* FOOTER */}
            <footer style={styles.footer}>
                <div style={styles.footerTop}>
                    <div style={styles.footerBrand}>
                        <div style={styles.logo}>
                            <span style={styles.logoIcon}>🍫</span>
                            <span style={{ ...styles.logoText, color: "#fff" }}>Dairy Milk</span>
                        </div>
                        <p style={styles.footerTagline}>
                            A Glass and a Half in Every Bar.
                            <br />
                            Joy in Every Bite Since 1905.
                        </p>
                    </div>
                    {[
                        { title: "Products", links: ["Dairy Milk Silk", "Crackle", "Fruit and Nut", "Caramel", "Oreo", "Dark"] },
                        { title: "Company", links: ["About Us", "Our Story", "Sustainability", "Careers", "Press"] },
                        { title: "Support", links: ["FAQs", "Contact Us", "Track Order", "Returns", "Store Locator"] },
                    ].map(function (col) {
                        return (
                            <div key={col.title} style={styles.footerCol}>
                                <h4 style={styles.footerColTitle}>{col.title}</h4>
                                {col.links.map(function (l) {
                                    return (
                                        <button key={l} style={styles.footerLink}>
                                            {l}
                                        </button>
                                    );
                                })}
                            </div>
                        );
                    })}
                </div>
                <div style={styles.footerBottom}>
                    <span>2025 Dairy Milk India. All Rights Reserved.</span>
                </div>
            </footer>
        </div>
    );
}

const styles = {
    root: { fontFamily: "Georgia, serif", background: "#FFF8F0", color: "#1A0A00", overflowX: "hidden" },
    hero: { position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", overflow: "hidden", background: "linear-gradient(135deg, #3D1200 0%, #7A2D00 40%, #C05010 100%)" },
    heroBg: { position: "absolute", inset: 0, opacity: 0.07, backgroundImage: "radial-gradient(circle at 20% 50%, #FFD700 0%, transparent 50%), radial-gradient(circle at 80% 20%, #FF6B35 0%, transparent 40%)" },
    heroContent: { position: "relative", zIndex: 2, maxWidth: 620, padding: "120px 60px 80px" },
    heroBadge: { display: "inline-block", background: "rgba(255,210,140,0.2)", border: "1px solid rgba(255,210,140,0.4)", borderRadius: 24, padding: "6px 18px", fontSize: 13, color: "#FFD28C", fontWeight: 700, marginBottom: 24, letterSpacing: "0.5px" },
    heroTitle: { margin: "0 0 20px", lineHeight: 1.05 },
    heroTitleLine1: { display: "block", fontSize: 80, fontWeight: 900, color: "#FFD28C", letterSpacing: "-2px" },
    heroTitleLine2: { display: "block", fontSize: 80, fontWeight: 900, color: "#fff", letterSpacing: "-2px" },
    heroSub: { fontSize: 17, color: "rgba(255,240,220,0.85)", lineHeight: 1.7, marginBottom: 36, maxWidth: 500 },
    heroBtns: { display: "flex", gap: 16, marginBottom: 48 },
    heroStats: { display: "flex", gap: 40 },
    heroStat: { display: "flex", flexDirection: "column" },
    heroStatNum: { fontSize: 28, fontWeight: 900, color: "#FFD28C" },
    heroStatLabel: { fontSize: 12, color: "rgba(255,220,180,0.7)", fontWeight: 600, letterSpacing: "0.5px" },
    heroChoc: { position: "absolute", right: "8%", top: "50%", transform: "translateY(-50%)", zIndex: 2 },
    bigChoc: { fontSize: 200, lineHeight: 1, filter: "drop-shadow(0 30px 60px rgba(0,0,0,0.5))" },
    chocGlow: { position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,160,60,0.3) 0%, transparent 70%)", pointerEvents: "none" },
    heroWave: { position: "absolute", bottom: 0, left: 0, right: 0 },
    section: { padding: "100px 40px", maxWidth: 1200, margin: "0 auto" },
    sectionHead: { textAlign: "center", marginBottom: 64 },
    sectionTag: { display: "inline-block", background: "#FFE8D0", color: "#8B3C14", fontWeight: 800, fontSize: 11, padding: "4px 14px", borderRadius: 20, letterSpacing: "2px", textTransform: "uppercase", marginBottom: 16 },
    sectionTitle: { fontSize: 48, fontWeight: 900, color: "#2D0A00", letterSpacing: "-1px", margin: "8px 0 16px" },
    sectionSub: { fontSize: 17, color: "#6B4030", maxWidth: 560, margin: "0 auto", lineHeight: 1.6 },
    productsGrid: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 28 },
    productCard: { background: "#fff", borderRadius: 20, overflow: "hidden", boxShadow: "0 4px 20px rgba(90,30,0,0.08)", transition: "transform 0.3s, box-shadow 0.3s", cursor: "pointer" },
    productTop: { padding: "32px 24px 24px", position: "relative", textAlign: "center" },
    productTag: { position: "absolute", top: 14, right: 14, background: "#3D1200", color: "#FFD28C", fontSize: 10, fontWeight: 900, padding: "4px 10px", borderRadius: 8, letterSpacing: "1px" },
    productEmoji: { fontSize: 72, lineHeight: 1, display: "block" },
    productBody: { padding: "20px 24px 28px" },
    productName: { fontSize: 20, fontWeight: 900, color: "#2D0A00", margin: "0 0 8px" },
    productDesc: { fontSize: 14, color: "#7A4030", lineHeight: 1.6, marginBottom: 16 },
    productMeta: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 },
    productWeight: { fontSize: 12, color: "#9A7060", fontWeight: 600 },
    productPrice: { fontSize: 22, fontWeight: 900, color: "#3D1200" },
    addBtn: { width: "100%", background: "transparent", border: "2px solid #000", borderRadius: 10, padding: "12px", fontSize: 14, fontWeight: 900, color: "#000", cursor: "pointer", transition: "all 0.25s", letterSpacing: "0.5px" },
    addBtnAdded: { background: "#3D1200", border: "2px solid #3D1200", color: "#FFD28C" },
    storySection: { background: "linear-gradient(135deg, #FFF0E0, #FFE0C0)", padding: "100px 40px", maxWidth: 1200, margin: "0 auto", borderRadius: 20 },
    storyContent: { maxWidth: 600 },
    storyTitle: { fontSize: 44, fontWeight: 900, color: "#2D0A00", letterSpacing: "-1px", margin: "8px 0 20px" },
    storyText: { fontSize: 16, color: "#5A2D10", lineHeight: 1.8, marginBottom: 20 },
    reviewSection: { background: "#3D1200", padding: "100px 40px", textAlign: "center" },
    sectionHead2: { textAlign: "center", marginBottom: 64 },
    sectionTag2: { display: "inline-block", background: "rgba(255,232,208,0.15)", color: "#FFD28C", fontWeight: 800, fontSize: 11, padding: "4px 14px", borderRadius: 20, letterSpacing: "2px", textTransform: "uppercase", marginBottom: 16 },
    sectionTitle2: { fontSize: 48, fontWeight: 900, color: "#FFD28C", letterSpacing: "-1px", margin: "8px 0 16px" },
    reviewCarousel: { position: "relative", maxWidth: 640, margin: "0 auto" },
    reviewCard: { background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,200,120,0.2)", borderRadius: 24, padding: "48px 40px", transition: "all 0.5s ease" },
    reviewStars: { fontSize: 24, marginBottom: 20 },
    reviewText: { fontSize: 20, color: "#FFE4B0", lineHeight: 1.7, fontStyle: "italic", marginBottom: 24 },
    reviewAuthor: { color: "rgba(255,220,160,0.7)", fontSize: 14, fontWeight: 600 },
    reviewDots: { display: "flex", gap: 8, justifyContent: "center", marginTop: 28 },
    dot: { width: 10, height: 10, borderRadius: "50%", background: "rgba(255,200,120,0.3)", border: "none", cursor: "pointer", transition: "all 0.3s" },
    dotActive: { background: "#FFD28C", transform: "scale(1.3)" },
    newsletterSection: { background: "linear-gradient(135deg, #7A2D00, #3D1200)", padding: "80px 40px", textAlign: "center" },
    newsletterInner: { maxWidth: 600, margin: "0 auto" },
    newsletterTitle: { fontSize: 38, fontWeight: 900, color: "#FFD28C", marginBottom: 16, letterSpacing: "-1px" },
    newsletterSub: { color: "rgba(255,220,160,0.8)", fontSize: 16, marginBottom: 36, lineHeight: 1.6 },
    newsletterForm: { display: "flex", gap: 12, maxWidth: 480, margin: "0 auto" },
    emailInput: { flex: 1, background: "rgba(255,255,255,0.1)", border: "1.5px solid rgba(255,200,120,0.3)", borderRadius: 12, padding: "14px 18px", fontSize: 15, color: "#fff", outline: "none" },
    footer: { background: "#1A0500", color: "#fff", padding: "70px 40px 0" },
    footerTop: { display: "flex", gap: 60, maxWidth: 1200, margin: "0 auto 60px" },
    footerBrand: { flex: "0 0 240px" },
    footerTagline: { fontSize: 14, color: "rgba(255,220,160,0.6)", lineHeight: 1.7, margin: "16px 0 24px" },
    footerCol: { flex: "1 1 160px", display: "flex", flexDirection: "column", gap: 4 },
    footerColTitle: { fontSize: 13, fontWeight: 800, color: "#FFD28C", letterSpacing: "2px", textTransform: "uppercase", marginBottom: 12 },
    footerLink: { background: "none", border: "none", color: "rgba(255,220,160,0.6)", fontSize: 14, cursor: "pointer", textAlign: "left", padding: "5px 0", transition: "color 0.2s" },
    footerBottom: { borderTop: "1px solid rgba(255,255,255,0.08)", maxWidth: 1200, margin: "0 auto", padding: "24px 0", fontSize: 13, color: "rgba(255,200,140,0.5)" },
    btnPrimary: { background: "#FFD28C", border: "2px solid #FFD28C", borderRadius: 12, padding: "14px 30px", fontSize: 15, fontWeight: 900, color: "#2D0A00", cursor: "pointer", transition: "all 0.25s", letterSpacing: "0.3px", textDecoration: "none", display: "inline-block" },
    btnGhost: { background: "transparent", border: "2px solid #fff", borderRadius: 12, padding: "14px 30px", fontSize: 15, fontWeight: 900, color: "#fff", cursor: "pointer", transition: "all 0.25s", letterSpacing: "0.3px", textDecoration: "none", display: "inline-block" },
    logo: { display: "flex", alignItems: "center", gap: 10 },
    logoIcon: { fontSize: 32 },
    logoText: { fontSize: 22, fontWeight: 900, color: "#4A1500", letterSpacing: "-0.5px" },
};

const globalCSS = [
    "* { box-sizing: border-box; }",
    "@keyframes floatUp { 0% { transform: translateY(0) rotate(0deg); opacity: 0.15; } 100% { transform: translateY(-110vh) rotate(360deg); opacity: 0; } }",
    ".float-emoji { animation: floatUp 8s linear infinite; }",
    "@keyframes pulse { 0%, 100% { box-shadow: 0 0 0 0 rgba(255,210,140,0.4); } 50% { box-shadow: 0 0 0 12px rgba(255,210,140,0); } }",
    ".pulse-badge { animation: pulse 2.5s ease infinite; }",
    "@keyframes chocFloat { 0%, 100% { transform: translateY(-50%) rotate(-5deg); } 50% { transform: translateY(calc(-50% - 20px)) rotate(5deg); } }",
    ".choc-float { animation: chocFloat 4s ease-in-out infinite; }",
    "@keyframes cardIn { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }",
    ".product-card { animation: cardIn 0.6s ease forwards; }",
    ".product-emoji { transition: all 0.3s; }",
    ".product-card:hover .product-emoji { transform: scale(1.1) rotate(5deg); }",
    ".product-card:hover { transform: translateY(-8px); box-shadow: 0 12px 40px rgba(90,30,0,0.15); }",
].join("");
