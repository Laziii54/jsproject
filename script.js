


document.addEventListener("DOMContentLoaded", () => {
    const showRegisterBtn = document.getElementById("showRegister");
    const showLoginBtn = document.getElementById("showLogin");
    const registerForm = document.getElementById("registerForm");
    const loginForm = document.getElementById("loginForm");

    // ფორმების გადართვა
    showRegisterBtn.addEventListener("click", () => {
        registerForm.classList.add("active");
        loginForm.classList.remove("active");
        showRegisterBtn.classList.add("active");
        showLoginBtn.classList.remove("active");
    });

    showLoginBtn.addEventListener("click", () => {
        loginForm.classList.add("active");
        registerForm.classList.remove("active");
        showLoginBtn.classList.add("active");
        showRegisterBtn.classList.remove("active");
    });

    // რეგისტრაციის ფორმის დამუშავება
    registerForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const username = document.getElementById("regUsername").value.trim();
        const email = document.getElementById("regEmail").value.trim();
        const password = document.getElementById("regPassword").value;

        if (!username || !email || !password) {
            alert("Please fill everything");
            return;
        }

        // შევინახოთ მონაცემები localStorage-ში
        const userData = {
            username,
            email,
            password,
        };
        localStorage.setItem("user", JSON.stringify(userData));

        alert("Reggistration success!");

        // გადართვა login-ზე
        showLoginBtn.click();
    });

    // შესვლის ფორმის დამუშავება
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;

        const savedUser = JSON.parse(localStorage.getItem("user"));

        if (
            savedUser &&
            savedUser.email === email &&
            savedUser.password === password
        ) {
            alert(`Welcome, ${savedUser.username}!`);
            document.location.href = "home.html"
        } else {
            alert("invalid email or password.");
        }
    });
});



document.addEventListener("DOMContentLoaded", () => {
    // სკუტერის ანიმაცია და მაუფეის ჩვენება
    const scooter = document.querySelector(".scooter-img");

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                scooter.classList.add("animate");
                setTimeout(() => {
                    scooter.style.opacity = "0";
                    const mapContainer = document.getElementById("map-container");
                    if (mapContainer) mapContainer.style.display = "block";
                }, 1400);
            }
        });
    }, { threshold: 0.5 });

    const scooterWrapper = document.querySelector(".scooter-wrapper");
    if (scooterWrapper) observer.observe(scooterWrapper);

    // subscribe ფორმის ვალიდაცია
    const subscribeForm = document.getElementById('subscribeForm');
    const emailInput = document.getElementById('email');
    const emailVerify = document.getElementById('emailverify');

    if (subscribeForm) {
        subscribeForm.setAttribute('novalidate', true);

        subscribeForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const email = emailInput.value.trim();
            emailVerify.textContent = '';

            if (email === '') {
                emailVerify.textContent = 'Enter A Valid Email';
                emailVerify.style.color = 'red';
                emailInput.focus();
                return;
            }
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                emailVerify.textContent = 'Enter A Valid Email';
                emailVerify.style.color = 'red';
                emailInput.focus();
                return;
            }
            alert("Thanks We Will Contact You !");
            emailInput.value = '';
            emailVerify.textContent = '';
        });
    }

    // AOS ინიციალიზაცია (თუ გამოიყენება)
    if (window.AOS) {
        AOS.init({
            once: true,
            duration: 800,
            easing: 'ease-in-out'
        });
    }

    // პროდუქტების მასივი და კალათა
    let menuItems = [];
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    // კატეგორიების მინიჭება პროდუქტების ID-ის მიხედვით
    const getProductCategory = (id) => {
        // აქ შეგიძლიათ მოარგოთ კატეგორიები პროდუქტების ID-ების მიხედვით
        // მაგალითად:
        if (id <= 10) return 'salad';
        if (id <= 20) return 'nuts';
        if (id <= 30) return 'main course';
        if (id <= 40) return 'dessert';
        return 'drinks';
    };

    // რეიტინგის მინიჭება პროდუქტების ID-ის მიხედვით
    const getProductRating = (id) => {
        // აქ შეგიძლიათ მოარგოთ რეიტინგები პროდუქტების ID-ების მიხედვით
        // მაგალითად:
        const ratings = {
            1: 5, 2: 4, 3: 3, 4: 2, 5: 1,
            6: 4, 7: 5, 8: 3, 9: 4, 10: 2,
            // დაამატეთ სხვა ID-ები და რეიტინგები
        };
        return ratings[id] || 4; // ნაგულისხმევი რეიტინგი 4
    };

    // პროდუქტების ჩატვირთვა
    fetch("https://restaurant.stepprojects.ge/api/Products/GetFiltered")
        .then(response => {
            if (!response.ok) throw new Error('Network response was not ok');
            return response.json();
        })
        .then(data => {
            menuItems = data.map(item => ({
                ...item,
                category: getProductCategory(item.id),
                rating: getProductRating(item.id)
            }));
            displayProducts(menuItems);
        })
        .catch(error => {
            console.error('Error:', error);
            document.getElementById('products-container').innerHTML =
                '<p class="error">Failed to load menu. Please try again later.</p>';
        });

    // პროდუქტების ჩვენება
    function displayProducts(products) {
        const container = document.getElementById('products-container');
        container.innerHTML = '';

        if (products.length === 0) {
            container.innerHTML = '<p class="no-products">No products match your filters</p>';
            return;
        }

        products.forEach(item => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.innerHTML = `
                <div class="product-image">
                    <img src="${item.image}" alt="${item.name}" loading="lazy" class="image-for-style">
                </div>
                <div class="product-info">
                    <h4 class="product-title">${item.name}</h4>
                    <p class="product-category">${item.category}</p>
                    <p class="product-description">${item.description || ''}</p>
                    <div class="product-meta">
                        <span class="product-price">$${item.price.toFixed(2)}</span>
                        <span class="product-rating">
                            ${"★".repeat(item.rating)}${"☆".repeat(5 - item.rating)}
                        </span>
                    </div>
                    <button class="add-to-cart" data-id="${item.id}">Add to Cart</button>
                </div>
            `;
            container.appendChild(productCard);
        });

        document.querySelectorAll('.add-to-cart').forEach(button => {
            button.addEventListener('click', addToCart);
        });
    }

    // კალათის ფუნქციონალი
    function addToCart(e) {
        const productId = parseInt(e.target.dataset.id);
        const product = menuItems.find(item => item.id === productId);

        if (!product) return;

        const existingItem = cart.find(item => item.id === productId);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }

        updateCart();
    }

    function updateCart() {
        const cartItemsContainer = document.getElementById('cart-items');
        const cartCount = document.getElementById('cart-count');
        const cartTotal = document.getElementById('cart-total');

        cartItemsContainer.innerHTML = '';

        let totalCount = 0;
        let totalPrice = 0;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `
                <div class="empty-cart-message">
                    <p>Your cart is empty</p>
                    <i class="fas fa-shopping-basket"></i>
                </div>
            `;
        } else {
            cart.forEach(item => {
                totalCount += item.quantity;
                totalPrice += item.price * item.quantity;

                const cartItem = document.createElement('div');
                cartItem.className = 'cart-item';
                cartItem.innerHTML = `
                    <div class="cart-item-image">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="cart-item-info">
                        <h5>${item.name}</h5>
                        <p>$${item.price.toFixed(2)} x ${item.quantity}</p>
                    </div>
                    <div class="cart-item-actions">
                        <button class="quantity-btn minus" data-id="${item.id}">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn plus" data-id="${item.id}">+</button>
                        <button class="remove-btn" data-id="${item.id}"><i class="fas fa-trash"></i></button>
                    </div>
                `;
                cartItemsContainer.appendChild(cartItem);
            });
        }

        document.querySelectorAll('.quantity-btn').forEach(btn => {
            btn.addEventListener('click', updateQuantity);
        });
        document.querySelectorAll('.remove-btn').forEach(btn => {
            btn.addEventListener('click', removeFromCart);
        });

        cartCount.textContent = totalCount;
        cartTotal.textContent = `$${totalPrice.toFixed(2)}`;
        localStorage.setItem('cart', JSON.stringify(cart));
    }

    function updateQuantity(e) {
        const productId = parseInt(e.target.dataset.id);
        const item = cart.find(item => item.id === productId);

        if (!item) return;

        if (e.target.classList.contains('plus')) {
            item.quantity++;
        } else if (e.target.classList.contains('minus') && item.quantity > 1) {
            item.quantity--;
        }

        updateCart();
    }

    function removeFromCart(e) {
        const productId = parseInt(e.target.closest('button').dataset.id);
        cart = cart.filter(item => item.id !== productId);
        updateCart();
    }

    // ფილტრაციის ფუნქცია
    function applyFilters() {
        const searchTerm = document.getElementById('search-input').value.toLowerCase();
        const minPrice = parseFloat(document.getElementById('min-price').value) || 0;
        const maxPrice = parseFloat(document.getElementById('max-price').value) || Infinity;

        const checkedRatings = Array.from(
            document.querySelectorAll('input[name="rating"]:checked')
        ).map(input => parseInt(input.value));

        const checkedCategories = Array.from(
            document.querySelectorAll('input[name="category"]:checked')
        ).map(input => input.value.toLowerCase());

        const filtered = menuItems.filter(item => {
            // სახელის და აღწერის ფილტრი
            const matchesSearch =
                item.name.toLowerCase().includes(searchTerm) ||
                (item.description && item.description.toLowerCase().includes(searchTerm));

            // ფასის ფილტრი
            const matchesPrice = item.price >= minPrice && item.price <= maxPrice;

            // რეიტინგის ფილტრი
            const matchesRating = checkedRatings.length === 0 ||
                checkedRatings.includes(item.rating);

            // კატეგორიის ფილტრი
            const matchesCategory = checkedCategories.length === 0 ||
                checkedCategories.includes(item.category.toLowerCase());

            return matchesSearch && matchesPrice && matchesRating && matchesCategory;
        });

        displayProducts(filtered);
    }

    // ფილტრების მოსმენა
    document.getElementById('search-input').addEventListener('input', applyFilters);
    document.getElementById('min-price').addEventListener('change', applyFilters);
    document.getElementById('max-price').addEventListener('change', applyFilters);

    document.querySelectorAll('input[name="rating"]').forEach(input => {
        input.addEventListener('change', applyFilters);
    });

    document.querySelectorAll('input[name="category"]').forEach(input => {
        input.addEventListener('change', applyFilters);
    });

    // კალათის ინიციალიზაცია
    updateCart();

    // AOS ანიმაციების ინიციალიზაცია
    if (window.AOS) {
        AOS.init({
            once: true,
            duration: 800,
            easing: 'ease-in-out'
        });
    }
});