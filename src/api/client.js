const API_BASE_URL = "http://localhost:5000/api";

export const apiClient = {
    // Products
    async getAllProducts(params = {}) {
        const query = new URLSearchParams(params).toString();
        const response = await fetch(`${API_BASE_URL}/products?${query}`);
        if (!response.ok) throw new Error("Failed to fetch products");
        return response.json();
    },

    async getProduct(id) {
        const response = await fetch(`${API_BASE_URL}/products/${id}`);
        if (!response.ok) throw new Error("Failed to fetch product");
        return response.json();
    },

    // Cart
    async addToCart(productId, quantity = 1, token) {
        const response = await fetch(`${API_BASE_URL}/cart`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ productId, quantity }),
        });
        if (!response.ok) throw new Error("Failed to add to cart");
        return response.json();
    },

    async getCart(token) {
        const response = await fetch(`${API_BASE_URL}/cart`, {
            headers: { Authorization: `Bearer ${token}` },
        });
        if (!response.ok) throw new Error("Failed to fetch cart");
        return response.json();
    },

    // Auth
    async register(name, email, password) {
        const response = await fetch(`${API_BASE_URL}/auth/register`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, password }),
        });
        if (!response.ok) throw new Error("Registration failed");
        return response.json();
    },

    async login(email, password) {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
        });
        if (!response.ok) throw new Error("Login failed");
        return response.json();
    },

    // Contact
    async sendContact(name, email, message) {
        const response = await fetch(`${API_BASE_URL}/contact`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, message }),
        });
        if (!response.ok) throw new Error("Failed to send message");
        return response.json();
    },
};
