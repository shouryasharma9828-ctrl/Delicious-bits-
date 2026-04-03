const menuData = [
    // Mains (2 items)
    { id: 1, restaurantId: 1, category: 'mains', diet: 'normal', name: 'Herb Roasted Chicken', price: 279, description: 'Tender chicken with herbs', image: 'image/roasted-chicken-with-spices-gray.jpg' },
    { id: 2, restaurantId: 1, category: 'mains', diet: 'normal', name: 'Pasta Carbonara', price: 315, description: 'Creamy pasta with parmesan', image: 'image/farfalle-pasta-with-seafood-cherry-tomatoes-green-peas.jpg' },
    // Appetizers (2 items)
    { id: 3, restaurantId: 2, category: 'appetizers', diet: 'normal', name: 'Masala Salad', price: 250, description: 'Fresh vegetable salad', image: 'image/green-vegetable-salad-glass-plate-table-top-view.jpg' },
    { id: 4, restaurantId: 2, category: 'appetizers', diet: 'normal', name: 'Crispy Paneer Bites', price: 210, description: 'Crispy paneer with mint dip', image: 'image/paneer-tikka.jpg' },
    // Desserts (2 items)
    { id: 5, restaurantId: 2, category: 'dessert', diet: 'normal', name: 'Chocolate Cake', price: 199, description: 'Rich dark chocolate cake', image: 'image/cheesecake-with-strawberry-table.jpg' },
    { id: 6, restaurantId: 2, category: 'dessert', diet: 'normal', name: 'Strawberry Cheesecake', price: 265, description: 'Creamy cheesecake with berry', image: 'image/cheesecake-with-strawberry-table.jpg' },
    // Beverages (2 items)
    { id: 7, restaurantId: 3, category: 'beverages', diet: 'normal', name: 'Mojito', price: 199, description: 'Refreshing lime mint drink', image: 'image/mojito-cocktail-with-side-lemon.jpg' },
    { id: 8, restaurantId: 3, category: 'beverages', diet: 'normal', name: 'Espresso', price: 289, description: 'Strong Italian coffee', image: 'image/double-espresso-coffee-mug-with-cinnamon-sticks-coffee-beans-wooden-board.jpg' },
    // Diet-specific (4 items)
    { id: 9, restaurantId: 1, category: 'mains', diet: 'for-gym', name: 'Grilled Chicken Breast', price: 335, description: 'High-protein lean chicken', image: 'image/grilled-chicken.jpg' },
    { id: 10, restaurantId: 2, category: 'appetizers', diet: 'for-gym', name: 'Protein Salad Bowl', price: 250, description: 'Chickpeas, veggies, chicken', image: 'image/salad-bowl.jpg' },
    { id: 11, restaurantId: 3, category: 'beverages', diet: 'for-gym', name: 'Peanut Butter Smoothie', price: 189, description: 'Energy-rich post-workout shake', image: 'image/peanut-smoothie.jpg' },
    { id: 12, restaurantId: 3, category: 'dessert', diet: 'for-gym', name: 'Oat & Fruit Bar', price: 159, description: 'Healthy fiber-rich snack', image: 'image/oat-fruit-bar.jpg' }
];

let restaurants = [
    { id: 1, name: 'Sizzler Bistro', city: 'Jaipur', owner: 'admin@example.com' },
    { id: 2, name: 'Sweet Heaven', city: 'Jaipur', owner: 'admin@example.com' },
    { id: 3, name: 'Cafe Express', city: 'Jaipur', owner: 'admin@example.com' }
];

let currentUser = null;
let sectionHistory = [];

function setFixedSearchVisibility(isVisible) {
    const fixedSearch = document.getElementById('fixedSearch');
    if (!fixedSearch) return;
    fixedSearch.style.display = isVisible ? 'flex' : 'none';
}

function showSection(sectionId) {
    const allSections = ['landing', 'auth', 'details', 'home', 'profileSection', 'cartSection', 'ordersSection', 'reviewSection'];
    const currentVisible = allSections.find(id => !document.getElementById(id)?.classList.contains('hidden'));
    if (currentVisible && currentVisible !== sectionId) {
        sectionHistory.push(currentVisible);
    }

    allSections.forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;
        el.classList.toggle('hidden', id !== sectionId);
    });

    if (sectionId !== 'cartSection') {
        document.getElementById('cartCount').textContent = cart.length;
    }

    const showSearch = ['home', 'reviewSection', 'profileSection', 'cartSection', 'ordersSection'].includes(sectionId);
    setFixedSearchVisibility(showSearch);
}

function goPrevious() {
    if (sectionHistory.length === 0) {
        alert('No previous page.');
        return;
    }
    const target = sectionHistory.pop();
    showSection(target);
}

function showMessage(msg, type = 'error') {
    const authMsg = document.getElementById('authMessage');
    authMsg.textContent = msg;
    authMsg.style.color = type === 'success' ? '#2ecc71' : '#e74c3c';
}

function updateCartCount() {
    const countEl = document.getElementById('cartCount');
    if (countEl) countEl.textContent = cart.length;
}

function renderCart() {
    const cartItems = document.getElementById('cartItems');
    const totalEl = document.getElementById('cartTotal');
    if (!cartItems || !totalEl) return;
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty.</p>';
        totalEl.textContent = '0';
        return;
    }

    let total = 0;
    cartItems.innerHTML = cart.map((item, index) => {
        total += item.price;
        return `<div class="review-card"><strong>${item.name}</strong> - ₹${item.price} <button class="btn-secondary" onclick="removeFromCart(${index})">Remove</button></div>`;
    }).join('');

    totalEl.textContent = total.toString();
}

function addOrder() {
    const orders = JSON.parse(localStorage.getItem('db_orders') || '[]');
    const order = {
        id: Date.now(),
        user: currentUser.email,
        items: [...cart],
        total: cart.reduce((sum, item) => sum + item.price, 0),
        date: new Date().toLocaleString()
    };
    orders.push(order);
    localStorage.setItem('db_orders', JSON.stringify(orders));
    return order;
}

function showOrders() {
    const orderList = document.getElementById('ordersList');
    if (!orderList) return;
    const orders = JSON.parse(localStorage.getItem('db_orders') || '[]').filter(o => o.user === currentUser?.email);
    if (orders.length === 0) {
        orderList.innerHTML = '<p>No orders placed yet.</p>';
        return;
    }
    orderList.innerHTML = orders.map(o => `<div class="review-card"><strong>Order #${o.id}</strong><br />Total: ₹${o.total}<br />Items: ${o.items.map(i => i.name).join(', ')}<br />Date: ${o.date}</div>`).join('');
}

function renderReviews() {
    const reviews = JSON.parse(localStorage.getItem('db_reviews') || '[]');
    const listEl = document.getElementById('reviewsList');
    if (!listEl) return;
    if (reviews.length === 0) {
        listEl.innerHTML = '<p>No reviews yet. Be the first to review.</p>';
        return;
    }
    listEl.innerHTML = reviews.map(r => `<div class="review-card"><strong>${r.user}</strong> (${r.rating}/5)<br>${r.text}</div>`).join('');
}

function addReview(text, rating) {
    const reviews = JSON.parse(localStorage.getItem('db_reviews') || '[]');
    reviews.unshift({ user: currentUser.name, text, rating, date: new Date().toLocaleString() });
    localStorage.setItem('db_reviews', JSON.stringify(reviews));
    renderReviews();
}

function getUsers() {
    const data = localStorage.getItem('db_users');
    return data ? JSON.parse(data) : [];
}

function saveUsers(users) {
    localStorage.setItem('db_users', JSON.stringify(users));
}

function getRestaurants() {
    const data = localStorage.getItem('db_restaurants');
    return data ? JSON.parse(data) : restaurants;
}

function saveRestaurants(items) {
    localStorage.setItem('db_restaurants', JSON.stringify(items));
}

function getMenu() {
    const data = localStorage.getItem('db_menu');
    return data ? JSON.parse(data) : menuData;
}

function saveMenu(items) {
    localStorage.setItem('db_menu', JSON.stringify(items));
}

function setCurrentUser(user) {
    currentUser = user;
    localStorage.setItem('current_user', JSON.stringify(user));
}

function getCurrentUser() {
    const data = localStorage.getItem('current_user');
    return data ? JSON.parse(data) : null;
}

function logout() {
    localStorage.removeItem('current_user');
    currentUser = null;
    showSection('landing');
}

function populateMenu(items) {
    const grid = document.getElementById('menuGrid');
    if (!grid) return;
    if (items.length === 0) {
        grid.innerHTML = '<p style="text-align:center;">No menu items found.</p>';
        return;
    }
    grid.innerHTML = items.map(menu => `
        <article class="menu-card">
            <img src="${menu.image}" alt="${menu.name}" />
            <div class="menu-card-body">
                <h3>${menu.name}</h3>
                <p>${menu.description}</p>
                <p><small>Category: ${menu.category}</small></p>
                <p><small>Diet: ${menu.diet || 'Standard'}</small></p>
                <p><small>Restaurant: ${getRestaurants().find(r => r.id === menu.restaurantId)?.name || 'Unknown'}</small></p>
                <strong>₹${menu.price}</strong>
                <button class="btn-primary" onclick="addToCart(${menu.id})">Add to cart</button>
            </div>
        </article>
    `).join('');
}

function populateRestaurantSelects() {
    const restaurantsList = getRestaurants();
    const restaurantSelect = document.getElementById('restaurantSelect');
    const menuRestaurantSelect = document.getElementById('menuRestaurantSelect');

    if (restaurantSelect) {
        restaurantSelect.innerHTML = '<option value="all">All Restaurants</option>' +
            restaurantsList.map(r => `<option value="${r.id}">${r.name} (${r.city})</option>`).join('');
    }

    if (menuRestaurantSelect) {
        menuRestaurantSelect.innerHTML = restaurantsList.map(r => `<option value="${r.id}">${r.name}</option>`).join('');
    }
}

function getActiveCategory() {
    const activeBtn = document.querySelector('.category-btn.active');
    return activeBtn ? activeBtn.dataset.category : 'all';
}

function getActiveDiet() {
    const activeBtn = document.querySelector('.diet-btn.active');
    return activeBtn ? activeBtn.dataset.diet : 'all';
}

function loadMenu() {
    const allMenu = getMenu();
    const restaurantSelect = document.getElementById('restaurantSelect');
    const restaurantId = restaurantSelect?.value === 'all' ? 'all' : Number(restaurantSelect?.value);

    let items = allMenu.slice();

    if (restaurantId && restaurantId !== 'all') {
        items = items.filter(item => item.restaurantId === restaurantId);
    }

    const category = getActiveCategory();
    if (category && category !== 'all') {
        items = items.filter(item => item.category === category);
    }

    const diet = getActiveDiet();
    if (diet && diet !== 'all') {
        items = items.filter(item => (item.diet || '').toLowerCase() === diet.toLowerCase());
    }

    populateMenu(items);
}



let cart = [];

function addToCart(id) {
    const item = getMenu().find(m => m.id === id);
    if (!item) return;

    cart.push(item);
    updateCartCount();
    renderCart();
    alert(`Added ${item.name} to cart. Total items ${cart.length}`);
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartCount();
    renderCart();
}

function updateProfile() {
    const p = document.getElementById('profileData');
    p.innerHTML = `
        <p><strong>Name:</strong> ${currentUser.name}</p>
        <p><strong>Email:</strong> ${currentUser.email}</p>
        <p><strong>Role:</strong> ${currentUser.role}</p>
        <p><strong>Age:</strong> ${currentUser.age}</p>
        <p><strong>City:</strong> ${currentUser.city || '-'}</p>
        <p><strong>Address:</strong> ${currentUser.address || '-'}</p>
        <p><strong>Pincode:</strong> ${currentUser.pincode || '-'}</p>
    `;
}

function initUI() {
    const storedUser = getCurrentUser();
    if (storedUser) {
        currentUser = storedUser;
        document.getElementById('landing').classList.add('hidden');
        document.getElementById('auth').classList.add('hidden');
        if (currentUser.city && currentUser.address) {
            showSection('home');
        } else {
            showSection('details');
        }
        setHomeUserDetails();
    } else {
        showSection('landing');
    }

    populateRestaurantSelects();
    loadMenu();
    updateCartCount();
    renderCart();
    renderReviews();
}

function setHomeUserDetails() {
    const userDtl = document.getElementById('userDetailsParagraph');
    const adminPanel = document.getElementById('adminPanel');

    if (!currentUser) {
        if (userDtl) userDtl.textContent = '';
        if (adminPanel) adminPanel.classList.add('hidden');
        return;
    }

    if (userDtl) {
        userDtl.textContent = `Hello ${currentUser.name} (${currentUser.role}), age ${currentUser.age}. Location: ${currentUser.city || 'unknown'} ${currentUser.address || ''}`;
    }

    if (adminPanel) {
        if (currentUser.role === 'admin') {
            adminPanel.classList.remove('hidden');
        } else {
            adminPanel.classList.add('hidden');
        }
    }

    populateRestaurantSelects();
    updateProfile();
}

window.addEventListener('DOMContentLoaded', () => {
    const getStartedBtn = document.getElementById('getStartedBtn');
    const homeBtn = document.getElementById('homeBtn');
    const homeShortcutBtn = document.getElementById('homeShortcutBtn');
    const tabLogin = document.getElementById('tabLogin');
    const tabRegister = document.getElementById('tabRegister');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const detailsForm = document.getElementById('detailsForm');
    const cartBtn = document.getElementById('cartBtn');
    const ordersBtn = document.getElementById('ordersBtn');
    const reviewBtn = document.getElementById('reviewBtn');
    const profileBtn = document.getElementById('profileBtn');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const editProfileBtn = document.getElementById('editProfileBtn');
    const reviewForm = document.getElementById('reviewForm');
    const restaurantForm = document.getElementById('restaurantForm');
    const menuItemForm = document.getElementById('menuItemForm');
    const searchBtn = document.getElementById('searchBtn');
    const restaurantSearch = document.getElementById('restaurantSearch');
    const logoutBtn = document.getElementById('logoutBtn');

    getStartedBtn.addEventListener('click', () => {
        showSection('auth');
    });

    if (homeBtn) {
        homeBtn.addEventListener('click', () => {
            const currentVisible = ['landing', 'auth', 'details', 'home', 'profileSection', 'cartSection', 'ordersSection', 'reviewSection']
                .find(id => !document.getElementById(id)?.classList.contains('hidden'));
            if (!currentVisible || currentVisible === 'landing' || currentVisible === 'auth' || currentVisible === 'details') {
                return;
            }
            showSection('home');
        });
    }

    if (homeShortcutBtn) {
        homeShortcutBtn.addEventListener('click', () => {
            showSection('home');
        });
    }

    tabLogin.addEventListener('click', () => {
        tabLogin.classList.add('active');
        tabRegister.classList.remove('active');
        loginForm.classList.add('active');
        registerForm.classList.remove('active');
    });

    tabRegister.addEventListener('click', () => {
        tabRegister.classList.add('active');
        tabLogin.classList.remove('active');
        registerForm.classList.add('active');
        loginForm.classList.remove('active');
    });

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value.trim().toLowerCase();
        const password = document.getElementById('loginPassword').value.trim();
        const users = getUsers();
        const user = users.find(u => u.email === email && u.password === password);

        if (!user) {
            showMessage('Invalid credentials, please try again.');
            return;
        }

        setCurrentUser(user);
        showMessage('Login successful!', 'success');
        showSection('details');
        setHomeUserDetails();
    });

    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('regName').value.trim();
        const email = document.getElementById('regEmail').value.trim().toLowerCase();
        const password = document.getElementById('regPassword').value.trim();
        const age = Number(document.getElementById('regAge').value.trim());
        const role = document.querySelector('input[name="role"]:checked').value;

        if (!name || !email || !password || !age) {
            showMessage('Fill all registration fields.');
            return;
        }

        const users = getUsers();
        if (users.some(u => u.email === email)) {
            showMessage('Email is already registered. Please login.');
            return;
        }

        const user = { name, email, password, age, role, city: '', address: '', pincode: '' };
        users.push(user);
        saveUsers(users);
        setCurrentUser(user);

        showMessage('Registration successful! Continue to details.', 'success');
        showSection('details');
        setHomeUserDetails();
    });

    detailsForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const city = document.getElementById('city').value.trim();
        const address = document.getElementById('address').value.trim();
        const pincode = document.getElementById('pincode').value.trim();

        if (!city || !address || !pincode) {
            alert('Provide full location details.');
            return;
        }

        currentUser.city = city;
        currentUser.address = address;
        currentUser.pincode = pincode;

        setCurrentUser(currentUser);

        const users = getUsers().map(u => (u.email === currentUser.email ? currentUser : u));
        saveUsers(users);

        setHomeUserDetails();
        showSection('home');
    });

    cartBtn.addEventListener('click', () => {
        showSection('cartSection');
        renderCart();
    });

    ordersBtn.addEventListener('click', () => {
        showSection('ordersSection');
        showOrders();
    });

    if (reviewBtn) {
        reviewBtn.addEventListener('click', () => {
            showSection('reviewSection');
            renderReviews();
        });
    }

    profileBtn.addEventListener('click', () => {
        showSection('profileSection');
    });

    editProfileBtn.addEventListener('click', () => {
        showSection('details');
    });

    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Your cart is empty. Add items before checkout.');
            return;
        }

        const order = addOrder();
        cart = [];
        updateCartCount();
        renderCart();
        showOrders();
        showSection('ordersSection');
        alert(`Order placed successfully (#${order.id}).`);
    });

    if (restaurantForm) {
        restaurantForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('restaurantName').value.trim();
            const city = document.getElementById('restaurantCity').value.trim();
            if (!name || !city || !currentUser) return;

            const list = getRestaurants();
            const nextId = list.length > 0 ? Math.max(...list.map(r => r.id)) + 1 : 1;
            list.push({ id: nextId, name, city, owner: currentUser.email });
            saveRestaurants(list);
            populateRestaurantSelects();
            alert('Restaurant added.');
            restaurantForm.reset();
        });
    }

    if (menuItemForm) {
        menuItemForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const restaurantId = Number(document.getElementById('menuRestaurantSelect').value);
            const name = document.getElementById('menuName').value.trim();
            const description = document.getElementById('menuDesc').value.trim();
            const price = Number(document.getElementById('menuPrice').value.trim());
            const category = document.getElementById('menuCategory').value.trim();
            const diet = document.getElementById('menuDiet').value.trim();
            const image = document.getElementById('menuImage').value.trim();

            if (!restaurantId || !name || !description || !price || !category || !diet || !image) {
                alert('Fill all menu fields.');
                return;
            }

            const menus = getMenu();
            const nextMenuId = menus.length > 0 ? Math.max(...menus.map(m => m.id)) + 1 : 1;
            menus.push({ id: nextMenuId, restaurantId, name, category, price, description, image, diet });
            saveMenu(menus);
            alert('Menu item added.');
            menuItemForm.reset();
            loadMenu();
        });
    }

    reviewForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = document.getElementById('reviewText').value.trim();
        const rating = Number(document.getElementById('reviewRating').value);
        if (!text || !rating) {
            alert('Please provide review text and rating.');
            return;
        }
        addReview(text, rating);
        reviewForm.reset();
        alert('Thank you for your review!');
    });

    logoutBtn.addEventListener('click', () => {
        logout();
    });

    searchBtn.addEventListener('click', () => {
        const query = restaurantSearch.value.trim().toLowerCase();
        let items = getMenu();
        if (query) {
            items = items.filter(item => item.name.toLowerCase().includes(query) || item.description.toLowerCase().includes(query));
        }

        const restaurantSelect = document.getElementById('restaurantSelect');
        const restaurantId = restaurantSelect?.value === 'all' ? 'all' : Number(restaurantSelect?.value);
        if (restaurantId && restaurantId !== 'all') {
            items = items.filter(item => item.restaurantId === restaurantId);
        }

        const category = getActiveCategory();
        if (category && category !== 'all') {
            items = items.filter(item => item.category === category);
        }

        const diet = getActiveDiet();
        if (diet && diet !== 'all') {
            items = items.filter(item => (item.diet || '').toLowerCase() === diet.toLowerCase());
        }

        populateMenu(items);
    });

    document.querySelectorAll('.category-btn').forEach(button => {
        button.addEventListener('click', () => {
            document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
            button.classList.add('active');
            loadMenu();
        });
    });

    document.querySelectorAll('.diet-btn').forEach(button => {
        button.addEventListener('click', () => {
            document.querySelectorAll('.diet-btn').forEach(b => b.classList.remove('active'));
            button.classList.add('active');
            loadMenu();
        });
    });

    const restaurantSelect = document.getElementById('restaurantSelect');
    if (restaurantSelect) {
        restaurantSelect.addEventListener('change', loadMenu);
    }

    initUI();
});
