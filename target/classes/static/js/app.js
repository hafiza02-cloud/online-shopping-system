let products = [];
let cart = JSON.parse(localStorage.getItem("shopeaseCart")) || [];


/* =========================================================
   LOAD ALL PRODUCTS
   ========================================================= */

async function loadProducts() {

    try {

        const response = await fetch("/api/products");

        if (!response.ok) {
            throw new Error("Failed to load products");
        }

        products = await response.json();

        displayProducts(products);

    } catch (error) {

        console.error("Product loading error:", error);

        const grid = document.getElementById("productGrid");

        grid.innerHTML = `
            <div style="
                grid-column:1/-1;
                text-align:center;
                padding:50px;
            ">
                <h3>Unable to load products</h3>
                <p>Please make sure ShopEase is running.</p>
            </div>
        `;
    }
}


/* =========================================================
   DISPLAY PRODUCTS
   ========================================================= */

function displayProducts(list) {

    const grid = document.getElementById("productGrid");

    if (!list || list.length === 0) {

        grid.innerHTML = `
            <div style="
                grid-column:1/-1;
                text-align:center;
                padding:50px;
            ">
                <h3>No products available</h3>
                <p>No products were found.</p>
            </div>
        `;

        return;
    }


    grid.innerHTML = list.map(product => {

        /*
         * IMPORTANT:
         * Product.image contains the exact filename
         * stored in the database.
         *
         * Example:
         * Men_watch_1.jpg
         * women_shoes_1.jpg
         * Coffee Mug_1.jpg
         */

        const imageName = String(product.image || "").trim();

        const imagePath =
            "/images/" +
            imageName
                .split("/")
                .map(part => encodeURIComponent(part))
                .join("/");


        return `

            <div class="product-card">

                <img
                    src="${imagePath}"
                    alt="${escapeHtml(product.name)}"
                    onerror="this.onerror=null; this.src='/images/women_top_1.jpg';"
                >

                <div class="product-info">

                    <div class="product-category">
                        ${escapeHtml(product.category)}
                    </div>

                    <h3 class="product-name">
                        ${escapeHtml(product.name)}
                    </h3>

                    <p class="product-description">
                        ${escapeHtml(product.description || "")}
                    </p>

                    <div class="product-bottom">

                        <span class="product-price">
                            ₹${Number(product.price).toFixed(2)}
                        </span>

                        <button
                            class="add-button"
                            onclick="addToCart(${product.id})">

                            Add to Cart

                        </button>

                    </div>

                </div>

            </div>

        `;

    }).join("");
}


/* =========================================================
   LOAD PRODUCTS BY CATEGORY
   ========================================================= */

async function loadCategory(category) {

    try {

        const response = await fetch(
            "/api/products/category/" +
            encodeURIComponent(category)
        );

        if (!response.ok) {
            throw new Error("Category loading failed");
        }

        const data = await response.json();

        displayProducts(data);

        document
            .getElementById("products")
            .scrollIntoView({
                behavior: "smooth"
            });

    } catch (error) {

        console.error("Category error:", error);
    }
}


/* =========================================================
   SEARCH PRODUCTS
   ========================================================= */

async function searchProducts() {

    const input =
        document.getElementById("searchInput");

    const name =
        input.value.trim();


    if (!name) {

        await loadProducts();

        return;
    }


    try {

        const response = await fetch(
            "/api/products/search?name=" +
            encodeURIComponent(name)
        );

        if (!response.ok) {
            throw new Error("Search failed");
        }

        const data = await response.json();

        displayProducts(data);

        document
            .getElementById("products")
            .scrollIntoView({
                behavior: "smooth"
            });

    } catch (error) {

        console.error("Search error:", error);
    }
}


/* =========================================================
   ADD TO CART
   ========================================================= */

function addToCart(id) {

    const product =
        products.find(item => item.id === id);


    if (!product) {

        console.error("Product not found:", id);

        return;
    }


    const existing =
        cart.find(item => item.id === id);


    if (existing) {

        existing.quantity++;

    } else {

        cart.push({

            id: product.id,

            name: product.name,

            price: product.price,

            image: product.image,

            quantity: 1

        });
    }


    saveCart();

    updateCart();

    openCart();
}


/* =========================================================
   SAVE CART
   ========================================================= */

function saveCart() {

    localStorage.setItem(
        "shopeaseCart",
        JSON.stringify(cart)
    );
}


/* =========================================================
   UPDATE CART
   ========================================================= */

function updateCart() {

    const cartItems =
        document.getElementById("cartItems");

    const cartCount =
        document.getElementById("cartCount");

    const cartTotal =
        document.getElementById("cartTotal");


    if (!cartItems || !cartCount || !cartTotal) {
        return;
    }


    const totalQuantity =
        cart.reduce(
            (total, item) =>
                total + item.quantity,
            0
        );


    cartCount.textContent =
        totalQuantity;


    if (cart.length === 0) {

        cartItems.innerHTML = `

            <div style="
                text-align:center;
                padding:50px 10px;
                color:#777;
            ">

                <div style="font-size:45px;">
                    🛒
                </div>

                <h3>
                    Your cart is empty
                </h3>

            </div>

        `;

        cartTotal.textContent = "0.00";

        return;
    }


    cartItems.innerHTML =
        cart.map(item => {

            const imageName =
                String(item.image || "").trim();

            const imagePath =
                "/images/" +
                imageName
                    .split("/")
                    .map(part => encodeURIComponent(part))
                    .join("/");


            return `

                <div class="cart-item">

                    <img
                        src="${imagePath}"
                        alt="${escapeHtml(item.name)}"
                        onerror="this.onerror=null; this.src='/images/women_top_1.jpg';"
                    >

                    <div class="cart-item-info">

                        <div class="cart-item-name">
                            ${escapeHtml(item.name)}
                        </div>

                        <div class="cart-item-price">
                            ₹${Number(item.price).toFixed(2)}
                        </div>

                        <div class="cart-controls">

                            <button
                                onclick="changeQuantity(${item.id}, -1)">
                                −
                            </button>

                            <span>
                                ${item.quantity}
                            </span>

                            <button
                                onclick="changeQuantity(${item.id}, 1)">
                                +
                            </button>

                        </div>

                        <button
                            class="remove-button"
                            onclick="removeFromCart(${item.id})">

                            Remove

                        </button>

                    </div>

                </div>

            `;

        }).join("");


    const total =
        cart.reduce(
            (sum, item) =>
                sum +
                Number(item.price) *
                item.quantity,
            0
        );


    cartTotal.textContent =
        total.toFixed(2);
}


/* =========================================================
   CHANGE CART QUANTITY
   ========================================================= */

function changeQuantity(id, amount) {

    const item =
        cart.find(item => item.id === id);


    if (!item) {
        return;
    }


    item.quantity += amount;


    if (item.quantity <= 0) {

        cart =
            cart.filter(
                item => item.id !== id
            );
    }


    saveCart();

    updateCart();
}


/* =========================================================
   REMOVE FROM CART
   ========================================================= */

function removeFromCart(id) {

    cart =
        cart.filter(
            item => item.id !== id
        );


    saveCart();

    updateCart();
}


/* =========================================================
   OPEN CART
   ========================================================= */

function openCart() {

    const cartPanel =
        document.getElementById("cartPanel");

    const overlay =
        document.getElementById("overlay");


    if (cartPanel) {
        cartPanel.classList.add("open");
    }

    if (overlay) {
        overlay.classList.add("open");
    }


    updateCart();
}


/* =========================================================
   CLOSE CART
   ========================================================= */

function closeCart() {

    const cartPanel =
        document.getElementById("cartPanel");

    const overlay =
        document.getElementById("overlay");


    if (cartPanel) {
        cartPanel.classList.remove("open");
    }

    if (overlay) {
        overlay.classList.remove("open");
    }
}


/* =========================================================
   CHECKOUT
   ========================================================= */

function checkout() {

    if (cart.length === 0) {

        alert("Your cart is empty.");

        return;
    }


    alert(
        "Checkout feature will be connected next."
    );
}


/* =========================================================
   ESCAPE HTML
   ========================================================= */

function escapeHtml(value) {

    return String(value)

        .replaceAll("&", "&amp;")

        .replaceAll("<", "&lt;")

        .replaceAll(">", "&gt;")

        .replaceAll('"', "&quot;")

        .replaceAll("'", "&#039;");
}


/* =========================================================
   SEARCH USING ENTER KEY
   ========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        const searchInput =
            document.getElementById("searchInput");


        if (searchInput) {

            searchInput.addEventListener(
                "keydown",
                function (event) {

                    if (event.key === "Enter") {

                        searchProducts();

                    }

                }
            );
        }


        /*
         * Load products when page opens.
         */

        loadProducts();

        updateCart();

    }
);
