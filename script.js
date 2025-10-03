document.addEventListener('DOMContentLoaded', () => {
    // --- DOM Element References ---
    const sidebar = document.getElementById('sidebar');
    const menuButton = document.getElementById('menu-button');
    const closeSidebarButton = document.getElementById('close-sidebar');
    const passwordInput = document.getElementById('password-input');
    const passwordSubmit = document.getElementById('password-submit');
    const adminPanel = document.getElementById('admin-panel');
    const postForm = document.getElementById('post-form');
    const adminPostsList = document.getElementById('admin-posts-list');
    const productGrid = document.getElementById('product-grid');
    const searchInput = document.getElementById('search-input');
    const trendingGrid = document.getElementById('trending-grid');
    const mostViewedGrid = document.getElementById('most-viewed-grid');

    // --- Core Functions ---
    const getProducts = () => {
        const products = JSON.parse(localStorage.getItem('products')) || [];
        return products;
    };

    const saveProducts = (products) => {
        localStorage.setItem('products', JSON.stringify(products));
    };

    const renderProducts = (products, container) => {
        container.innerHTML = '';
        products.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <div class="product-image-container">
                    <img src="${product.image}" alt="${product.name}" class="product-image">
                    ${product.category ? `<span class="product-tag">${product.category}</span>` : ''}
                </div>
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <a href="${product.link}" target="_blank" class="product-button">View on Amazon</a>
            `;
            container.appendChild(card);
        });
    };

    const renderAdminPosts = () => {
        const products = getProducts();
        adminPostsList.innerHTML = '';
        products.forEach((product, index) => {
            const listItem = document.createElement('li');
            listItem.className = 'admin-post-item';
            listItem.innerHTML = `
                <span>${product.name} (${product.category})</span>
                <button class="admin-delete-button" data-index="${index}">Delete</button>
            `;
            adminPostsList.appendChild(listItem);
        });

        // Add event listeners for delete buttons
        document.querySelectorAll('.admin-delete-button').forEach(button => {
            button.addEventListener('click', (e) => {
                const index = e.target.dataset.index;
                deleteProduct(index);
            });
        });
    };

    const loadContent = () => {
        const products = getProducts();
        const trendingProducts = products.filter(p => p.category === 'trending');
        const mostViewedProducts = products.filter(p => p.category === 'most-viewed');

        renderProducts(products, productGrid);
        renderProducts(trendingProducts, trendingGrid);
        renderProducts(mostViewedProducts, mostViewedGrid);
    };

    // --- Event Listeners ---

    // Toggle sidebar visibility
    menuButton.addEventListener('click', () => {
        sidebar.classList.add('show');
    });

    closeSidebarButton.addEventListener('click', () => {
        sidebar.classList.remove('show');
    });

    // Handle password submission
    passwordSubmit.addEventListener('click', () => {
        const password = passwordInput.value;
        const correctPassword = "Danien-ux";
        if (password === correctPassword) {
            document.getElementById('password-container').style.display = 'none';
            adminPanel.classList.add('show');
            renderAdminPosts();
        } else {
            alert('Incorrect password. Please try again.');
            passwordInput.value = '';
        }
    });

    // Handle product posting
    postForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('product-name').value;
        const description = document.getElementById('product-description').value;
        const image = document.getElementById('product-image').value;
        const link = document.getElementById('product-link').value;
        const category = document.getElementById('product-category').value;

        if (name && description && image && link) {
            const products = getProducts();
            products.push({ name, description, image, link, category });
            saveProducts(products);
            postForm.reset();
            renderAdminPosts();
            loadContent(); // Refresh the main page content
        } else {
            alert('Please fill out all fields.');
        }
    });

    // Handle search
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const allProducts = getProducts();
        const filteredProducts = allProducts.filter(product =>
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm)
        );
        renderProducts(filteredProducts, productGrid);
    });

    // --- Admin Post Management ---
    const deleteProduct = (index) => {
        const products = getProducts();
        products.splice(index, 1);
        saveProducts(products);
        renderAdminPosts();
        loadContent();
    };

    // --- Initial Load ---
    loadContent();
});
