/**
 * API Communication Module
 * Centralizes all HTTP requests to the back-end
 */

const API_BASE_URL = 'http://localhost:5000/api';

const API = {
    /**
     * Helper function to make HTTP requests
     */
    async request(endpoint, options = {}) {
        try {
            const response = await fetch(`${API_BASE_URL}${endpoint}`, {
                headers: {
                    'Content-Type': 'application/json',
                    ...options.headers
                },
                ...options
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'request error');
            }

            return data;
        } catch (error) {
            console.error('API error:', error);
            throw error;
        }
    },

    /**
     * BOOKS
     */

    // GET /api/books - list all books
    async listBooks() {
        return await this.request('/books');
    },

    // GET /api/books/{id} - get a specific book
    async getBook(id) {
        return await this.request(`/books/${id}`);
    },

    // POST /api/books - add a new book
    async addBook(book) {
        return await this.request('/books', {
            method: 'POST',
            body: JSON.stringify(book)
        });
    },

    // PUT /api/books/{id} - update a book
    async updateBook(id, book) {
        return await this.request(`/books/${id}`, {
            method: 'PUT',
            body: JSON.stringify(book)
        });
    },

    // DELETE /api/books/{id} - delete a book
    async deleteBook(id) {
        return await this.request(`/books/${id}`, {
            method: 'DELETE'
        });
    },

    /**
     * AUTHORS
     */

    // GET /api/authors - list all authors
    async listAuthors() {
        return await this.request('/authors');
    },

    // POST /api/authors - add a new author
    async addAuthor(author) {
        return await this.request('/authors', {
            method: 'POST',
            body: JSON.stringify(author)
        });
    },

    // DELETE /api/authors/{id} - delete an author
    async deleteAuthor(id) {
        return await this.request(`/authors/${id}`, {
            method: 'DELETE'
        });
    },

    /**
     * STATISTICS
     */

    // GET /api/stats - get library statistics
    async getStats() {
        return await this.request('/stats');
    }
};
