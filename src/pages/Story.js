import React from "react";

export default function Story() {
    return (
        <div style={styles.root}>
            <section style={styles.hero}>
                <h1 style={styles.title}>A Century of Sweetness</h1>
                <p style={styles.subtitle}>From 1905 to Today</p>
            </section>

            <div style={styles.container}>
                <div style={styles.timeline}>
                    {[
                        { year: "1905", event: "Dairy Milk is born", desc: "The world's first mass-produced chocolate bar using a revolutionary recipe with more milk than ever before." },
                        { year: "1920s", event: "Global Expansion", desc: "Dairy Milk becomes available across the British Empire and begins its journey to become the world's favorite chocolate." },
                        { year: "1960s", event: "Innovation Era", desc: "New varieties like Fruit & Nut and Hazelnut are introduced, expanding the Dairy Milk family." },
                        { year: "1990s", event: "Digital Age", desc: "Dairy Milk embraces modern marketing while maintaining its classic recipe that made it famous." },
                        { year: "2020s", event: "Sustainability Focus", desc: "Commitment to sustainable cocoa farming and eco-friendly packaging for a better future." },
                        { year: "Today", event: "Global Icon", desc: "Dairy Milk is enjoyed by millions across 70+ countries, spreading joy in every bite." },
                    ].map((item, i) => (
                        <div key={i} style={styles.timelineItem}>
                            <div style={styles.timelineYear}>{item.year}</div>
                            <div style={styles.timelineContent}>
                                <h3 style={styles.timelineEvent}>{item.event}</h3>
                                <p style={styles.timelineDesc}>{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <section style={styles.story}>
                    <h2 style={styles.sectionTitle}>Our Promise</h2>
                    <p style={styles.storyText}>
                        Since 1905, Dairy Milk has been committed to a simple promise:
                        <strong> "A Glass and a Half of Full Cream Milk in Every Half Pound."</strong>
                    </p>
                    <p style={styles.storyText}>
                        This isn't just a slogan - it's a guarantee. Every Dairy Milk bar you enjoy today
                        contains the same high-quality milk that made it famous over a century ago. We source
                        our cocoa from sustainable farms across Ghana, Ecuador, and Madagascar, ensuring both
                        quality and responsibility.
                    </p>
                    <p style={styles.storyText}>
                        Our team of expert chocolatiers has perfected the recipe over generations, balancing
                        the richness of premium cocoa with the creaminess of real milk. It's why Dairy Milk
                        melts on your tongue like no other chocolate.
                    </p>
                </section>

                <section style={styles.values}>
                    <h2 style={styles.sectionTitle}>Our Values</h2>
                    <div style={styles.valuesGrid}>
                        {[
                            { icon: "🥛", title: "Quality", desc: "Only the finest milk and cocoa in every bar" },
                            { icon: "🌍", title: "Sustainability", desc: "Ethical sourcing and eco-friendly practices" },
                            { icon: "💚", title: "Community", desc: "Supporting farmers and local communities" },
                            { icon: "✨", title: "Innovation", desc: "Continuously creating new flavors and experiences" },
                        ].map((value, i) => (
                            <div key={i} style={styles.valueCard}>
                                <div style={styles.valueIcon}>{value.icon}</div>
                                <h3 style={styles.valueTitle}>{value.title}</h3>
                                <p style={styles.valueDesc}>{value.desc}</p>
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
    timeline: {
        marginBottom: 80,
    },
    timelineItem: {
        display: "grid",
        gridTemplateColumns: "120px 1fr",
        gap: 30,
        marginBottom: 40,
        paddingBottom: 40,
        borderBottom: "1px solid #e0e0e0",
    },
    timelineYear: {
        fontSize: 24,
        fontWeight: 900,
        color: "#3D1200",
    },
    timelineContent: {},
    timelineEvent: {
        margin: "0 0 8px",
        fontSize: 20,
        fontWeight: 900,
        color: "#2D0A00",
    },
    timelineDesc: {
        margin: 0,
        fontSize: 14,
        color: "#666",
        lineHeight: 1.6,
    },
    story: {
        background: "#fff",
        padding: 40,
        borderRadius: 16,
        boxShadow: "0 4px 20px rgba(90,30,0,0.08)",
        marginBottom: 60,
    },
    sectionTitle: {
        fontSize: 32,
        fontWeight: 900,
        color: "#2D0A00",
        marginBottom: 24,
        textAlign: "center",
    },
    storyText: {
        fontSize: 16,
        color: "#5A2D10",
        lineHeight: 1.8,
        marginBottom: 16,
    },
    values: {},
    valuesGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: 24,
    },
    valueCard: {
        background: "#fff",
        padding: 30,
        borderRadius: 16,
        textAlign: "center",
        boxShadow: "0 4px 20px rgba(90,30,0,0.08)",
    },
    valueIcon: {
        fontSize: 48,
        marginBottom: 16,
    },
    valueTitle: {
        fontSize: 18,
        fontWeight: 900,
        color: "#2D0A00",
        margin: "0 0 8px",
    },
    valueDesc: {
        fontSize: 13,
        color: "#666",
        margin: 0,
        lineHeight: 1.5,
    },
};
