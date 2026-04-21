import React, { useState, useEffect, useContext } from "react";
import { CartContext } from "../context/CartContext";
import { apiClient } from "../api/client";

export default function Products() {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("all");
    const [sort, setSort] = useState("name");
    const [addedMap, setAddedMap] = useState({});
    const [loading, setLoading] = useState(true);
    const { addToCart } = useContext(CartContext);

    const categories = ["all", "milk-chocolate", "dark-chocolate", "gift-pack"];

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                const data = await apiClient.getAllProducts({ limit: 100 });
                if (data.success && data.products) {
                    setProducts(data.products);
                }
            } catch (err) {
                console.warn("Could not fetch products:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    useEffect(() => {
        let filtered = [...products];

        // Search filter
        if (search) {
            filtered = filtered.filter((p) =>
                p.name.toLowerCase().includes(search.toLowerCase()) ||
                p.description.toLowerCase().includes(search.toLowerCase())
            );
        }

        // Category filter
        if (category !== "all") {
            filtered = filtered.filter((p) => p.category === category);
        }

        // Sort
        if (sort === "name") {
            filtered.sort((a, b) => a.name.localeCompare(b.name));
        } else if (sort === "price-low") {
            filtered.sort((a, b) => a.price - b.price);
        } else if (sort === "price-high") {
            filtered.sort((a, b) => b.price - a.price);
        }

        setFilteredProducts(filtered);
    }, [products, search, category, sort]);

    const handleAddToCart = (product) => {
        addToCart(product, 1);
        setAddedMap((m) => ({ ...m, [product._id]: true }));
        setTimeout(() => setAddedMap((m) => ({ ...m, [product._id]: false })), 1500);
    };

    return (
        <div style={styles.root}>
            <style>{globalCSS}</style>
            <div style={styles.container}>
                <h1 style={styles.title}>All Products</h1>
                <p style={styles.subtitle}>Discover our complete range of delicious chocolates</p>

                {/* FILTERS */}
                <div style={styles.filtersSection}>
                    <input
                        style={styles.searchInput}
                        type="text"
                        placeholder="Search products..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    <select
                        style={styles.select}
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        {categories.map((cat) => (
                            <option key={cat} value={cat}>
                                {cat === "all" ? "All Categories" : cat.replace("-", " ")}
                            </option>
                        ))}
                    </select>

                    <select
                        style={styles.select}
                        value={sort}
                        onChange={(e) => setSort(e.target.value)}
                    >
                        <option value="name">Sort by Name</option>
                        <option value="price-low">Price: Low to High</option>
                        <option value="price-high">Price: High to Low</option>
                    </select>
                </div>

                {/* PRODUCTS GRID */}
                {loading ? (
                    <p style={{ textAlign: "center", marginTop: 40 }}>Loading products...</p>
                ) : filteredProducts.length > 0 ? (
                    <div style={styles.productsGrid}>
                        {filteredProducts.map((product, i) => (
                            <div
                                key={product._id}
                                style={{ ...styles.productCard, animationDelay: (i * 0.05) + "s" }}
                                className="product-card"
                            >
                                <div
                                    style={{
                                        ...styles.productTop,
                                        background: `linear-gradient(135deg, ${product.color}22, ${product.color}44)`,
                                    }}
                                >
                                    {product.tag && <span style={styles.productTag}>{product.tag}</span>}
                                    <div style={styles.productEmoji} className="product-emoji">
                                        {product.emoji || "🍫"}
                                    </div>
                                </div>
                                <div style={styles.productBody}>
                                    <h3 style={styles.productName}>{product.name}</h3>
                                    <p style={styles.productDesc}>{product.description}</p>
                                    <div style={styles.productMeta}>
                                        <span style={styles.productWeight}>{product.weight}</span>
                                        <span style={styles.productPrice}>Rs.{product.price}</span>
                                    </div>
                                    <div style={styles.productFooter}>
                                        <div style={styles.rating}>
                                            {'⭐'.repeat(Math.floor(product.rating || 4))}
                                        </div>
                                        <button
                                            style={addedMap[product._id] ? { ...styles.addBtn, ...styles.addBtnAdded } : styles.addBtn}
                                            onClick={() => handleAddToCart(product)}
                                        >
                                            {addedMap[product._id] ? "✓ Added" : "Add Cart"}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p style={{ textAlign: "center", marginTop: 40, fontSize: 18, color: "#666" }}>
                        No products found matching your criteria.
                    </p>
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
        margin: "0 0 8px",
        letterSpacing: "-1px",
    },
    subtitle: {
        fontSize: 16,
        color: "#6B4030",
        marginBottom: 40,
    },
    filtersSection: {
        display: "flex",
        gap: 16,
        marginBottom: 40,
        flexWrap: "wrap",
        background: "#fff",
        padding: 20,
        borderRadius: 12,
        boxShadow: "0 2px 10px rgba(90,30,0,0.08)",
    },
    searchInput: {
        flex: 1,
        minWidth: 200,
        padding: "10px 16px",
        fontSize: 14,
        border: "1px solid #ddd",
        borderRadius: 8,
        outline: "none",
    },
    select: {
        padding: "10px 16px",
        fontSize: 14,
        border: "1px solid #ddd",
        borderRadius: 8,
        outline: "none",
        cursor: "pointer",
    },
    productsGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
        gap: 24,
    },
    productCard: {
        background: "#fff",
        borderRadius: 16,
        overflow: "hidden",
        boxShadow: "0 4px 20px rgba(90,30,0,0.08)",
        transition: "all 0.3s ease",
    },
    productTop: {
        padding: "24px 20px 16px",
        position: "relative",
        textAlign: "center",
        minHeight: 120,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
    },
    productTag: {
        position: "absolute",
        top: 10,
        right: 10,
        background: "#3D1200",
        color: "#FFD28C",
        fontSize: 10,
        fontWeight: 900,
        padding: "4px 8px",
        borderRadius: 6,
    },
    productEmoji: {
        fontSize: 60,
        lineHeight: 1,
    },
    productBody: {
        padding: "16px",
    },
    productName: {
        fontSize: 18,
        fontWeight: 900,
        color: "#2D0A00",
        margin: "0 0 6px",
    },
    productDesc: {
        fontSize: 13,
        color: "#7A4030",
        lineHeight: 1.5,
        marginBottom: 12,
        minHeight: 36,
    },
    productMeta: {
        display: "flex",
        justifyContent: "space-between",
        fontSize: 12,
        marginBottom: 12,
    },
    productWeight: {
        color: "#9A7060",
        fontWeight: 600,
    },
    productPrice: {
        fontSize: 18,
        fontWeight: 900,
        color: "#3D1200",
    },
    productFooter: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 10,
    },
    rating: {
        fontSize: 12,
    },
    addBtn: {
        flex: 1,
        background: "transparent",
        border: "2px solid #000",
        borderRadius: 8,
        padding: "8px",
        fontSize: 12,
        fontWeight: 900,
        color: "#000",
        cursor: "pointer",
        transition: "all 0.2s",
    },
    addBtnAdded: {
        background: "#3D1200",
        borderColor: "#3D1200",
        color: "#FFD28C",
    },
};

const globalCSS = `
  * { box-sizing: border-box; }
  @keyframes cardIn { 
    from { opacity: 0; transform: translateY(20px); } 
    to { opacity: 1; transform: translateY(0); } 
  }
  .product-card { animation: cardIn 0.5s ease forwards; }
  .product-emoji { transition: all 0.3s; }
  .product-card:hover { transform: translateY(-6px); box-shadow: 0 8px 30px rgba(90,30,0,0.15); }
  .product-card:hover .product-emoji { transform: scale(1.1) rotate(5deg); }
`;
