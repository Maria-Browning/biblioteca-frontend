/**
 * Main Application — Personal Library SPA
 * Manages all UI logic and user interactions
 */

// Application state
const AppState = {
    books: [],
    authors: [],
    filters: {
        status: '',
        genre: '',
        search: ''
    },
    editingBook: null
};

/**
 * App initialization
 */
document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

async function initApp() {
    setupNavigation();
    setupForms();
    setupFilters();
    setupModal();

    await loadData();
    renderBooks();
}

/**
 * PAGE NAVIGATION
 */
function setupNavigation() {
    const navButtons = document.querySelectorAll('.nav-btn');

    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const pageName = btn.dataset.page;
            navigateTo(pageName);
        });
    });
}

function navigateTo(pageName) {
    // Update nav buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.page === pageName) {
            btn.classList.add('active');
        }
    });

    // Update pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(`page-${pageName}`).classList.add('active');

    // Page-specific actions
    if (pageName === 'home') {
        renderBooks();
    } else if (pageName === 'add') {
        clearBookForm();
    } else if (pageName === 'stats') {
        loadStats();
    }
}

/**
 * DATA LOADING
 */
async function loadData() {
    try {
        showLoading(true);

        // Load books and authors in parallel
        const [booksData, authorsData] = await Promise.all([
            API.listBooks(),
            API.listAuthors()
        ]);

        AppState.books = booksData.books || [];
        AppState.authors = authorsData.authors || [];

        // Populate author select
        populateAuthorSelect();
        // Render authors list
        renderAuthorsList();
        // Populate genre filter
        populateGenreFilter();

        showLoading(false);
    } catch (error) {
        showLoading(false);
        showToast('error loading data: ' + error.message, 'error');
    }
}

function populateAuthorSelect() {
    const select = document.getElementById('book-author');
    select.innerHTML = '<option value=""></option>';

    AppState.authors.forEach(author => {
        const option = document.createElement('option');
        option.value = author.id;
        option.textContent = author.name;
        select.appendChild(option);
    });
}

function renderAuthorsList() {
    const container = document.getElementById('authors-list');
    if (!container) return;

    if (AppState.authors.length === 0) {
        container.innerHTML = '<p style="color:var(--text-secondary);font-size:0.875rem;">no authors registered yet.</p>';
        return;
    }

    container.innerHTML = '';
    AppState.authors.forEach(author => {
        const row = document.createElement('div');
        row.style.cssText = 'display:flex;align-items:center;justify-content:space-between;padding:0.5rem 0.75rem;border-radius:10px;margin-bottom:0.4rem;background:var(--bg-secondary);';
        row.innerHTML = `
            <span style="font-size:0.9rem;color:var(--text-primary);font-weight:600;">${author.name}
                ${author.nationality ? `<span style="font-size:0.78rem;color:var(--text-secondary);font-weight:400;"> — ${author.nationality}</span>` : ''}
            </span>
            <button onclick="deleteAuthor(${author.id})" class="btn-icon" title="delete author" style="font-size:0.85rem;padding:0.25rem 0.5rem;">🗑️</button>
        `;
        container.appendChild(row);
    });
}

async function deleteAuthor(id) {
    if (!confirm('are you sure you want to delete this author?')) return;
    try {
        await API.deleteAuthor(id);
        showToast('author deleted!', 'success');
        // Reload authors and update UI
        const authorsData = await API.listAuthors();
        AppState.authors = authorsData.authors || [];
        populateAuthorSelect();
        renderAuthorsList();
    } catch (error) {
        showToast('error deleting author: ' + error.message, 'error');
    }
}

function populateGenreFilter() {
    const select = document.getElementById('filter-genre');
    // Keep the first "all" option and remove the rest
    while (select.options.length > 1) {
        select.remove(1);
    }

    const genres = [...new Set(AppState.books.map(b => b.genre).filter(Boolean))];

    genres.forEach(genre => {
        const option = document.createElement('option');
        option.value = genre;
        option.textContent = genre;
        select.appendChild(option);
    });
}

/**
 * BOOK RENDERING
 */
function renderBooks() {
    const container = document.getElementById('books-container');
    const emptyState = document.getElementById('empty-state');

    // Apply filters
    const filteredBooks = filterBooks();

    if (filteredBooks.length === 0) {
        container.innerHTML = '';
        emptyState.classList.remove('hidden');
        return;
    }

    emptyState.classList.add('hidden');
    container.innerHTML = '';

    filteredBooks.forEach(book => {
        const card = createBookCard(book);
        container.appendChild(card);
    });
}

function createBookCard(book) {
    const card = document.createElement('div');
    card.className = 'book-card';

    // Status badge class
    let statusClass = 'badge-status';
    if (book.reading_status === 'reading') statusClass += ' reading';
    if (book.reading_status === 'unread') statusClass += ' unread';

    // Rating stars
    const rating = book.rating || 0;
    const stars = '★'.repeat(rating) + '☆'.repeat(5 - rating);

    card.innerHTML = `
        <div class="book-header">
            <h3 class="book-title">${book.title}</h3>
            <p class="book-author">by ${book.author?.name || 'unknown author'}</p>
        </div>
        <div class="book-meta">
            ${book.genre ? `<span class="book-badge badge-genre">${book.genre}</span>` : ''}
            ${book.year ? `<span class="book-badge badge-year">${book.year}</span>` : ''}
            <span class="book-badge ${statusClass}">${book.reading_status}</span>
        </div>
        ${rating > 0 ? `<div class="book-rating">${stars}</div>` : ''}
        ${book.synopsis ? `<p class="book-synopsis">${book.synopsis}</p>` : ''}
        <div class="book-actions">
            <button class="btn-icon btn-edit" onclick="editBook(${book.id})" title="Edit">✏️</button>
            <button class="btn-icon btn-delete" onclick="confirmDelete(${book.id})" title="Delete">🗑️</button>
        </div>
    `;

    // Click on card opens detail modal
    card.addEventListener('click', (e) => {
        if (!e.target.closest('.book-actions')) {
            showBookDetails(book);
        }
    });

    return card;
}

/**
 * FILTERS
 */
function setupFilters() {
    const statusFilter = document.getElementById('filter-status');
    const genreFilter = document.getElementById('filter-genre');
    const searchInput = document.getElementById('search-input');

    statusFilter.addEventListener('change', (e) => {
        AppState.filters.status = e.target.value;
        renderBooks();
    });

    genreFilter.addEventListener('change', (e) => {
        AppState.filters.genre = e.target.value;
        renderBooks();
    });

    searchInput.addEventListener('input', (e) => {
        AppState.filters.search = e.target.value.toLowerCase();
        renderBooks();
    });
}

function filterBooks() {
    return AppState.books.filter(book => {
        // Filter by status
        if (AppState.filters.status && book.reading_status !== AppState.filters.status) {
            return false;
        }

        // Filter by genre
        if (AppState.filters.genre && book.genre !== AppState.filters.genre) {
            return false;
        }

        // Filter by search term
        if (AppState.filters.search) {
            const term = AppState.filters.search;
            const title = book.title.toLowerCase();
            const author = book.author?.name?.toLowerCase() || '';

            if (!title.includes(term) && !author.includes(term)) {
                return false;
            }
        }

        return true;
    });
}

/**
 * FORMS
 */
function setupForms() {
    // Book form
    const bookForm = document.getElementById('book-form');
    bookForm.addEventListener('submit', saveBook);

    // Cancel button
    const cancelBtn = document.getElementById('cancel-btn');
    cancelBtn.addEventListener('click', () => {
        clearBookForm();
        navigateTo('home');
    });

    // Rating stars
    const stars = document.querySelectorAll('.star');
    stars.forEach(star => {
        star.addEventListener('click', () => {
            const rating = parseInt(star.dataset.rating);
            document.getElementById('book-rating').value = rating;
            updateStars(rating);
        });
    });

    // Author form
    const authorForm = document.getElementById('author-form');
    authorForm.addEventListener('submit', saveAuthor);
}

function updateStars(rating) {
    const stars = document.querySelectorAll('.star');
    stars.forEach((star, index) => {
        if (index < rating) {
            star.classList.add('active');
        } else {
            star.classList.remove('active');
        }
    });
}

async function saveBook(e) {
    e.preventDefault();

    const book = {
        title: document.getElementById('book-title').value,
        author_id: parseInt(document.getElementById('book-author').value) || null,
        year: parseInt(document.getElementById('book-year').value) || null,
        genre: document.getElementById('book-genre').value || null,
        reading_status: document.getElementById('book-status').value,
        rating: parseInt(document.getElementById('book-rating').value) || null,
        synopsis: document.getElementById('book-synopsis').value || null
    };

    try {
        const bookId = document.getElementById('book-id').value;

        if (bookId) {
            // Update existing book
            await API.updateBook(bookId, book);
            showToast('book updated!', 'success');
        } else {
            // Add new book
            await API.addBook(book);
            showToast('book added!', 'success');
        }

        await loadData();
        clearBookForm();
        navigateTo('home');
    } catch (error) {
        showToast('error saving book: ' + error.message, 'error');
    }
}

async function saveAuthor(e) {
    e.preventDefault();

    const author = {
        name: document.getElementById('author-name').value,
        nationality: document.getElementById('author-nationality').value || null
    };

    try {
        await API.addAuthor(author);
        showToast('author added!', 'success');

        // Clear form
        document.getElementById('author-form').reset();

        // Reload authors and update UI
        const authorsData = await API.listAuthors();
        AppState.authors = authorsData.authors || [];
        populateAuthorSelect();
        renderAuthorsList();
    } catch (error) {
        showToast('error adding author: ' + error.message, 'error');
    }
}

function clearBookForm() {
    document.getElementById('book-form').reset();
    document.getElementById('book-id').value = '';
    document.getElementById('book-rating').value = '0';
    document.getElementById('form-title').textContent = 'add a new book here';
    updateStars(0);
    AppState.editingBook = null;
}

/**
 * EDIT AND DELETE BOOKS
 */
function editBook(id) {
    try {
        const book = AppState.books.find(b => b.id === id);
        if (!book) return;

        AppState.editingBook = book;

        // Fill form with book data
        document.getElementById('book-id').value = book.id;
        document.getElementById('book-title').value = book.title;
        document.getElementById('book-author').value = book.author?.id || '';
        document.getElementById('book-year').value = book.year || '';
        document.getElementById('book-genre').value = book.genre || '';
        document.getElementById('book-status').value = book.reading_status;
        document.getElementById('book-rating').value = book.rating || 0;
        document.getElementById('book-synopsis').value = book.synopsis || '';
        document.getElementById('form-title').textContent = 'edit book';

        updateStars(book.rating || 0);

        navigateTo('add');
    } catch (error) {
        showToast('error loading book: ' + error.message, 'error');
    }
}

async function confirmDelete(id) {
    if (!confirm('are you sure you want to delete this book?')) {
        return;
    }

    try {
        await API.deleteBook(id);
        showToast('book deleted!', 'success');
        await loadData();
        renderBooks();
    } catch (error) {
        showToast('error deleting book: ' + error.message, 'error');
    }
}

/**
 * BOOK DETAIL MODAL
 */
function setupModal() {
    const modal = document.getElementById('book-modal');
    const overlay = modal.querySelector('.modal-overlay');
    const closeBtn = modal.querySelector('.modal-close');

    overlay.addEventListener('click', closeModal);
    closeBtn.addEventListener('click', closeModal);
}

function showBookDetails(book) {
    const modal = document.getElementById('book-modal');
    const modalBody = document.getElementById('modal-body');

    const rating = book.rating || 0;
    const stars = '★'.repeat(rating) + '☆'.repeat(5 - rating);

    modalBody.innerHTML = `
        <h2 class="modal-book-title">${book.title}</h2>
        <div class="modal-book-info">
            <div class="modal-info-row">
                <span class="modal-info-label">Author:</span>
                <span class="modal-info-value">${book.author?.name || 'Unknown'}</span>
            </div>
            ${book.author?.nationality ? `
            <div class="modal-info-row">
                <span class="modal-info-label">Nationality:</span>
                <span class="modal-info-value">${book.author.nationality}</span>
            </div>
            ` : ''}
            ${book.year ? `
            <div class="modal-info-row">
                <span class="modal-info-label">Year:</span>
                <span class="modal-info-value">${book.year}</span>
            </div>
            ` : ''}
            ${book.genre ? `
            <div class="modal-info-row">
                <span class="modal-info-label">Genre:</span>
                <span class="modal-info-value">${book.genre}</span>
            </div>
            ` : ''}
            <div class="modal-info-row">
                <span class="modal-info-label">Status:</span>
                <span class="modal-info-value">${book.reading_status}</span>
            </div>
            ${rating > 0 ? `
            <div class="modal-info-row">
                <span class="modal-info-label">Rating:</span>
                <span class="modal-info-value" style="color: #fbbf24; font-size: 1.2rem;">${stars}</span>
            </div>
            ` : ''}
            ${book.synopsis ? `
            <div class="modal-info-row" style="flex-direction: column; gap: 0.5rem;">
                <span class="modal-info-label">Synopsis:</span>
                <span class="modal-info-value" style="line-height: 1.6;">${book.synopsis}</span>
            </div>
            ` : ''}
        </div>
    `;

    modal.classList.remove('hidden');
}

function closeModal() {
    const modal = document.getElementById('book-modal');
    modal.classList.add('hidden');
}

/**
 * STATISTICS
 */
async function loadStats() {
    try {
        const stats = await API.getStats();

        // Helper to safely set text content
        const setText = (id, value) => {
            const el = document.getElementById(id);
            if (el) el.textContent = value;
        };

        // Update stat cards
        setText('stat-total', stats.total_books ?? 0);
        setText('stat-rating', (stats.average_rating ?? 0).toFixed(1));

        // Calculate read and reading counts
        const readCount = stats.by_status?.find(s => s.reading_status === 'read')?.count || 0;
        const readingCount = stats.by_status?.find(s => s.reading_status === 'reading')?.count || 0;

        setText('stat-read', readCount);
        setText('stat-reading', readingCount);

        // Render charts
        renderGenreChart(stats.by_genre);
        renderStatusChart(stats.by_status);
    } catch (error) {
        showToast('error loading stats: ' + error.message, 'error');
    }
}

function renderGenreChart(data) {
    const container = document.getElementById('genre-chart');
    if (!container) return;
    container.innerHTML = '';

    if (!data || data.length === 0) {
        container.innerHTML = '<p style="color: var(--text-secondary);">no data available</p>';
        return;
    }

    const maxValue = Math.max(...data.map(d => d.count));

    data.forEach(item => {
        const percentage = (item.count / maxValue) * 100;

        const bar = document.createElement('div');
        bar.className = 'chart-bar';
        bar.innerHTML = `
            <span class="chart-label">${item.genre || 'no genre'}</span>
            <div class="chart-bar-container">
                <div class="chart-bar-fill" style="width: ${percentage}%">
                    ${item.count}
                </div>
            </div>
        `;
        container.appendChild(bar);
    });
}

function renderStatusChart(data) {
    const container = document.getElementById('status-chart');
    if (!container) return;
    container.innerHTML = '';

    if (!data || data.length === 0) {
        container.innerHTML = '<p style="color: var(--text-secondary);">no data available</p>';
        return;
    }

    const maxValue = Math.max(...data.map(d => d.count));

    data.forEach(item => {
        const percentage = (item.count / maxValue) * 100;

        const bar = document.createElement('div');
        bar.className = 'chart-bar';
        bar.innerHTML = `
            <span class="chart-label">${item.reading_status}</span>
            <div class="chart-bar-container">
                <div class="chart-bar-fill" style="width: ${percentage}%">
                    ${item.count}
                </div>
            </div>
        `;
        container.appendChild(bar);
    });
}

/**
 * UTILITIES
 */


function showLoading(show) {
    const loading = document.getElementById('loading');
    if (show) {
        loading.classList.remove('hidden');
    } else {
        loading.classList.add('hidden');
    }
}

function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');

    toastMessage.textContent = message;
    toast.classList.remove('hidden');

    setTimeout(() => {
        toast.classList.add('hidden');
    }, 3000);
}

/**
 * Expose global functions needed for inline events
 */
window.editBook = editBook;
window.confirmDelete = confirmDelete;
