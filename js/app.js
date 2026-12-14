
// AI-assisted (ChatGPT), checked by me

let products = [];
let selectedCategory = "All";

async function loadProducts() {
    const status = document.getElementById("status");

    try {
        status.textContent = "Loading products...";

        const response = await fetch("data/products.json");

        if (!response.ok) {
            throw new Error("Unable to load products");
        }

        products = await response.json();

        displayProducts(products);

    } catch (error) {
        console.error("Error:", error);
        status.textContent = "Unable to load products. Please try again.";
    }
}

function displayProducts(productList) {
    const productGrid = document.getElementById("product-grid");

    productGrid.innerHTML = "";

    document.getElementById("result-count").textContent =
        `Showing ${productList.length} products`;

    const status = document.getElementById("status");

    if (productList.length === 0) {
        status.textContent = "No products found. Try another search.";
        return;
    } else {
        status.textContent = "";
    }

    productList.forEach(product => {
        const article = document.createElement("article");

        article.innerHTML = `
            <img
                src="${product.image}"
                alt="${product.name}"
                class="product-image"
                loading="lazy"
            >

            <h3>${product.name}</h3>

            <p>Category: ${product.category}</p>

            <p>Price: ₹${product.price.toFixed(2)}</p>

            <p>${product.inStock ? "In Stock" : "Out of Stock"}</p>

           <button
    ${!product.inStock ? "disabled" : ""}
    onclick='addToCart(${JSON.stringify(product)})'
>
    Add to Cart
</button>
        `;

        productGrid.appendChild(article);
    });
}

function applyFilters() {
    const searchText = document
        .getElementById("search-input")
        .value.toLowerCase();

    const filteredProducts = products.filter(product => {
        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

       const matchesSearch =
    product.name.toLowerCase().includes(searchText) ||
    product.category.toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;
    });

    displayProducts(filteredProducts);
}

// AI-assisted (ChatGPT), checked by me
function filterByCategory(category) {
    selectedCategory = category;

    const buttons = document.querySelectorAll("#filter-buttons button");

    buttons.forEach(button => {
        const isSelected = button.textContent.trim() === category;
        button.setAttribute("aria-pressed", isSelected);
    });

    applyFilters();
}

function searchProducts() {
    applyFilters();
}

loadProducts();
