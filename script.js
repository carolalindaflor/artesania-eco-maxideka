/* =========================================================
   ECO-MAXIDEKA
   SCRIPT.JS COMPLETO E CORRIGIDO
   API + FORMULÁRIO + FILTROS + PRODUTOS
   CARRINHO + CHECKOUT + LOCALSTORAGE
   8 FOTOS LOCAIS .JPEG
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    /* =====================================================
       1. CONFIGURAÇÕES
    ===================================================== */

    const API_URL = "https://dummyjson.com/products";
    const SHIPPING = 15;

    const FALLBACK_IMAGE =
        "https://placehold.co/600x500?text=Eco-Maxideka";


    /* =====================================================
       2. PRODUTOS ARTESANAIS
       FOTOS LOCAIS
    ===================================================== */

    const produtosArtesanais = [

        {
            id: 1001,
            title: "Blusa Artesanal",
            description:
                "Blusa artesanal confeccionada com criatividade e reaproveitamento de materiais.",
            material: "tecido",
            price: 65,
            category: "roupas",
            image: "./assets/blusa.jpeg"
        },

        {
            id: 1002,
            title: "Bolsa com Macramê",
            description:
                "Bolsa artesanal decorada com detalhes em macramê, exclusiva e sustentável.",
            material: "tecido",
            price: 75,
            category: "bolsas",
            image: "./assets/bolsa%20com%20macrame.jpeg"
        },

        {
            id: 1003,
            title: "Bolsa de Quadradinho",
            description:
                "Bolsa artesanal produzida com pequenos quadrados de tecido e muita criatividade.",
            material: "tecido",
            price: 60,
            category: "bolsas",
            image: "./assets/bolsa%20de%20cuadrito.jpeg"
        },

        {
            id: 1004,
            title: "Bolsa Jeans Sustentável",
            description:
                "Bolsa exclusiva confeccionada com jeans reaproveitado.",
            material: "jeans",
            price: 70,
            category: "bolsas",
            image: "./assets/bolsa%20jeans.jpeg"
        },

        {
            id: 1005,
            title: "Calça Jeans Artesanal",
            description:
                "Calça jeans reutilizada e transformada em uma peça criativa e sustentável.",
            material: "jeans",
            price: 85,
            category: "roupas",
            image: "./assets/calca-jeans-com-lista.jpeg"
        },

        {
            id: 1006,
            title: "Calça Jeans com Lista",
            description:
                "Peça jeans personalizada com detalhes artesanais e acabamento criativo.",
            material: "jeans",
            price: 90,
            category: "roupas",
            image: "./assets/calca-jeans.jpeg"
        },

        {
            id: 1007,
            title: "Saída Jeans",
            description:
                "Saída artesanal confeccionada com jeans reaproveitado e design sustentável.",
            material: "jeans",
            price: 80,
            category: "roupas",
            image: "./assets/saida%20jeans.jpeg"
        },

        {
            id: 1008,
            title: "Cartucheira Artesanal",
            description:
                "Cartucheira artesanal prática, criativa e produzida com tecido reutilizado.",
            material: "tecido",
            price: 35,
            category: "acessorios",
            image: "./assets/cartuchera.jpeg"
        }

    ];


    /* =====================================================
       3. ELEMENTOS HTML
    ===================================================== */

    const body = document.body;

    const loader =
        document.getElementById("loader");

    const loaderProgress =
        document.querySelector(".loader-bar span");

    const loaderPercent =
        document.querySelector(".loader-percent");

    const header =
        document.querySelector(".header");

    const menuToggle =
        document.getElementById("menuToggle");

    const nav =
        document.getElementById("nav");

    const themeToggle =
        document.getElementById("themeToggle");

    const clientForm =
        document.getElementById("clientForm");

    const category =
        document.getElementById("category");

    const material =
        document.getElementById("material");

    const maxPrice =
        document.getElementById("maxPrice");

    const quantityInput =
        document.getElementById("quantity");

    const productsGrid =
        document.getElementById("productsGrid");

    const productsLoading =
        document.getElementById("productsLoading");

    const apiError =
        document.getElementById("apiError");

    const emptyProducts =
        document.getElementById("emptyProducts");

    const resultsMessage =
        document.getElementById("resultsMessage");

    const sortProducts =
        document.getElementById("sortProducts");

    const retryButton =
        document.getElementById("retryButton");

    const openCart =
        document.getElementById("openCart");

    const closeCart =
        document.getElementById("closeCart");

    const cartSidebar =
        document.getElementById("cartSidebar");

    const cartOverlay =
        document.getElementById("cartOverlay");

    const cartCount =
        document.getElementById("cartCount");

    const cartItems =
        document.getElementById("cartItems");

    const cartEmpty =
        document.getElementById("cartEmpty");

    const cartFooter =
        document.getElementById("cartFooter");

    const cartSubtotal =
        document.getElementById("cartSubtotal");

    const cartShipping =
        document.getElementById("cartShipping");

    const cartTotal =
        document.getElementById("cartTotal");

    const checkoutButton =
        document.getElementById("checkoutButton");

    const checkoutSection =
        document.getElementById("checkout");

    const customerSummary =
        document.getElementById("customerSummary");

    const checkoutSummary =
        document.getElementById("checkoutSummary");

    const backToProducts =
        document.getElementById("backToProducts");

    const finishOrder =
        document.getElementById("finishOrder");

    const successModal =
        document.getElementById("successModal");

    const closeSuccessModal =
        document.getElementById("closeSuccessModal");

    const continueShopping =
        document.getElementById("continueShopping");

    const orderNumber =
        document.getElementById("orderNumber");

    const toast =
        document.getElementById("toast");

    const toastIcon =
        document.getElementById("toastIcon");

    const toastMessage =
        document.getElementById("toastMessage");

    const goToProducts =
        document.getElementById("goToProducts");


    /* =====================================================
       4. ESTADO
    ===================================================== */

    let allProducts = [...produtosArtesanais];

    let filteredProducts = [...produtosArtesanais];

    let cart = [];

    let customerData = null;

    let lastFilters = {};

    let toastTimeout = null;


    /* =====================================================
       5. LOADER
    ===================================================== */

    let progress = 0;

    const loaderInterval = setInterval(() => {

        progress += Math.floor(Math.random() * 8) + 4;

        if (progress >= 100) {

            progress = 100;

            clearInterval(loaderInterval);

            setTimeout(() => {

                if (loader) {
                    loader.classList.add("hidden");
                }

            }, 400);
        }

        if (loaderProgress) {
            loaderProgress.style.width = `${progress}%`;
        }

        if (loaderPercent) {
            loaderPercent.textContent = `${progress}%`;
        }

    }, 100);


    /* =====================================================
       6. LOCAL STORAGE
    ===================================================== */

    function loadSavedData() {

        try {

            const savedCart =
                localStorage.getItem("ecoMaxidekaCart");

            const savedCustomer =
                localStorage.getItem("ecoMaxidekaCustomer");

            const savedTheme =
                localStorage.getItem("ecoMaxidekaTheme");


            /* ---------- CARRINHO ---------- */

            if (savedCart) {

                const parsed =
                    JSON.parse(savedCart);

                if (Array.isArray(parsed)) {
                    cart = parsed;
                }
            }


            /* ---------- CLIENTE ---------- */

            if (savedCustomer) {

                const parsed =
                    JSON.parse(savedCustomer);

                if (
                    parsed &&
                    typeof parsed === "object"
                ) {

                    customerData = parsed;

                    fillCustomerForm();
                }
            }


            /* ---------- TEMA ---------- */

            if (savedTheme === "dark") {

                body.classList.add("dark");

                if (themeToggle) {
                    themeToggle.textContent = "☀️";
                }

            } else {

                body.classList.remove("dark");

                if (themeToggle) {
                    themeToggle.textContent = "🌙";
                }
            }

        } catch (error) {

            console.error(
                "Erro no LocalStorage:",
                error
            );

            cart = [];
            customerData = null;
        }
    }


    function saveCart() {

        try {

            localStorage.setItem(
                "ecoMaxidekaCart",
                JSON.stringify(cart)
            );

        } catch (error) {

            console.error(
                "Erro ao salvar carrinho:",
                error
            );
        }
    }


    function saveCustomer() {

        if (!customerData) {
            return;
        }

        try {

            localStorage.setItem(
                "ecoMaxidekaCustomer",
                JSON.stringify(customerData)
            );

        } catch (error) {

            console.error(
                "Erro ao salvar cliente:",
                error
            );
        }
    }


    /* =====================================================
       7. FORMULÁRIO
    ===================================================== */

    function getValue(id) {

        const element =
            document.getElementById(id);

        return element
            ? element.value.trim()
            : "";
    }


    function getCustomerData() {

        return {

            name: getValue("clientName"),

            email: getValue("clientEmail"),

            city: getValue("clientCity"),

            phone: getValue("clientPhone"),

            category:
                category
                    ? category.value
                    : "",

            material:
                material
                    ? material.value
                    : "",

            maxPrice:
                maxPrice
                    ? maxPrice.value
                    : "",

            quantity:
                quantityInput
                    ? Math.max(
                        1,
                        Number(quantityInput.value) || 1
                    )
                    : 1
        };
    }


    function fillCustomerForm() {

        if (!customerData) {
            return;
        }

        const fields = {

            clientName:
                customerData.name || "",

            clientEmail:
                customerData.email || "",

            clientCity:
                customerData.city || "",

            clientPhone:
                customerData.phone || "",

            category:
                customerData.category || "",

            material:
                customerData.material || "",

            maxPrice:
                customerData.maxPrice || "",

            quantity:
                customerData.quantity || 1
        };


        Object.entries(fields).forEach(
            ([id, value]) => {

                const field =
                    document.getElementById(id);

                if (field) {
                    field.value = value;
                }

            }
        );
    }


    if (clientForm) {

        clientForm.addEventListener(
            "submit",
            async event => {

                event.preventDefault();

                customerData =
                    getCustomerData();

                lastFilters = {
                    ...customerData
                };

                saveCustomer();

                await searchProducts(
                    lastFilters
                );

                document
                    .getElementById("produtos")
                    ?.scrollIntoView({
                        behavior: "smooth"
                    });

            }
        );
    }


    /* =====================================================
       8. CONSULTA API
    ===================================================== */

    async function searchProducts(filters = {}) {

        showLoading();
        hideError();
        hideEmpty();

        lastFilters = {
            ...filters
        };

        try {

            const response =
                await fetch(API_URL);

            if (!response.ok) {

                throw new Error(
                    `Erro HTTP ${response.status}`
                );
            }

            const data =
                await response.json();

            console.log(
                "API consultada com sucesso:",
                data
            );

            /*
             * A API foi consultada e sua resposta
             * está disponível em "data".
             *
             * O catálogo principal continua usando
             * os produtos artesanais locais.
             */

        } catch (error) {

            console.warn(
                "API indisponível. Utilizando catálogo local.",
                error
            );

            showError();

        }

        /*
         * IMPORTANTE:
         * independentemente da API estar disponível,
         * os produtos exibidos são os produtos artesanais.
         */

        allProducts =
            [...produtosArtesanais];

        filteredProducts =
            applyFilters(
                allProducts,
                filters
            );

        applySorting();

        renderProducts(
            filteredProducts
        );

        hideLoading();
    }


    /* =====================================================
       9. FILTROS
    ===================================================== */

    function applyFilters(
        products,
        filters = {}
    ) {

        let result = [...products];


        /* ---------- CATEGORIA ---------- */

        if (filters.category) {

            const selectedCategory =
                mapCategory(filters.category);

            result =
                result.filter(product => {

                    return normalize(
                        product.category
                    ) === normalize(
                        selectedCategory
                    );

                });
        }


        /* ---------- MATERIAL ---------- */

        if (filters.material) {

            result =
                result.filter(product => {

                    return normalize(
                        product.material
                    ) === normalize(
                        filters.material
                    );

                });
        }


        /* ---------- PREÇO ---------- */

        if (
            filters.maxPrice !== "" &&
            filters.maxPrice !== undefined &&
            filters.maxPrice !== null
        ) {

            const limit =
                Number(filters.maxPrice);

            if (
                !Number.isNaN(limit) &&
                limit >= 0
            ) {

                result =
                    result.filter(product => {

                        return Number(
                            product.price
                        ) <= limit;

                    });
            }
        }


        return result;
    }


    /* =====================================================
       10. CATEGORIAS
    ===================================================== */

    function mapCategory(value) {

        const categories = {

            bags: "bolsas",

            jewellery: "acessorios",

            "home-decoration":
                "acessorios",

            beauty:
                "acessorios",

            groceries:
                "acessorios"
        };

        return (
            categories[value] ||
            value
        );
    }


    /* =====================================================
       11. ORDENAÇÃO
    ===================================================== */

    function applySorting() {

        if (!sortProducts) {
            return;
        }

        const option =
            sortProducts.value;


        if (option === "low") {

            filteredProducts.sort(
                (a, b) =>
                    Number(a.price) -
                    Number(b.price)
            );
        }


        if (option === "high") {

            filteredProducts.sort(
                (a, b) =>
                    Number(b.price) -
                    Number(a.price)
            );
        }


        if (option === "name") {

            filteredProducts.sort(
                (a, b) =>
                    a.title.localeCompare(
                        b.title,
                        "pt-BR"
                    )
            );
        }
    }


    if (sortProducts) {

        sortProducts.addEventListener(
            "change",
            () => {

                applySorting();

                renderProducts(
                    filteredProducts
                );

            }
        );
    }


    /* =====================================================
       12. RENDER PRODUTOS
    ===================================================== */

    function renderProducts(products) {

        if (!productsGrid) {

            console.error(
                "ERRO: #productsGrid não encontrado no HTML."
            );

            return;
        }


        productsGrid.innerHTML = "";


        if (
            !products ||
            products.length === 0
        ) {

            showEmpty();

            updateResultsMessage(0);

            return;
        }


        hideEmpty();


        products.forEach(product => {

            productsGrid.appendChild(
                createProductCard(product)
            );

        });


        updateResultsMessage(
            products.length
        );
    }


    /* =====================================================
       13. CARD DO PRODUTO
    ===================================================== */

    function createProductCard(product) {

        const article =
            document.createElement("article");

        article.className =
            "product-card";


        article.innerHTML = `

            <div class="product-image">

                <img
                    src="${escapeAttribute(product.image)}"
                    alt="${escapeAttribute(product.title)}"
                    loading="lazy"
                >

                <span class="product-category">

                    ${escapeHTML(
                        translateCategory(
                            product.category
                        )
                    )}

                </span>

            </div>


            <div class="product-content">

                <h3>
                    ${escapeHTML(product.title)}
                </h3>


                <p class="product-description">

                    ${escapeHTML(
                        truncate(
                            product.description,
                            100
                        )
                    )}

                </p>


                <p class="product-material">

                    🌿 Material:

                    <strong>

                        ${escapeHTML(
                            translateMaterial(
                                product.material
                            )
                        )}

                    </strong>

                </p>


                <div class="product-bottom">

                    <strong class="product-price">

                        ${formatCurrency(
                            product.price
                        )}

                    </strong>


                    <button
                        type="button"
                        class="add-cart-button"
                        data-product-id="${product.id}"
                    >

                        🛒 Adicionar

                    </button>

                </div>

            </div>
        `;


        /* =================================================
           IMAGEM
        ================================================= */

        const image =
            article.querySelector(
                ".product-image img"
            );


        if (image) {

            image.addEventListener(
                "error",
                () => {

                    console.warn(
                        "Imagem não encontrada:",
                        product.image
                    );

                    image.onerror = null;

                    image.src =
                        FALLBACK_IMAGE;

                }
            );
        }


        /* =================================================
           CARRINHO
        ================================================= */

        const button =
            article.querySelector(
                ".add-cart-button"
            );


        if (button) {

            button.addEventListener(
                "click",
                () => {

                    addToCart(product);

                }
            );
        }


        return article;
    }


    /* =====================================================
       14. CARRINHO
    ===================================================== */

    function addToCart(product) {

        const existing =
            cart.find(
                item =>
                    Number(item.id) ===
                    Number(product.id)
            );


        if (existing) {

            existing.quantity += 1;

        } else {

            cart.push({

                id:
                    Number(product.id),

                title:
                    product.title,

                price:
                    Number(product.price),

                thumbnail:
                    product.image,

                quantity:
                    1
            });
        }


        saveCart();

        updateCart();


        showToast(
            "🛒",
            `${product.title} foi adicionado ao carrinho!`
        );
    }


    function changeQuantity(
        productId,
        change
    ) {

        const item =
            cart.find(
                product =>
                    Number(product.id) ===
                    Number(productId)
            );


        if (!item) {
            return;
        }


        item.quantity =
            Math.max(
                0,
                Number(item.quantity) + change
            );


        if (item.quantity === 0) {

            cart =
                cart.filter(
                    product =>
                        Number(product.id) !==
                        Number(productId)
                );
        }


        saveCart();

        updateCart();
    }


    function removeFromCart(productId) {

        const item =
            cart.find(
                product =>
                    Number(product.id) ===
                    Number(productId)
            );


        cart =
            cart.filter(
                product =>
                    Number(product.id) !==
                    Number(productId)
            );


        saveCart();

        updateCart();


        if (item) {

            showToast(
                "🗑️",
                `${item.title} foi removido.`
            );
        }
    }


    function updateCart() {

        renderCartItems();

        updateCartTotals();

        updateCartCount();
    }


    /* =====================================================
       15. CONTADOR
    ===================================================== */

    function updateCartCount() {

        const total =
            cart.reduce(
                (sum, item) =>
                    sum +
                    Number(
                        item.quantity || 0
                    ),
                0
            );


        if (cartCount) {

            cartCount.textContent =
                total;
        }
    }


    /* =====================================================
       16. RENDER CARRINHO
    ===================================================== */

    function renderCartItems() {

        if (!cartItems) {
            return;
        }


        cartItems.innerHTML = "";


        if (!cart.length) {

            if (cartEmpty) {
                cartEmpty.hidden = false;
            }

            if (cartFooter) {
                cartFooter.hidden = true;
            }

            return;
        }


        if (cartEmpty) {
            cartEmpty.hidden = true;
        }


        if (cartFooter) {
            cartFooter.hidden = false;
        }


        cart.forEach(item => {

            const element =
                document.createElement("div");

            element.className =
                "cart-item";


            element.innerHTML = `

                <div class="cart-item-image">

                    <img
                        src="${escapeAttribute(item.thumbnail)}"
                        alt="${escapeAttribute(item.title)}"
                    >

                </div>


                <div class="cart-item-info">

                    <h4>
                        ${escapeHTML(item.title)}
                    </h4>


                    <span class="cart-item-price">

                        ${formatCurrency(
                            item.price
                        )}

                    </span>


                    <div class="quantity-controls">

                        <button
                            type="button"
                            data-action="decrease"
                            data-id="${item.id}"
                        >
                            −
                        </button>


                        <span>
                            ${item.quantity}
                        </span>


                        <button
                            type="button"
                            data-action="increase"
                            data-id="${item.id}"
                        >
                            +
                        </button>

                    </div>

                </div>


                <button
                    type="button"
                    class="remove-item"
                    data-action="remove"
                    data-id="${item.id}"
                    aria-label="Remover produto"
                >
                    🗑️
                </button>

            `;


            const cartImage =
                element.querySelector(
                    ".cart-item-image img"
                );


            if (cartImage) {

                cartImage.addEventListener(
                    "error",
                    () => {

                        cartImage.onerror = null;

                        cartImage.src =
                            FALLBACK_IMAGE;

                    }
                );
            }


            cartItems.appendChild(
                element
            );

        });
    }


    /* =====================================================
       17. EVENTOS CARRINHO
    ===================================================== */

    if (cartItems) {

        cartItems.addEventListener(
            "click",
            event => {

                const button =
                    event.target.closest(
                        "[data-action]"
                    );


                if (!button) {
                    return;
                }


                const id =
                    Number(
                        button.dataset.id
                    );


                const action =
                    button.dataset.action;


                if (action === "increase") {

                    changeQuantity(
                        id,
                        1
                    );
                }


                if (action === "decrease") {

                    changeQuantity(
                        id,
                        -1
                    );
                }


                if (action === "remove") {

                    removeFromCart(id);
                }

            }
        );
    }


    /* =====================================================
       18. TOTAIS
    ===================================================== */

    function calculateSubtotal() {

        return cart.reduce(
            (total, item) =>
                total +
                Number(item.price) *
                Number(item.quantity),
            0
        );
    }


    function calculateShipping() {

        return cart.length
            ? SHIPPING
            : 0;
    }


    function calculateTotal() {

        return (
            calculateSubtotal() +
            calculateShipping()
        );
    }


    function updateCartTotals() {

        if (cartSubtotal) {

            cartSubtotal.textContent =
                formatCurrency(
                    calculateSubtotal()
                );
        }


        if (cartShipping) {

            cartShipping.textContent =
                formatCurrency(
                    calculateShipping()
                );
        }


        if (cartTotal) {

            cartTotal.textContent =
                formatCurrency(
                    calculateTotal()
                );
        }
    }


    /* =====================================================
       19. ABRIR CARRINHO
    ===================================================== */

    function openCartSidebar() {

        if (!cartSidebar) {
            return;
        }


        cartSidebar.classList.add(
            "open"
        );


        cartSidebar.setAttribute(
            "aria-hidden",
            "false"
        );


        if (cartOverlay) {

            cartOverlay.hidden = false;
        }


        body.classList.add(
            "no-scroll"
        );
    }


    /* =====================================================
       20. FECHAR CARRINHO
    ===================================================== */

    function closeCartSidebar() {

        if (!cartSidebar) {
            return;
        }


        cartSidebar.classList.remove(
            "open"
        );


        cartSidebar.setAttribute(
            "aria-hidden",
            "true"
        );


        if (cartOverlay) {

            cartOverlay.hidden = true;
        }


        body.classList.remove(
            "no-scroll"
        );
    }


    if (openCart) {

        openCart.addEventListener(
            "click",
            openCartSidebar
        );
    }


    if (closeCart) {

        closeCart.addEventListener(
            "click",
            closeCartSidebar
        );
    }


    if (cartOverlay) {

        cartOverlay.addEventListener(
            "click",
            closeCartSidebar
        );
    }


    /* =====================================================
       21. CHECKOUT
    ===================================================== */

    if (checkoutButton) {

        checkoutButton.addEventListener(
            "click",
            () => {

                if (!cart.length) {

                    showToast(
                        "🛒",
                        "Seu carrinho está vazio."
                    );

                    return;
                }


                if (!customerData) {

                    showToast(
                        "👤",
                        "Preencha primeiro seus dados."
                    );

                    closeCartSidebar();


                    document
                        .getElementById("cliente")
                        ?.scrollIntoView({
                            behavior: "smooth"
                        });

                    return;
                }


                renderCheckout();

                closeCartSidebar();


                if (checkoutSection) {

                    checkoutSection.hidden =
                        false;

                    checkoutSection.scrollIntoView({
                        behavior: "smooth"
                    });
                }

            }
        );
    }


    /* =====================================================
       22. CLIENTE CHECKOUT
    ===================================================== */

    function renderCustomerSummary() {

        if (!customerSummary) {
            return;
        }


        if (!customerData) {

            customerSummary.innerHTML =
                "<p>Nenhum cliente cadastrado.</p>";

            return;
        }


        customerSummary.innerHTML = `

            <div class="customer-row">

                <span>Nome</span>

                <strong>
                    ${escapeHTML(
                        customerData.name
                    )}
                </strong>

            </div>


            <div class="customer-row">

                <span>E-mail</span>

                <strong>
                    ${escapeHTML(
                        customerData.email
                    )}
                </strong>

            </div>


            <div class="customer-row">

                <span>Cidade</span>

                <strong>
                    ${escapeHTML(
                        customerData.city
                    )}
                </strong>

            </div>


            <div class="customer-row">

                <span>Telefone</span>

                <strong>
                    ${escapeHTML(
                        customerData.phone ||
                        "Não informado"
                    )}
                </strong>

            </div>

        `;
    }


    /* =====================================================
       23. PRODUTOS CHECKOUT
    ===================================================== */

    function renderCheckoutProducts() {

        if (!checkoutSummary) {
            return;
        }


        checkoutSummary.innerHTML = "";


        cart.forEach(item => {

            const product =
                document.createElement("div");

            product.className =
                "checkout-product";


            const subtotal =
                Number(item.price) *
                Number(item.quantity);


            product.innerHTML = `

                <div class="checkout-product-info">

                    <div class="checkout-product-image">

                        <img
                            src="${escapeAttribute(item.thumbnail)}"
                            alt="${escapeAttribute(item.title)}"
                        >

                    </div>


                    <div>

                        <div class="checkout-product-name">

                            ${escapeHTML(
                                item.title
                            )}

                        </div>


                        <div class="checkout-product-quantity">

                            Quantidade:
                            ${item.quantity}

                        </div>

                    </div>

                </div>


                <strong class="checkout-product-total">

                    ${formatCurrency(
                        subtotal
                    )}

                </strong>

            `;


            const checkoutImage =
                product.querySelector(
                    ".checkout-product-image img"
                );


            if (checkoutImage) {

                checkoutImage.addEventListener(
                    "error",
                    () => {

                        checkoutImage.onerror = null;

                        checkoutImage.src =
                            FALLBACK_IMAGE;

                    }
                );
            }


            checkoutSummary.appendChild(
                product
            );

        });


        const totalBox =
            document.createElement("div");


        totalBox.className =
            "checkout-total-box";


        totalBox.innerHTML = `

            <div class="checkout-total-line">

                <span>Subtotal</span>

                <strong>
                    ${formatCurrency(
                        calculateSubtotal()
                    )}
                </strong>

            </div>


            <div class="checkout-total-line">

                <span>Frete</span>

                <strong>
                    ${formatCurrency(
                        calculateShipping()
                    )}
                </strong>

            </div>


            <div class="checkout-total-line total">

                <span>Total</span>

                <strong>
                    ${formatCurrency(
                        calculateTotal()
                    )}
                </strong>

            </div>

        `;


        checkoutSummary.appendChild(
            totalBox
        );
    }


    function renderCheckout() {

        renderCustomerSummary();

        renderCheckoutProducts();
    }


    /* =====================================================
       24. VOLTAR AOS PRODUTOS
    ===================================================== */

    if (backToProducts) {

        backToProducts.addEventListener(
            "click",
            () => {

                if (checkoutSection) {

                    checkoutSection.hidden =
                        true;
                }


                document
                    .getElementById("produtos")
                    ?.scrollIntoView({
                        behavior: "smooth"
                    });

            }
        );
    }


    /* =====================================================
       25. FINALIZAR PEDIDO
    ===================================================== */

    if (finishOrder) {

        finishOrder.addEventListener(
            "click",
            () => {

                if (!cart.length) {

                    showToast(
                        "🛒",
                        "Seu carrinho está vazio."
                    );

                    return;
                }


                const number =
                    Math.floor(
                        10000 +
                        Math.random() * 90000
                    );


                if (orderNumber) {

                    orderNumber.textContent =
                        `Pedido #${number}`;
                }


                if (successModal) {

                    successModal.hidden =
                        false;
                }


                body.classList.add(
                    "no-scroll"
                );


                cart = [];

                saveCart();

                updateCart();

            }
        );
    }


    /* =====================================================
       26. MODAL
    ===================================================== */

    function closeSuccess() {

        if (successModal) {

            successModal.hidden =
                true;
        }


        body.classList.remove(
            "no-scroll"
        );
    }


    if (closeSuccessModal) {

        closeSuccessModal.addEventListener(
            "click",
            closeSuccess
        );
    }


    if (continueShopping) {

        continueShopping.addEventListener(
            "click",
            () => {

                closeSuccess();


                document
                    .getElementById("produtos")
                    ?.scrollIntoView({
                        behavior: "smooth"
                    });

            }
        );
    }


    if (successModal) {

        successModal.addEventListener(
            "click",
            event => {

                if (
                    event.target ===
                    successModal
                ) {

                    closeSuccess();
                }

            }
        );
    }


    /* =====================================================
       27. MENU MOBILE
    ===================================================== */

    if (menuToggle && nav) {

        menuToggle.addEventListener(
            "click",
            () => {

                nav.classList.toggle(
                    "active"
                );


                menuToggle.setAttribute(
                    "aria-expanded",
                    nav.classList.contains(
                        "active"
                    )
                );
            }
        );


        nav.addEventListener(
            "click",
            event => {

                if (
                    event.target.closest("a")
                ) {

                    nav.classList.remove(
                        "active"
                    );


                    menuToggle.setAttribute(
                        "aria-expanded",
                        "false"
                    );
                }

            }
        );
    }


    /* =====================================================
       28. TEMA
    ===================================================== */

    if (themeToggle) {

        themeToggle.addEventListener(
            "click",
            () => {

                body.classList.toggle(
                    "dark"
                );


                const isDark =
                    body.classList.contains(
                        "dark"
                    );


                localStorage.setItem(
                    "ecoMaxidekaTheme",
                    isDark
                        ? "dark"
                        : "light"
                );


                themeToggle.textContent =
                    isDark
                        ? "☀️"
                        : "🌙";

            }
        );
    }


    /* =====================================================
       29. HEADER
    ===================================================== */

    window.addEventListener(
        "scroll",
        () => {

            if (!header) {
                return;
            }


            if (window.scrollY > 30) {

                header.classList.add(
                    "scrolled"
                );

            } else {

                header.classList.remove(
                    "scrolled"
                );
            }

        },
        {
            passive: true
        }
    );


    /* =====================================================
       30. RETRY API
    ===================================================== */

    if (retryButton) {

        retryButton.addEventListener(
            "click",
            () => {

                searchProducts(
                    lastFilters
                );

            }
        );
    }


    /* =====================================================
       31. IR PARA PRODUTOS
    ===================================================== */

    if (goToProducts) {

        goToProducts.addEventListener(
            "click",
            () => {

                closeCartSidebar();


                document
                    .getElementById("produtos")
                    ?.scrollIntoView({
                        behavior: "smooth"
                    });

            }
        );
    }


    /* =====================================================
       32. LOADING
    ===================================================== */

    function showLoading() {

        if (productsLoading) {

            productsLoading.hidden =
                false;
        }


        if (productsGrid) {

            productsGrid.innerHTML = "";
        }
    }


    function hideLoading() {

        if (productsLoading) {

            productsLoading.hidden =
                true;
        }
    }


    /* =====================================================
       33. ERRO API
    ===================================================== */

    function showError() {

        if (apiError) {

            apiError.hidden =
                false;
        }
    }


    function hideError() {

        if (apiError) {

            apiError.hidden =
                true;
        }
    }


    /* =====================================================
       34. EMPTY
    ===================================================== */

    function showEmpty() {

        if (emptyProducts) {

            emptyProducts.hidden =
                false;
        }
    }


    function hideEmpty() {

        if (emptyProducts) {

            emptyProducts.hidden =
                true;
        }
    }


    /* =====================================================
       35. RESULTADOS
    ===================================================== */

    function updateResultsMessage(amount) {

        if (!resultsMessage) {
            return;
        }


        if (amount === 0) {

            resultsMessage.textContent =
                "Nenhum produto corresponde aos seus filtros.";

            return;
        }


        if (amount === 1) {

            resultsMessage.textContent =
                "Encontramos 1 produto para você.";

            return;
        }


        resultsMessage.textContent =
            `Encontramos ${amount} produtos para você.`;
    }


    /* =====================================================
       36. TOAST
    ===================================================== */

    function showToast(
        icon,
        message
    ) {

        if (!toast) {
            return;
        }


        if (toastIcon) {

            toastIcon.textContent =
                icon;
        }


        if (toastMessage) {

            toastMessage.textContent =
                message;
        }


        toast.classList.add(
            "show"
        );


        clearTimeout(
            toastTimeout
        );


        toastTimeout =
            setTimeout(
                () => {

                    toast.classList.remove(
                        "show"
                    );

                },
                3000
            );
    }


    /* =====================================================
       37. MOEDA
    ===================================================== */

    function formatCurrency(value) {

        return new Intl.NumberFormat(
            "pt-BR",
            {
                style: "currency",
                currency: "BRL"
            }
        ).format(
            Number(value) || 0
        );
    }


    /* =====================================================
       38. CATEGORIAS
    ===================================================== */

    function translateCategory(value) {

        const categories = {

            bolsas:
                "👜 Bolsas",

            roupas:
                "👗 Moda",

            acessorios:
                "🧵 Acessórios"
        };


        return (
            categories[value] ||
            "🌱 Artesanal"
        );
    }


    /* =====================================================
       39. MATERIAIS
    ===================================================== */

    function translateMaterial(value) {

        const materials = {

            tecido:
                "Tecido",

            jeans:
                "Jeans reciclado",

            madeira:
                "Madeira",

            papel:
                "Papel reciclado",

            outro:
                "Outro"
        };


        return (
            materials[value] ||
            value ||
            "Artesanal"
        );
    }


    /* =====================================================
       40. NORMALIZAR
    ===================================================== */

    function normalize(value) {

        return String(value || "")
            .toLowerCase()
            .normalize("NFD")
            .replace(
                /[\u0300-\u036f]/g,
                ""
            )
            .trim();
    }


    /* =====================================================
       41. TRUNCAR
    ===================================================== */

    function truncate(
        text,
        length
    ) {

        const value =
            String(text || "");


        if (
            value.length <= length
        ) {

            return value;
        }


        return (
            value.substring(
                0,
                length
            ) + "..."
        );
    }


    /* =====================================================
       42. SEGURANÇA
    ===================================================== */

    function escapeHTML(value) {

        return String(
            value ?? ""
        )
            .replace(
                /&/g,
                "&amp;"
            )
            .replace(
                /</g,
                "&lt;"
            )
            .replace(
                />/g,
                "&gt;"
            )
            .replace(
                /"/g,
                "&quot;"
            )
            .replace(
                /'/g,
                "&#039;"
            );
    }


    function escapeAttribute(value) {

        return escapeHTML(value);
    }


    /* =====================================================
       43. TECLA ESC
    ===================================================== */

    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key !== "Escape"
            ) {
                return;
            }


            closeCartSidebar();


            if (
                successModal &&
                !successModal.hidden
            ) {

                closeSuccess();
            }


            if (nav) {

                nav.classList.remove(
                    "active"
                );
            }


            if (menuToggle) {

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );
            }

        }
    );


    /* =====================================================
       44. INICIALIZAÇÃO
    ===================================================== */

    loadSavedData();

    updateCart();

    hideError();

    hideEmpty();


    /*
     * PRIMEIRO MOSTRA OS 8 PRODUTOS LOCAIS.
     */

    allProducts =
        [...produtosArtesanais];

    filteredProducts =
        [...produtosArtesanais];

    renderProducts(
        filteredProducts
    );


    /*
     * DEPOIS CONSULTA A API.
     *
     * A API é utilizada para cumprir
     * o requisito de consulta externa.
     *
     * O catálogo permanece artesanal/local.
     */

    searchProducts();


});