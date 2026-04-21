// Data Management
let books = JSON.parse(localStorage.getItem('lumina_books')) || [
    { id: 1, title: "The Cosmic Odyssey", author: "Dr. Stella Navis", genre: "Science Fiction", price: 29.99, stock: 12, image: "https://images.unsplash.com/photo-1614732414444-096e5f1122d5?auto=format&fit=crop&q=80&w=600" },
    { id: 2, title: "Echoes of Silence", author: "Julian Vane", genre: "Mystery", price: 19.50, stock: 8, image: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&q=80&w=600" },
    { id: 3, title: "Digital Renaissance", author: "Elena Kovac", genre: "Technology", price: 45.00, stock: 15, image: "https://images.unsplash.com/photo-1512428559083-a4351247ef59?auto=format&fit=crop&q=80&w=600" },
    { id: 4, title: "The Green Architect", author: "Marcus Thorne", genre: "Environment", price: 32.25, stock: 5, image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&q=80&w=600" }
];

// DOM Elements
const sections = {
    home: document.getElementById('section-home'),
    library: document.getElementById('section-library'),
    admin: document.getElementById('section-admin')
};

const navLinks = {
    home: document.getElementById('nav-home'),
    library: document.getElementById('nav-library'),
    admin: document.getElementById('nav-admin')
};

const booksDisplay = document.getElementById('books-display');
const adminBooksList = document.getElementById('admin-books-list');
const bookModal = document.getElementById('book-modal');
const bookForm = document.getElementById('book-form');
const searchInput = document.getElementById('book-search');

// Navigation Logic
function showSection(sectionId) {
    Object.values(sections).forEach(s => s.classList.add('hidden'));
    sections[sectionId].classList.remove('hidden');

    Object.values(navLinks).forEach(l => l.classList.remove('active'));
    navLinks[sectionId].classList.add('active');

    if (sectionId === 'library') renderLibrary();
    if (sectionId === 'admin') renderAdmin();
}

navLinks.home.addEventListener('click', (e) => { e.preventDefault(); showSection('home'); });
navLinks.library.addEventListener('click', (e) => { e.preventDefault(); showSection('library'); });
navLinks.admin.addEventListener('click', (e) => { e.preventDefault(); showSection('admin'); });
document.getElementById('logo-home').addEventListener('click', () => showSection('home'));

// CRUD Operations
function renderLibrary(filter = '') {
    booksDisplay.innerHTML = '';
    const filtered = books.filter(b => 
        b.title.toLowerCase().includes(filter.toLowerCase()) ||
        b.author.toLowerCase().includes(filter.toLowerCase()) ||
        b.genre.toLowerCase().includes(filter.toLowerCase())
    );

    filtered.forEach(book => {
        const card = document.createElement('div');
        card.className = 'book-card';
        card.innerHTML = `
            <img src="${book.image || 'https://via.placeholder.com/300x450?text=No+Image'}" alt="${book.title}">
            <div class="book-info">
                <h3>${book.title}</h3>
                <p>${book.author} • ${book.genre}</p>
                <div class="book-meta">
                    <span class="price">$${book.price.toFixed(2)}</span>
                    <button class="btn btn-secondary btn-sm" onclick="alert('Borrowing functionality coming soon!')">View Details</button>
                </div>
            </div>
        `;
        booksDisplay.appendChild(card);
    });
}

function renderAdmin() {
    adminBooksList.innerHTML = '';
    books.forEach((book, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>#${book.id}</td>
            <td>${book.title}</td>
            <td>${book.author}</td>
            <td>${book.genre}</td>
            <td>$${book.price.toFixed(2)}</td>
            <td class="action-btns">
                <button class="btn-icon btn-edit" onclick="openEditModal(${index})">✎</button>
                <button class="btn-icon btn-delete" onclick="deleteBook(${index})">🗑</button>
            </td>
        `;
        adminBooksList.appendChild(row);
    });

    // Update Stats
    document.getElementById('stat-total').textContent = books.length;
    const categories = [...new Set(books.map(b => b.genre))].length;
    document.getElementById('stat-categories').textContent = categories;
}

function saveToStorage() {
    localStorage.setItem('lumina_books', JSON.stringify(books));
}

function deleteBook(index) {
    if (confirm('Are you sure you want to delete this book?')) {
        books.splice(index, 1);
        saveToStorage();
        renderAdmin();
    }
}

// Modal Logic
document.getElementById('btn-add-book').addEventListener('click', () => {
    document.getElementById('modal-title').textContent = 'Add New Book';
    document.getElementById('edit-index').value = '';
    bookForm.reset();
    bookModal.classList.remove('hidden');
});

document.getElementById('btn-close-modal').addEventListener('click', () => {
    bookModal.classList.add('hidden');
});

function openEditModal(index) {
    const book = books[index];
    document.getElementById('modal-title').textContent = 'Edit Book';
    document.getElementById('edit-index').value = index;
    document.getElementById('input-title').value = book.title;
    document.getElementById('input-author').value = book.author;
    document.getElementById('input-genre').value = book.genre;
    document.getElementById('input-price').value = book.price;
    document.getElementById('input-stock').value = book.stock;
    bookModal.classList.remove('hidden');
}

bookForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const index = document.getElementById('edit-index').value;
    const bookData = {
        id: index === '' ? (books.length ? Math.max(...books.map(b => b.id)) + 1 : 1) : books[index].id,
        title: document.getElementById('input-title').value,
        author: document.getElementById('input-author').value,
        genre: document.getElementById('input-genre').value,
        price: parseFloat(document.getElementById('input-price').value),
        stock: parseInt(document.getElementById('input-stock').value),
        image: index === '' ? `https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=600&sig=${Math.random()}` : books[index].image
    };

    if (index === '') {
        books.push(bookData);
    } else {
        books[index] = bookData;
    }

    saveToStorage();
    renderAdmin();
    bookModal.classList.add('hidden');
});

// Search Logic
searchInput.addEventListener('input', (e) => {
    renderLibrary(e.target.value);
});

// Initialize
showSection('home');
renderLibrary();
renderAdmin();
bookModal.classList.add('hidden'); // Ensure hidden on start
