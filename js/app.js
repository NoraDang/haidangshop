document.addEventListener('DOMContentLoaded', () => {
    
    // Biến toàn cục cho giỏ hàng
    let cart = []; 
    // Biến toàn cục cho bộ lọc header
    let baseFilter = 'all'; // 'all', 'new', 'nam', 'nữ', 'sale'
    
    // MỚI: Biến giả lập trạng thái đăng nhập
    let isLoggedIn = false;
    let dummyUser = {
        name: "Hải Đăng",
        email: "guest@haidangshop.com"
    };

    // --- Dữ liệu sản phẩm ---
    const products = [
        {
            id: 1,
            name: "Áo Sơ Mi Linen Nam Tay Dài",
            category: "Áo",
            price: 550000,
            oldPrice: 750000, 
            image: "images/Áo Sơ Mi Linen Nam Tay Dài nâu.jpg", 
            description: "Áo sơ mi vải linen thoáng mát, kiểu dáng regular fit hiện đại, phù hợp cho mùa hè.",
            colors: [
                { name: "Nâu", value: "#8B4513", image: "images/Áo Sơ Mi Linen Nam Tay Dài nâu.jpg" },
                { name: "Trắng Kem", value: "#fcf8f0", image: "images/Áo Sơ Mi Linen Nam Tay Dài trắng kem.jpg" },
                { name: "Xám Đậm", value: "#5d5d5d", image: "images/Áo Sơ Mi Linen Nam Tay Dài xám đậm.jpg" },
                { name: "Xanh Rêu", value: "#556B2F", image: "images/Áo Sơ Mi Linen Nam Tay Dài xanh rêu.jpg" }
            ],
            sizes: ["S", "M", "L", "XL"],
            gender: 'nam', 
            isNew: true     
        },
        {
            id: 2,
            name: "Quần Jeans Nữ Skinny Fit Cạp Cao",
            category: "Quần",
            price: 790000,
            oldPrice: null, 
            image: "images/Quần Jeans Nữ Skinny Fit Cạp Cao xanh biển.webp", 
            description: "Quần jeans nữ dáng skinny co giãn tốt, tôn dáng hiệu quả. Chất liệu denim bền màu.",
            colors: [
                { name: "Xanh Biển", value: "#0077be", image: "images/Quần Jeans Nữ Skinny Fit Cạp Cao xanh biển.webp" },
                { name: "Xanh Đen", value: "#2c3e50", image: "images/Quần Jeans Nữ Skinny Fit Cạp Cao xanh đen.webp" },
                { name: "Xanh Ngọc", value: "#40E0D0", image: "images/Quần Jeans Nữ Skinny Fit Cạp Cao xanh ngọc.webp" },
                { name: "Be", value: "#f0e6d6", image: "images/Quần Jeans Nữ Skinny Fit Cạp Cao be.webp" }
            ],
            sizes: ["S", "M", "L"],
            gender: 'nữ', 
            isNew: true     
        },
        {
            id: 3,
            name: "Áo Khoác Da Biker Nam",
            category: "Áo khoác",
            price: 1850000,
            oldPrice: 2500000,
            image: "images/Áo Khoác Da Biker Nam.jpg",
            description: "Áo khoác da PU cao cấp, phong cách biker cá tính. Thiết kế khóa kéo và túi tiện dụng.",
            colors: [
                { name: "Đen", value: "#000000", image: "images/Áo Khoác Da Biker Nam.jpg" }
            ],
            sizes: ["M", "L", "XL", "XXL"],
            gender: 'nam', 
            isNew: false
        },
        {
            id: 4,
            name: "Váy Hoa Nhí Vintage Cổ Chữ V",
            category: "Váy",
            price: 620000,
            oldPrice: null,
            image: "images/Váy Hoa Nhí Vintage Cổ Chữ V.webp",
            description: "Váy voan hoa nhí phong cách vintage, chất liệu mềm mại, có lớp lót. Thích hợp dạo phố.",
            colors: [
                { name: "Họa Tiết Vintage", value: "#fff8f0", image: "images/Váy Hoa Nhí Vintage Cổ Chữ V.webp" }
            ],
            sizes: ["S", "M"],
            gender: 'nữ', 
            isNew: false
        },
        {
            id: 5,
            name: "Túi Xách Tote Da Công Sở",
            category: "Phụ kiện",
            price: 950000,
            oldPrice: 1200000,
            image: "images/Túi Xách Tote Da Công Sở đen.jpg", 
            description: "Túi tote da tổng hợp, kích thước lớn, đựng được laptop 14 inch. Thiết kế tối giản, sang trọng.",
            colors: [
                { name: "Đen", value: "#000000", image: "images/Túi Xách Tote Da Công Sở đen.jpg" },
                { name: "Nâu", value: "#8d6e63", image: "images/Túi Xách Tote Da Công Sở nâu.jpg" }
            ],
            sizes: ["One Size"],
            gender: 'nữ', 
            isNew: false
        },
        {
            id: 6,
            name: "Quần Kaki Nam Slimfit Co Giãn",
            category: "Quần",
            price: 680000,
            oldPrice: null,
            image: "images/Quần Kaki Nam Slimfit Co Giãn be.jpg", 
            description: "Quần kaki nam dáng slimfit, chất vải co giãn nhẹ, mang lại cảm giác thoải mái khi vận động.",
            colors: [
                { name: "Be", value: "#f0e6d6", image: "images/Quần Kaki Nam Slimfit Co Giãn be.jpg" },
                { name: "Đen", value: "#333333", image: "images/Quần Kaki Nam Slimfit Co Giãn đen.jpg" }
            ],
            sizes: ["29", "30", "31", "32"],
            gender: 'nam', 
            isNew: false
        },
        {
            id: 7,
            name: "Áo Phông Nữ In Hình",
            category: "Áo",
            price: 290000,
            oldPrice: 400000,
            image: "images/Áo Phông Nữ In Hình trắng.webp", 
            description: "Áo phông 100% cotton, in hình sắc nét, dáng suông thoải mái.",
            colors: [
                { name: "Trắng", value: "#ffffff", image: "images/Áo Phông Nữ In Hình trắng.webp" },
                { name: "Đen", value: "#000000", image: "images/Áo Phông Nữ In Hình đen.webp" }
            ],
            sizes: ["S", "M", "L"],
            gender: 'nữ', 
            isNew: false
        }
    ];

    // --- Lấy các phần tử DOM ---
    const productGrid = document.getElementById('product-grid');
    const categoryFiltersContainer = document.getElementById('category-filters');
    const themeToggle = document.getElementById('theme-toggle');
    const minPriceInput = document.getElementById('min-price');
    const maxPriceInput = document.getElementById('max-price');
    
    // DOM cho Modal Sản Phẩm
    const modal = document.getElementById('product-modal');
    const modalBody = document.getElementById('modal-body');
    const closeModalBtn = document.getElementById('close-modal-btn');
    
    // DOM cho Giỏ hàng
    const cartIcon = document.getElementById('cart-icon');
    const cartCountBadge = document.getElementById('cart-count-badge');
    const cartDrawer = document.getElementById('cart-drawer');
    const cartOverlay = document.getElementById('cart-overlay');
    const closeCartBtn = document.getElementById('close-cart-btn');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalPriceElement = document.getElementById('cart-total-price');
    const checkoutForm = document.getElementById('checkout-form');
    
    // DOM CHO NAV & HEADER SEARCH
    const logoLink = document.getElementById('logo-link');
    const navNew = document.getElementById('nav-new');
    const navNam = document.getElementById('nav-nam');
    const navNu = document.getElementById('nav-nu');
    const navSale = document.getElementById('nav-sale');
    const navLinks = [navNew, navNam, navNu, navSale, logoLink];
    const headerSearchInput = document.getElementById('header-search-input');

    // MỚI: DOM cho Modal Tài Khoản
    const accountIconBtn = document.getElementById('account-icon-btn');
    const accountModal = document.getElementById('account-modal');
    const accountModalBody = document.getElementById('account-modal-body');
    const closeAccountBtn = document.getElementById('close-account-btn');


    // --- Hàm hiển thị sản phẩm ---
    function displayProducts(productsToDisplay) {
        if (!productGrid) return; // Thêm kiểm tra
        productGrid.innerHTML = '';
        
        if (productsToDisplay.length === 0) {
            productGrid.innerHTML = '<p>Không tìm thấy sản phẩm phù hợp.</p>';
            return;
        }

        productsToDisplay.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.dataset.id = product.id;

            const colorsHtml = product.colors.map(color => 
                `<span class="color-swatch" style="background-color: ${color.value};"></span>`
            ).join('');

            let priceHtml = '';
            let discountTagHtml = '';
            if (product.oldPrice) {
                const discountPercent = Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
                discountTagHtml = `<div class="discount-tag">-${discountPercent}%</div>`;
                priceHtml = `
                    <span class="new-price">${product.price.toLocaleString('vi-VN')} ₫</span>
                    <span class="old-price">${product.oldPrice.toLocaleString('vi-VN')} ₫</span>
                `;
            } else {
                priceHtml = `
                    <span class="new-price">${product.price.toLocaleString('vi-VN')} ₫</span>
                `;
            }

            card.innerHTML = `
                <div class="product-image-container">
                    <img src="${product.image}" alt="${product.name}">
                    ${discountTagHtml}
                </div>
                <div class="product-card-info">
                    <div class="product-colors">
                        ${colorsHtml}
                    </div>
                    <h3>${product.name}</h3>
                    <div class="price-container">
                        ${priceHtml}
                    </div>
                </div>
            `;
            productGrid.appendChild(card);
        });
    }

    // --- Hàm tạo bộ lọc danh mục ---
    function setupCategoryFilters() {
        if (!categoryFiltersContainer) return; // Thêm kiểm tra
        const categories = [...new Set(products.map(product => product.category))];
        
        categories.forEach(category => {
            const filterItem = document.createElement('label');
            filterItem.className = 'category-item';
            filterItem.innerHTML = `
                <input type="checkbox" value="${category}">
                ${category}
            `;
            categoryFiltersContainer.appendChild(filterItem);
        });
    }

    // --- Hàm lọc tổng hợp ---
    function filterAndDisplay() {
        
        // BỘ LỌC HEADER
        let baseProductList = [];
        if (baseFilter === 'all') baseProductList = products;
        else if (baseFilter === 'new') baseProductList = products.filter(p => p.isNew);
        else if (baseFilter === 'nam') baseProductList = products.filter(p => p.gender === 'nam');
        else if (baseFilter === 'nữ') baseProductList = products.filter(p => p.gender === 'nữ');
        else if (baseFilter === 'sale') baseProductList = products.filter(p => p.oldPrice);

        // Lấy giá trị từ bộ lọc sidebar & header search
        const searchTerm = headerSearchInput ? headerSearchInput.value.toLowerCase() : '';
        const selectedCategories = categoryFiltersContainer ? Array.from(categoryFiltersContainer.querySelectorAll('input:checked'))
                                                .map(input => input.value) : [];
        const minPrice = minPriceInput ? (parseInt(minPriceInput.value.replace(/,/g, ''), 10) || 0) : 0;
        const maxPrice = maxPriceInput ? (parseInt(maxPriceInput.value.replace(/,/g, ''), 10) || Infinity) : Infinity;

        // Áp dụng bộ lọc sidebar & header search LÊN TRÊN baseProductList
        let filteredProducts = baseProductList;

        if (searchTerm) {
            filteredProducts = filteredProducts.filter(product => 
                product.name.toLowerCase().includes(searchTerm)
            );
        }
        if (selectedCategories.length > 0) {
            filteredProducts = filteredProducts.filter(product => 
                selectedCategories.includes(product.category)
            );
        }
        filteredProducts = filteredProducts.filter(product => 
            product.price >= minPrice && product.price <= maxPrice
        );

        displayProducts(filteredProducts);
    }

    // --- Hàm Debounce ---
    function debounce(func, delay = 300) {
        let timeout;
        return (...args) => {
            clearTimeout(timeout);
            timeout = setTimeout(() => {
                func.apply(this, args);
            }, delay);
        };
    }

    // --- HÀM: Tự động định dạng dấu phẩy ---
    function formatPriceInput(e) {
        let input = e.target;
        let numericValue = input.value.replace(/[^0-9]/g, '');
        
        if (numericValue) {
            let formattedValue = new Intl.NumberFormat('en-US').format(numericValue);
            input.value = formattedValue;
        } else {
            input.value = '';
        }
    }

    // --- Logic Modal Sản Phẩm ---
    function openModal(product) {
        if (!modal || !modalBody) return;
        let priceHtml = '';
        if (product.oldPrice) {
            priceHtml = `
                <span class="new-price" style="color: var(--primary-color);">${product.price.toLocaleString('vi-VN')} ₫</span>
                <span class="old-price" style="text-decoration: line-through; margin-left: 10px;">${product.oldPrice.toLocaleString('vi-VN')} ₫</span>
            `;
        } else {
            priceHtml = `
                <span class="new-price">${product.price.toLocaleString('vi-VN')} ₫</span>
            `;
        }
        
        const colorsHtml = product.colors.map((color, index) => `
            <div>
                <input type="radio" name="modal-color" id="color-${product.id}-${index}" value="${color.name}" data-image="${color.image}">
                <label class="color-option-box" for="color-${product.id}-${index}" title="${color.name}">
                    <span class="color-option-swatch" style="background-color: ${color.value};"></span>
                    ${color.name}
                </label>
            </div>
        `).join('');
        
        const sizesHtml = product.sizes.map((size, index) => `
            <div>
                <input type="radio" name="modal-size" id="size-${product.id}-${index}" value="${size}">
                <label class="size-option" for="size-${product.id}-${index}">${size}</label>
            </div>
        `).join('');
        
        modalBody.innerHTML = `
            <div class="modal-body-content">
                <div class="modal-image-wrapper">
                    <img src="${product.image}" alt="${product.name}" id="modal-product-image">
                </div>
                <div class="modal-info">
                    <h2>${product.name}</h2>
                    <div class="price" style="font-size: 1.5rem; font-weight: bold; margin-bottom: 15px;">
                        ${priceHtml}
                    </div>
                    <p class="description">${product.description}</p>
                    
                    <div class="modal-options-group">
                        <h3>Màu sắc:</h3>
                        <div class="modal-options-list">
                            ${colorsHtml}
                        </div>
                    </div>
                    
                    <div class="modal-options-group">
                        <h3>Kích cỡ:</h3>
                        <div class="modal-options-list">
                            ${sizesHtml}
                        </div>
                    </div>
                    
                    <div id="modal-error-msg" class="modal-error-msg"></div>

                    <a href="#" class="add-to-cart-btn" data-id="${product.id}">
                        <i class="fas fa-shopping-cart"></i> Thêm vào giỏ
                    </a>
                </div>
            </div>
        `;
        modal.classList.add('show');
    }

    // Event Delegation cho Modal Sản Phẩm
    if (modalBody) {
        modalBody.addEventListener('click', (e) => {
            
            if (e.target.name === 'modal-color') {
                const selectedImage = e.target.dataset.image;
                const modalImage = document.getElementById('modal-product-image');
                
                if (selectedImage && modalImage) {
                    modalImage.src = selectedImage;
                }
            }
    
            if (e.target.classList.contains('add-to-cart-btn')) {
                e.preventDefault();
                
                const productId = parseInt(e.target.dataset.id, 10);
                const errorMsg = document.getElementById('modal-error-msg');
    
                const selectedColorEl = document.querySelector('input[name="modal-color"]:checked');
                const selectedSizeEl = document.querySelector('input[name="modal-size"]:checked');
                
                if (!selectedColorEl) {
                    if (errorMsg) {
                        errorMsg.textContent = 'Vui lòng chọn một màu sắc.';
                        errorMsg.style.display = 'block';
                    }
                    return;
                }
                if (!selectedSizeEl) {
                    if (errorMsg) {
                        errorMsg.textContent = 'Vui lòng chọn một kích cỡ.';
                        errorMsg.style.display = 'block';
                    }
                    return;
                }
                
                if (errorMsg) {
                    errorMsg.style.display = 'none';
                }
                const selectedColor = selectedColorEl.value;
                const selectedSize = selectedSizeEl.value;
    
                const product = products.find(p => p.id === productId);
                const selectedVariant = product.colors.find(c => c.name === selectedColor);
                const imageToCart = selectedVariant.image || product.image;
    
                addToCart(productId, selectedSize, selectedColor, imageToCart);
                if (modal) {
                    modal.classList.remove('show'); 
                }
            }
        });
    }

    // Mở modal sản phẩm
    if (productGrid) {
        productGrid.addEventListener('click', (e) => {
            const card = e.target.closest('.product-card');
            if (card) {
                const productId = card.dataset.id;
                const product = products.find(p => p.id == productId);
                if (product) {
                    openModal(product);
                }
            }
        });
    }

    // Đóng Modal sản phẩm
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => modal.classList.remove('show'));
    }
    window.addEventListener('click', (e) => {
        if (e.target == modal) {
            modal.classList.remove('show');
        }
    });

    // --- Logic Sáng/Tối ---
    function applyTheme(theme) {
        if (theme === 'dark') {
            document.body.classList.add('dark-mode');
            if (themeToggle) themeToggle.checked = true;
        } else {
            document.body.classList.remove('dark-mode');
            if (themeToggle) themeToggle.checked = false;
        }
    }
    
    if (themeToggle) {
        themeToggle.addEventListener('change', () => {
            let theme = 'light';
            if (themeToggle.checked) {
                theme = 'dark';
            }
            document.body.classList.toggle('dark-mode', themeToggle.checked);
            localStorage.setItem('theme', theme);
        });
    }
    
    const savedTheme = localStorage.getItem('theme') || 'light';
    applyTheme(savedTheme);
    
    
    // === LOGIC GIỎ HÀNG ---
    
    function openCartDrawer() {
        if (cartDrawer) cartDrawer.classList.add('open');
        if (cartOverlay) cartOverlay.classList.add('show');
    }
    function closeCartDrawer() {
        if (cartDrawer) cartDrawer.classList.remove('open');
        if (cartOverlay) cartOverlay.classList.remove('show');
    }

    function addToCart(productId, size, color, imageOverride) { 
        const variantId = `${productId}_${size}_${color}`;
        let existingItem = cart.find(item => item.variantId === variantId);
        
        if (existingItem) {
            existingItem.quantity++;
        } else {
            const product = products.find(p => p.id === productId);
            if (product) {
                cart.push({ 
                    ...product,
                    image: imageOverride, 
                    quantity: 1, 
                    selectedSize: size, 
                    selectedColor: color,
                    variantId: variantId 
                });
            }
        }
        
        updateCartUI();
        openCartDrawer();
    }

    function updateCartUI() {
        if (!cartItemsContainer || !cartTotalPriceElement || !cartCountBadge) return;

        cartItemsContainer.innerHTML = '';
        
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="cart-empty-msg">Giỏ hàng của bạn đang trống.</p>';
            cartTotalPriceElement.textContent = '0 ₫';
            cartCountBadge.textContent = '0';
            return;
        }
        
        let totalQuantity = 0;
        let totalPrice = 0;
        
        cart.forEach(item => {
            totalQuantity += item.quantity;
            totalPrice += item.price * item.quantity;
            
            const cartItemHTML = `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <span class="cart-item-variant">Màu: ${item.selectedColor} / Cỡ: ${item.selectedSize}</span>
                        <span class="cart-item-price">${item.quantity} x ${item.price.toLocaleString('vi-VN')} ₫</span>
                        <div class="cart-item-actions">
                            <div class="quantity-control">
                                <button class="quantity-btn" data-id="${item.variantId}" data-action="decrease">-</button>
                                <input type="text" class="quantity-input" value="${item.quantity}" readonly>
                                <button class="quantity-btn" data-id="${item.variantId}" data-action="increase">+</button>
                            </div>
                            <button class="cart-item-remove" data-id="${item.variantId}" data-action="remove">
                                <i class="fas fa-trash-alt"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `;
            cartItemsContainer.innerHTML += cartItemHTML;
        });
        
        cartTotalPriceElement.textContent = `${totalPrice.toLocaleString('vi-VN')} ₫`;
        cartCountBadge.textContent = totalQuantity;
        
        cartCountBadge.classList.add('pulse');
        setTimeout(() => cartCountBadge.classList.remove('pulse'), 300);
    }
    
    if (cartItemsContainer) {
        cartItemsContainer.addEventListener('click', (e) => {
            const target = e.target.closest('button');
            if (!target) return;
            
            const variantId = target.dataset.id;
            const action = target.dataset.action;
            let itemInCart = cart.find(item => item.variantId === variantId);
    
            if (!itemInCart) return;
    
            if (action === 'increase') {
                itemInCart.quantity++;
            } else if (action === 'decrease') {
                if (itemInCart.quantity > 1) {
                    itemInCart.quantity--;
                } else {
                    cart = cart.filter(item => item.variantId !== variantId);
                }
            } else if (action === 'remove') {
                cart = cart.filter(item => item.variantId !== variantId);
            }
            
            updateCartUI();
        });
    }
    
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const phone = document.getElementById('phone').value;
            const address = document.getElementById('address').value;
            
            if (cart.length === 0) {
                alert('Giỏ hàng của bạn đang trống. Vui lòng thêm sản phẩm.');
                return;
            }
            if (!phone || !address) {
                alert('Vui lòng nhập đầy đủ số điện thoại và địa chỉ.');
                return;
            }
            
            console.log('--- ĐƠN HÀNG MỚI ---');
            console.log('SĐT:', phone);
            console.log('Địa chỉ:', address);
            console.log('Sản phẩm:', cart);
            
            alert('Đặt hàng thành công!\nCảm ơn bạn đã mua sắm tại Hải Đăng Shop.');
            
            cart = [];
            updateCartUI();
            checkoutForm.reset();
            closeCartDrawer();
        });
    }

    // === KẾT THÚC LOGIC GIỎ HÀNG ===

    
    // === LOGIC LỌC HEADER ===
    
    function updateActiveNav(activeElement) {
        navLinks.forEach(link => {
            if (link) link.classList.remove('active');
        });
        if (activeElement) {
            activeElement.classList.add('active');
        }
    }

    if (logoLink) {
        logoLink.addEventListener('click', (e) => {
            e.preventDefault();
            baseFilter = 'all';
            updateActiveNav(null); 
            filterAndDisplay();
        });
    }
    if (navNew) {
        navNew.addEventListener('click', (e) => {
            e.preventDefault();
            baseFilter = 'new';
            updateActiveNav(navNew);
            filterAndDisplay();
        });
    }
    if (navNam) {
        navNam.addEventListener('click', (e) => {
            e.preventDefault();
            baseFilter = 'nam';
            updateActiveNav(navNam);
            filterAndDisplay();
        });
    }
    if (navNu) {
        navNu.addEventListener('click', (e) => {
            e.preventDefault();
            baseFilter = 'nữ';
            updateActiveNav(navNu);
            filterAndDisplay();
        });
    }
    if (navSale) {
        navSale.addEventListener('click', (e) => {
            e.preventDefault();
            baseFilter = 'sale';
            updateActiveNav(navSale);
            filterAndDisplay();
        });
    }

    // === KẾT THÚC LOGIC LỌC HEADER ===

    
    // ===================================
    // === BẮT ĐẦU LOGIC POLICY MODAL ===
    // ===================================

    // 1. Lưu trữ nội dung (dùng backticks `` để cho phép xuống dòng)
    const policyContent = {
        help: {
            title: "TRUNG TÂM TRỢ GIÚP",
            body: `
                <h4>Chào mừng quý khách đến với Hải Đăng Shop!</h4>
                <p>Chúng tôi luôn cam kết mang đến trải nghiệm mua sắm tốt nhất cùng dịch vụ chăm sóc khách hàng tận tâm. Nếu quý khách có bất kỳ thắc mắc, góp ý hoặc cần hỗ trợ, xin vui lòng liên hệ với chúng tôi qua các kênh sau:</p>
                <ul>
                    <li><strong>Hotline (Tư vấn & Khiếu nại):</strong> <a href="tel:0838260205">0838.260.205</a></li>
                    <li><strong>Email hỗ trợ:</strong> <a href="mailto:cskh@haidangshop.com">cskh@haidangshop.com</a></li>
                    <li><strong>Fanpage Facebook:</strong> <a href="https://www.facebook.com/haidangshop" target="_blank">fb.com/haidangshop</a></li>
                    <li><strong>Thời gian làm việc:</strong> 8:30 - 21:30, từ Thứ 2 đến Chủ Nhật</li>
                </ul>
                <p>Đội ngũ Hải Đăng Shop luôn sẵn sàng lắng nghe và hỗ trợ bạn!</p>

                <h3>Các câu hỏi thường gặp (FAQ)</h3>
                
                <h4>1. Làm thế nào để đặt hàng?</h4>
                <p>Bạn có thể đặt hàng qua các kênh sau:</p>
                <ul>
                    <li><strong>Website:</strong> Thêm sản phẩm vào giỏ hàng và tiến hành thanh toán.</li>
                    <li><strong>Fanpage:</strong> Gửi tin nhắn cho chúng tôi với hình ảnh/tên sản phẩm bạn mong muốn.</li>
                    <li><strong>Hotline:</strong> Gọi trực tiếp đến số <a href="tel:0838260205">0838.260.205</a> để đặt hàng nhanh.</li>
                </ul>

                <h4>2. Tôi có thể theo dõi đơn hàng của mình ở đâu?</h4>
                <p>Sau khi đơn hàng được xác nhận và gửi đi, Hải Đăng Shop sẽ cung cấp cho bạn một mã vận đơn qua Email hoặc SMS. Bạn có thể sử dụng mã này để tra cứu hành trình đơn hàng trên website của đơn vị vận chuyển.</p>
                
                <h4>3. Shop có hỗ trợ giao hàng hỏa tốc không?</h4>
                <p>Có. Chúng tôi hỗ trợ giao hàng hỏa tốc trong khu vực TP.HCM trong vòng 2-4 giờ. Vui lòng liên hệ trực tiếp Hotline để được hỗ trợ nhanh nhất.</p>

                <h4>4. Tôi nhận hàng nhưng không ưng ý, tôi phải làm sao?</h4>
                <p>Vui lòng tham khảo <strong>Chính sách đổi trả</strong> của chúng tôi (xem tại link "Chính sách đổi trả" ở cuối trang) hoặc liên hệ ngay bộ phận CSKH để được hỗ trợ xử lý.</p>
            `
        },
        shipping: {
            title: "CHÍNH SÁCH VẬN CHUYỂN",
            body: `
                <h3>1. Thời gian xử lý đơn hàng</h3>
                <p>Tất cả các đơn hàng sẽ được xử lý và chuẩn bị trong vòng 24 giờ làm việc (trừ Chủ Nhật và các ngày lễ).</p>
                
                <h3>2. Thời gian giao hàng dự kiến</h3>
                <ul>
                    <li><strong>Nội thành TP.HCM:</strong> 1-2 ngày làm việc.</li>
                    <li><strong>Các tỉnh thành khác:</strong> 3-5 ngày làm việc.</li>
                </ul>
                <p><em>(Lưu ý: Thời gian có thể thay đổi do ảnh hưởng của thời tiết hoặc các sự kiện đặc biệt của đơn vị vận chuyển).</em></p>
                
                <h3>3. Phí vận chuyển</h3>
                <ul>
                    <li><strong>Nội thành:</strong> Đồng giá 25.000 VNĐ cho tất cả các đơn hàng.</li>
                    <li><strong>Ngoại thành/Liên tỉnh:</strong> 35.000 VNĐ.</li>
                    <li><strong>Ưu đãi:</strong> Hải Đăng Shop áp dụng miễn phí vận chuyển cho tất cả các đơn hàng có giá trị từ <strong>500.000 VNĐ</strong> trở lên.</li>
                </ul>
            `
        },
        returns: {
            title: "CHÍNH SÁCH ĐỔI TRẢ",
            body: `
                <p>Hải Đăng Shop hỗ trợ đổi trả sản phẩm trong vòng <strong>7 ngày</strong> kể từ ngày quý khách nhận hàng.</p>
                
                <h3>1. Điều kiện áp dụng</h3>
                <ul>
                    <li>Sản phẩm còn nguyên tem, mác, chưa qua sử dụng, giặt ủi.</li>
                    <li>Sản phẩm bị lỗi do nhà sản xuất (lỗi chỉ, rách, hỏng hóc...).</li>
                    <li>Sản phẩm giao không đúng mẫu mã, không đúng size so với đơn hàng đã đặt.</li>
                    <li>Sản phẩm phải còn nguyên hóa đơn mua hàng.</li>
                </ul>

                <h3>2. Trường hợp không áp dụng</h3>
                <ul>
                    <li>Sản phẩm đã qua sử dụng hoặc bị hỏng hóc do lỗi từ phía khách hàng.</li>
                    <li>Sản phẩm nằm trong chương trình giảm giá, thanh lý (sẽ được thông báo cụ thể tại thời điểm mua).</li>
                    <li>Quá 7 ngày kể từ khi nhận hàng.</li>
                </ul>

                <h3>3. Quy trình đổi trả</h3>
                <ol>
                    <li><strong>Liên hệ:</strong> Quý khách vui lòng liên hệ CSKH qua Hotline/Fanpage để thông báo về tình trạng sản phẩm.</li>
                    <li><strong>Xác nhận:</strong> Gửi hình ảnh sản phẩm lỗi/không đúng cho shop để xác nhận.</li>
                    <li><strong>Gửi hàng:</strong> Sau khi được xác nhận, quý khách vui lòng gửi sản phẩm về địa chỉ: <em>123 Đường ABC, Phường X, Quận Y, TP. Hồ Chí Minh</em>.</li>
                    <li><strong>Xử lý:</strong> Hải Đăng Shop sẽ tiến hành đổi sản phẩm mới hoặc hoàn tiền ngay sau khi nhận được hàng trả về.</li>
                </ol>
            `
        },
        privacy: {
            title: "CHÍNH SÁCH BẢO MẬT",
            body: `
                <p>Hải Đăng Shop cam kết tôn trọng và bảo vệ thông tin cá nhân của khách hàng.</p>
                
                <h3>1. Mục đích thu thập thông tin</h3>
                <p>Chúng tôi chỉ thu thập các thông tin cơ bản cần thiết cho việc xử lý đơn hàng, bao gồm:</p>
                <ul>
                    <li>Họ và tên</li>
                    <li>Số điện thoại</li>
                    <li>Địa chỉ email</li>
                    <li>Địa chỉ giao hàng</li>
                </ul>

                <h3>2. Phạm vi sử dụng thông tin</h3>
                <p>Thông tin của bạn chỉ được sử dụng cho các mục đích sau:</p>
                <ul>
                    <li>Xác nhận và xử lý đơn đặt hàng.</li>
                    <li>Liên lạc và giao hàng cho bạn.</li>
                    <li>Gửi các thông báo về chương trình khuyến mãi (nếu bạn có đăng ký nhận tin).</li>
                </ul>
                
                <h3>3. Cam kết bảo mật</h3>
                <p>Hải Đăng Shop cam kết không chia sẻ, bán hoặc tiết lộ thông tin cá nhân của bạn cho bất kỳ bên thứ ba nào khác, ngoại trừ các đơn vị vận chuyển (chỉ cung cấp tên, SĐT, địa chỉ để phục vụ giao hàng).</p>
                <p>Dữ liệu của bạn được bảo vệ bằng các biện pháp kỹ thuật và an ninh nghiêm ngặt.</p>
            `
        },
        size: {
            title: "HƯỚNG DẪN CHỌN SIZE",
            body: `
                <p>Để chọn được sản phẩm vừa vặn nhất, bạn vui lòng tham khảo bảng kích cỡ (size) tiêu chuẩn của Hải Đăng Shop.</p>
                <p><strong>Lưu ý:</strong> Bảng size dưới đây chỉ mang tính chất tham khảo. Tùy thuộc vào chất liệu vải và phom dáng sản phẩm, số đo có thể chênh lệch 1-2cm.</p>
                
                <h3>Bảng size Nữ (Tham khảo)</h3>
                <div class="size-table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>Size</th>
                                <th>Chiều cao (cm)</th>
                                <th>Cân nặng (kg)</th>
                                <th>Vòng 1 (cm)</th>
                                <th>Vòng 2 (cm)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>S</td>
                                <td>150 - 158</td>
                                <td>40 - 47</td>
                                <td>78 - 82</td>
                                <td>64 - 68</td>
                            </tr>
                            <tr>
                                <td>M</td>
                                <td>155 - 162</td>
                                <td>48 - 53</td>
                                <td>83 - 86</td>
                                <td>69 - 72</td>
                            </tr>
                            <tr>
                                <td>L</td>
                                <td>160 - 165</td>
                                <td>54 - 60</td>
                                <td>87 - 90</td>
                                <td>73 - 76</td>
                            </tr>
                            <tr>
                                <td>XL</td>
                                <td>162 - 168</td>
                                <td>61 - 65</td>
                                <td>91 - 94</td>
                                <td>77 - 80</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                
                <h3>Bảng size Nam (Tham khảo)</h3>
                 <div class="size-table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>Size</th>
                                <th>Chiều cao (cm)</th>
                                <th>Cân nặng (kg)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>S</td>
                                <td>160 - 167</td>
                                <td>50 - 58</td>
                            </tr>
                            <tr>
                                <td>M</td>
                                <td>165 - 172</td>
                                <td>59 - 68</td>
                            </tr>
                            <tr>
                                <td>L</td>
                                <td>170 - 176</td>
                                <td>69 - 76</td>
                            </tr>
                            <tr>
                                <td>XL</td>
                                <td>175 - 180</td>
                                <td>77 - 84</td>
                            </tr>
                             <tr>
                                <td>XXL</td>
                                <td>178 - 185</td>
                                <td>85 - 92</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <p>Nếu bạn còn phân vân, đừng ngần ngại liên hệ CSKH để được tư vấn chính xác!</p>
            `
        }
    };

    // 2. Lấy DOM elements cho Policy Modal
    const policyModal = document.getElementById('policy-modal');
    const policyModalTitle = document.getElementById('policy-modal-title');
    const policyModalBody = document.getElementById('policy-modal-body');
    const closePolicyBtn = document.getElementById('close-policy-btn');

    // 3. Hàm mở Policy Modal
    function openPolicyModal(policyKey) {
        if (!policyModal || !policyModalTitle || !policyModalBody) return;
        const content = policyContent[policyKey];
        if (content) {
            policyModalTitle.textContent = content.title;
            policyModalBody.innerHTML = content.body;
            policyModal.classList.add('show');
        }
    }

    // 4. Hàm đóng Policy Modal
    function closePolicyModal() {
        if (policyModal) {
            policyModal.classList.remove('show');
        }
    }

    // 5. Gán sự kiện (dùng Event Delegation)
    document.addEventListener('click', (e) => {
        // Kiểm tra nếu click vào link policy trong footer
        const policyLink = e.target.closest('.policy-link');
        if (policyLink) {
            e.preventDefault();
            const policyKey = policyLink.dataset.policy;
            openPolicyModal(policyKey);
        }
    });

    // 6. Gán sự kiện đóng modal
    if (closePolicyBtn) {
        closePolicyBtn.addEventListener('click', closePolicyModal);
    }
    if (policyModal) {
        policyModal.addEventListener('click', (e) => {
            // Chỉ đóng khi click vào lớp phủ (bên ngoài)
            if (e.target === policyModal) {
                closePolicyModal();
            }
        });
    }
    
    // ===================================
    // === KẾT THÚC LOGIC POLICY MODAL ===
    // ===================================


    // ====================================
    // === MỚI: BẮT ĐẦU LOGIC ACCOUNT MODAL ===
    // ====================================

    // 1. Lưu trữ nội dung HTML cho các màn hình tài khoản
    const accountViewContent = {
        'login': `
            <div class="auth-form-container">
                <h2 class="auth-title">Đăng nhập tài khoản</h2>
                <form class="auth-form" id="login-form">
                    <div class="form-group">
                        <label for="login-email">Email hoặc Số điện thoại</label>
                        <input type="text" id="login-email" required>
                    </div>
                    <div class="form-group">
                        <label for="login-password">Mật khẩu</label>
                        <input type="password" id="login-password" required>
                    </div>
                    <div class="auth-links">
                        <a href="#" data-auth-switch="forgot-password">Quên mật khẩu?</a>
                    </div>
                    <button type="submit" class="auth-submit-btn" id="login-submit-btn">ĐĂNG NHẬP</button>
                </form>
                <div class="auth-separator"><span>Hoặc</span></div>
                <div class="social-login-buttons">
                    <a href="#" class="social-login-btn google"><i class="fab fa-google"></i> Đăng nhập bằng Google</a>
                    <a href="#" class="social-login-btn facebook"><i class="fab fa-facebook-f"></i> Đăng nhập bằng Facebook</a>
                </div>
                <p class="auth-switch-link">
                    Bạn chưa có tài khoản? <a data-auth-switch="register">Đăng ký ngay</a>
                </p>
            </div>
        `,
        'register': `
            <div class="auth-form-container">
                <h2 class="auth-title">Tạo tài khoản mới</h2>
                <div class="register-benefits">
                    <p>Tạo tài khoản tại Hải Đăng Shop ngay hôm nay để:</p>
                    <ul>
                        <li>Theo dõi đơn hàng dễ dàng.</li>
                        <li>Lưu địa chỉ để thanh toán nhanh hơn.</li>
                        <li>Nhận ngay các mã ưu đãi độc quyền!</li>
                    </ul>
                </div>
                <form class="auth-form" id="register-form">
                    <div class="form-group">
                        <label for="reg-name">Họ và tên</label>
                        <input type="text" id="reg-name" required>
                    </div>
                    <div class="form-group">
                        <label for="reg-phone">Số điện thoại</label>
                        <input type="tel" id="reg-phone" required>
                    </div>
                    <div class="form-group">
                        <label for="reg-email">Email</label>
                        <input type="email" id="reg-email" required>
                    </div>
                    <div class="form-group">
                        <label for="reg-password">Mật khẩu</label>
                        <input type="password" id="reg-password" required>
                    </div>
                    <div class="form-group">
                        <label for="reg-confirm-password">Xác nhận mật khẩu</label>
                        <input type="password" id="reg-confirm-password" required>
                    </div>
                    <div class="terms-group">
                        <input type="checkbox" id="reg-terms" required>
                        <label for="reg-terms">
                            Tôi đồng ý với <a href="#" class="policy-link" data-policy="privacy">Chính sách bảo mật</a> và Điều khoản sử dụng.
                        </label>
                    </div>
                    <button type="submit" class="auth-submit-btn" id="register-submit-btn">ĐĂNG KÝ</button>
                </form>
                <p class="auth-switch-link">
                    Bạn đã có tài khoản? <a data-auth-switch="login">Đăng nhập tại đây</a>
                </p>
            </div>
        `,
        'track': `
            <div class="auth-form-container">
                <h2 class="auth-title">Kiểm tra đơn hàng</h2>
                <p style="text-align: center; color: var(--text-color-light); margin-top: -15px; margin-bottom: 20px;">
                    Nhập Mã đơn hàng và Email/SĐT để xem trạng thái vận chuyển.
                </p>
                <form class="auth-form" id="track-form">
                    <div class="form-group">
                        <label for="track-id">Mã đơn hàng (Ví dụ: #HD12345)</label>
                        <input type="text" id="track-id" required>
                    </div>
                    <div class="form-group">
                        <label for="track-email">Email hoặc Số điện thoại</label>
                        <input type="text" id="track-email" required>
                    </div>
                    <button type="submit" class="auth-submit-btn" id="track-submit-btn">KIỂM TRA ĐƠN HÀNG</button>
                </form>
                <div id="track-result-placeholder">
                    <!-- Kết quả theo dõi sẽ được chèn vào đây -->
                </div>
            </div>
        `,
        'track_result': `
            <div class="tracking-result-container">
                <h4>Hành trình đơn hàng #HD12345</h4>
                <p><strong>Trạng thái:</strong> <span style="color: #007bff; font-weight: 700;">Đang giao hàng</span></p>
                <p><strong>Đơn vị vận chuyển:</strong> Giao Hàng Nhanh</p>
                <p><strong>Mã vận đơn:</strong> GHN5678XYZ</p>
                <ul class="tracking-timeline">
                    <li class="completed">Đang trên đường giao (29/10/2025)</li>
                    <li class="completed">Đang đóng gói (28/10/2025)</li>
                    <li class="completed">Đã tiếp nhận (28/10/2025)</li>
                </ul>
            </div>
        `,
        'history': `
             <div class="auth-form-container">
                <h2 class="auth-title">Lịch sử đơn hàng</h2>
                <div class="order-history-list">
                    <!-- Đơn hàng 1 -->
                    <div class="order-item">
                        <div class="order-item-header">
                            <span class="order-id">#HD12345</span>
                            <span class="order-status delivered">Đã giao hàng</span>
                        </div>
                        <div class="order-item-body">
                            <p><strong>Ngày đặt:</strong> 28/10/2025</p>
                            <p><strong>Tổng tiền:</strong> 1.850.000 ₫</p>
                        </div>
                        <div class="order-item-footer">
                            <a href="#" class="btn-view-detail">Xem chi tiết</a>
                        </div>
                    </div>
                    <!-- Đơn hàng 2 -->
                    <div class="order-item">
                        <div class="order-item-header">
                            <span class="order-id">#HD12340</span>
                            <span class="order-status processing">Đang xử lý</span>
                        </div>
                        <div class="order-item-body">
                            <p><strong>Ngày đặt:</strong> 25/10/2025</p>
                            <p><strong>Tổng tiền:</strong> 790.000 ₫</p>
                        </div>
                         <div class="order-item-footer">
                            <a href="#" class="btn-view-detail">Xem chi tiết</a>
                        </div>
                    </div>
                </div>
            </div>
        `,
        'history_empty': `
            <div class="auth-form-container">
                <h2 class="auth-title">Lịch sử đơn hàng</h2>
                <div class="empty-state">
                    <p>Bạn chưa thực hiện đơn hàng nào.</p>
                    <p>Hãy khám phá các sản phẩm tuyệt vời của Hải Đăng Shop và bắt đầu mua sắm ngay thôi!</p>
                    <button class="auth-submit-btn" id="go-shopping-btn">TIẾP TỤC MUA SẮM</button>
                </div>
            </div>
        `,
        'vouchers': `
            <div class="auth-form-container">
                <h2 class="auth-title">Ví Voucher của tôi</h2>
                <div class="voucher-list">
                    <!-- Voucher 1 -->
                    <div class="voucher-item">
                        <div class="voucher-icon"><i class="fas fa-percent"></i></div>
                        <div class="voucher-details">
                            <h4>Giảm 10% tối đa 50K</h4>
                            <p>Điều kiện: Cho đơn hàng từ 250K</p>
                            <p>HSD: 30/11/2025</p>
                            <div class="voucher-actions">
                                <button class="btn-copy-code" data-code="SALE10">Sao chép mã</button>
                            </div>
                        </div>
                    </div>
                    <!-- Voucher 2 -->
                    <div class="voucher-item">
                        <div class="voucher-icon"><i class="fas fa-shipping-fast"></i></div>
                        <div class="voucher-details">
                            <h4>Miễn phí vận chuyển</h4>
                            <p>Điều kiện: Cho đơn hàng từ 150K</p>
                            <p>HSD: 15/11/2025</p>
                             <div class="voucher-actions">
                                <button class="btn-copy-code" data-code="FREESHIP">Sao chép mã</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `,
        'vouchers_empty': `
            <div class="auth-form-container">
                <h2 class="auth-title">Ví Voucher của tôi</h2>
                <div class="empty-state">
                    <p>Bạn hiện chưa có mã ưu đãi nào.</p>
                    <p>Hãy theo dõi Hải Đăng Shop thường xuyên để săn voucher mới nhé!</p>
                    <button class="auth-submit-btn" id="go-shopping-btn">TIẾP TỤC MUA SẮM</button>
                </div>
            </div>
        `
    };

    // 2. Hàm mở Modal Tài Khoản
    function openAccountModal(viewKey) {
        if (!accountModal || !accountModalBody) return;

        // Kiểm tra bảo vệ: Nếu chưa đăng nhập, không cho xem 'history' hoặc 'vouchers'
        if ((viewKey === 'history' || viewKey === 'vouchers') && !isLoggedIn) {
            viewKey = 'login'; // Chuyển hướng về trang đăng nhập
        }
        
        // Giả lập có 2 đơn hàng, 2 voucher (bạn có thể đổi thành 0 để test)
        let hasOrders = 2; 
        let hasVouchers = 2;

        let content = '';
        if (viewKey === 'history' && hasOrders === 0) {
            content = accountViewContent['history_empty'];
        } else if (viewKey === 'vouchers' && hasVouchers === 0) {
            content = accountViewContent['vouchers_empty'];
        } else {
            content = accountViewContent[viewKey];
        }

        if (content) {
            accountModalBody.innerHTML = content;
            accountModal.classList.add('show');
        }
    }

    // 3. Hàm đóng Modal Tài Khoản
    function closeAccountModal() {
        if (accountModal) {
            accountModal.classList.remove('show');
        }
    }

    // 4. Gán sự kiện mở/đóng Modal Tài Khoản
    if (accountIconBtn) {
        accountIconBtn.addEventListener('click', (e) => {
            e.preventDefault();
            // Nếu đã đăng nhập, mở lịch sử. Nếu chưa, mở trang đăng nhập.
            openAccountModal(isLoggedIn ? 'history' : 'login');
        });
    }

    if (closeAccountBtn) {
        closeAccountBtn.addEventListener('click', closeAccountModal);
    }

    // 5. Gán sự kiện (Event Delegation) cho các link footer
    document.addEventListener('click', (e) => {
        const authLink = e.target.closest('.auth-link');
        if (authLink) {
            e.preventDefault();
            const viewKey = authLink.dataset.authLink;
            openAccountModal(viewKey);
        }

        // Bổ sung: Nếu click link chính sách TỪ BÊN TRONG MODAL ĐĂNG KÝ
        const policyLinkInsideModal = e.target.closest('#account-modal .policy-link');
        if (policyLinkInsideModal) {
             e.preventDefault();
             const policyKey = policyLinkInsideModal.dataset.policy;
             openPolicyModal(policyKey);
        }
    });
    
    // 6. Gán sự kiện (Event Delegation) cho CÁC NÚT BÊN TRONG Modal Tài Khoản
    if (accountModalBody) {
        accountModalBody.addEventListener('click', (e) => {
            // Kiểm tra nút chuyển đổi (ví dụ: "Đăng ký ngay", "Đăng nhập tại đây")
            const switchLink = e.target.closest('[data-auth-switch]');
            if (switchLink) {
                e.preventDefault();
                const viewKey = switchLink.dataset.authSwitch;
                openAccountModal(viewKey);
                return; // Dừng lại
            }

            // Kiểm tra nút "TIẾP TỤC MUA SẮM"
            if (e.target.id === 'go-shopping-btn') {
                closeAccountModal();
                return;
            }

            // Kiểm tra nút "SAO CHÉP MÃ"
            const copyBtn = e.target.closest('.btn-copy-code');
            if (copyBtn) {
                const code = copyBtn.dataset.code;
                navigator.clipboard.writeText(code).then(() => {
                    copyBtn.textContent = 'Đã sao chép!';
                    setTimeout(() => {
                        copyBtn.textContent = 'Sao chép mã';
                    }, 2000);
                }).catch(err => console.error('Không thể sao chép: ', err));
                return;
            }
            
            // Kiểm tra các nút submit form
            const submitBtn = e.target.closest('.auth-submit-btn');
            if (submitBtn) {
                e.preventDefault(); // Ngăn form submit thật
                
                if (submitBtn.id === 'login-submit-btn') {
                    // --- Giả lập Đăng nhập ---
                    isLoggedIn = true;
                    alert('Đăng nhập thành công!');
                    closeAccountModal();
                } 
                else if (submitBtn.id === 'register-submit-btn') {
                    // --- Giả lập Đăng ký ---
                    isLoggedIn = true; // Tự động đăng nhập sau khi đăng ký
                    alert('Đăng ký thành công! Chào mừng bạn.');
                    closeAccountModal();
                }
                else if (submitBtn.id === 'track-submit-btn') {
                    // --- Giả lập Theo dõi đơn hàng ---
                    const resultPlaceholder = document.getElementById('track-result-placeholder');
                    if (resultPlaceholder) {
                        resultPlaceholder.innerHTML = accountViewContent['track_result'];
                    }
                }
            }
        });
    }

    // 7. Gán sự kiện đóng modal khi click bên ngoài
    if (accountModal) {
        accountModal.addEventListener('click', (e) => {
            if (e.target === accountModal) {
                closeAccountModal();
            }
        });
    }
    
    // ===================================
    // === KẾT THÚC LOGIC ACCOUNT MODAL ===
    // ===================================


    // --- Khởi chạy ứng dụng ---
    setupCategoryFilters();
    displayProducts(products); 
    updateCartUI(); 

    // Gán sự kiện cho các bộ lọc
    const debouncedFilter = debounce(filterAndDisplay, 300);
    
    if (headerSearchInput) {
        headerSearchInput.addEventListener('input', debouncedFilter); 
    }
    if (categoryFiltersContainer) {
        categoryFiltersContainer.addEventListener('change', filterAndDisplay); 
    }
    if (minPriceInput) {
        minPriceInput.addEventListener('input', formatPriceInput);
        minPriceInput.addEventListener('input', debouncedFilter); 
    }
    if (maxPriceInput) {
        maxPriceInput.addEventListener('input', formatPriceInput);
        maxPriceInput.addEventListener('input', debouncedFilter); 
    }
    
    // Gán sự kiện mở/đóng giỏ hàng
    if (cartIcon) {
        cartIcon.addEventListener('click', (e) => {
            e.preventDefault();
            openCartDrawer();
        });
    }
    if (closeCartBtn) {
        closeCartBtn.addEventListener('click', closeCartDrawer);
    }
    if (cartOverlay) {
        cartOverlay.addEventListener('click', closeCartDrawer);
    }
});
