# Personal Library - Front-end 🌸

## Project Description

A web interface developed as a **Single Page Application (SPA)** for a personal library management system. This project is the MVP (Minimum Viable Product) for the Basic Full Stack Development course at **PUC-Rio**.

The application offers a modern, intuitive, and responsive interface to manage books and authors, featuring registration, editing, deletion, filtering, and statistical visualization.

## Features

### Home Page
- **Card-based view** of all registered books.
- **Dynamic filters** by reading status, genre, and search by title/author.
- **Details modal** accessible by clicking on a book.
- **Quick actions** to edit and delete directly on each card.

### Registration/Edit Page
- **Complete form** to add new books.
- **Existing book editing** functionality.
- **Rating system** with interactive stars.
- **Author selection** with the option to register new authors.
- **Field validation** for mandatory inputs.

### Statistics Page
- **Informational cards** with key metrics:
  - Total books
  - Average rating
  - Books read
  - Books currently being read
- **Bar charts** showing:
  - Distribution by genre
  - Distribution by reading status

### Additional Resources
- **SPA Navigation** without page reloads.
- **Responsive design** for mobile devices.
- **Toast notifications** for action feedback.
- **Loading states** during data fetching.
- **Empty states** when no data is available.

## Technologies Used

- **HTML5** – Semantic application structure.
- **CSS3** – Custom styling featuring:
  - CSS Variables for themes.
  - Flexbox and Grid for layouts.
  - Animations and transitions.
  - Responsive design via media queries.
- **JavaScript (ES6+)** – Application logic:
  - Fetch API for back-end communication.
  - Async/await for asynchronous operations.
  - DOM Manipulation.
  - State management.

## File Structure

```
biblioteca-frontend/
├── index.html           # Main SPA page
├── css/
│   └── styles.css       # Custom styles
├── js/
│   ├── api.js           # API communication module
│   └── app.js           # Main application logic
├── assets/              # Static assets (images, icons)
└── README.md            # Project documentation
```

## Application Architecture

### SPA Pattern (Single Page Application)

The application follows the SPA pattern, where all "pages" are loaded within a single HTML file, and navigation is managed via JavaScript without refreshing the page.

**Benefits:**
- Fluid user experience.
- Lower bandwidth consumption after initial load.
- Smooth transitions between views.
- Application state maintained in memory.

### JavaScript Modules

#### api.js - Communication Layer
Centralizes all HTTP requests to the back-end using the API object:

API.listBooks() – GET /books
API.getBook(id) – GET /books/{id}
API.addBook(book) – POST /books
API.updateBook(id, book) – PUT /books/${id}
API.deleteBook(id) – DELETE /books/${id}
API.listAuthors() – GET /authors
API.addAuthor(author) – POST /authors
API.deleteAuthor(id) – DELETE /authors/${id}
API.getStats() – GET /stats

#### app.js - Application Logic
Manages the interface and interactions:
- Application state management.
- Page navigation.
- Dynamic component rendering.
- Form handling.
- Filters and search.
- Modals and notifications.

### State Management

The application uses a global `AppState` object to maintain the state:

```javascript
const AppState = {
    books: [],        // List of books
    authors: [],       // List of authors
    filters: {         // Active filters
        status: '',
        genre: '',
        search: ''
    },
    editingBook: null  // Book currently being edited
};
```

## Installation Instructions

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge).
- The Back-end API running at `http://localhost:5000`.

### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd biblioteca-frontend
```

### Step 2: Run the Application

**Option 1: Open directly in the browser**
Simply open the `index.html` file in your browser:
- **Linux/Mac:** `open index.html`
- **Windows:** `start index.html`

**Option 2: Use a local HTTP server (Recommended)**
To avoid potential CORS issues in some browsers:
- **Python 3:** `python3 -m http.server 8000`
- **Node.js (npx):** `npx http-server -p 8000`
- **PHP:** `php -S localhost:8000`

Then access: `http://localhost:8000`

### Step 3: Configure API URL
If your API is running on a port other than 5000, edit `js/api.js`:
```javascript
const API_BASE_URL = 'http://localhost:5000/api';  // Change here
```

## How to Use

- **View Books:** The home page shows cards. Use filters at the top to sort by status, genre, or search.
- **Add Book:** Click "Add Book" in the menu. Fill out the form, select or add an author, and rate it.
- **Edit/Delete:** Use the pencil (✏️) or trash (🗑️) icons on the book cards.
- **Statistics:** Click "Statistics" in the menu to see metrics and distribution charts.

## API Integration

| Action | Method | Endpoint | Trigger |
|------|--------|----------|------------------|
| List books | GET | /api/books | On Home page load |
| Find book | GET | /api/books/{id} | When editing a book |
| Register book | POST | /api/books | On saving a new book |
| Update book | PUT | /api/books/{id} | On saving an edit |
| Delete book | DELETE | /api/books/{id} | On confirming deletion |
| List authors | GET | /api/authors | On loading the form |
| Register author | POST | /api/authors | When adding an author |
| Statistics | GET | /api/stats | On accessing the Stats page |

## Interface Features

- **Responsive Design:** Adapts to Desktop (Grid), Tablet (2 columns), and Mobile (Single column).
- **Visual Feedback:** Includes loading spinners, toast notifications, and smooth hover effects.
- **Accessibility:** Descriptive labels, button tooltips, and high color contrast.

## Important Notes

### Requirement Compliance
**SPA with Vanilla HTML, CSS, and JS** – No frameworks (React/Vue/Angular).
**Custom CSS Styling** – Over 500 lines of custom CSS code.
**Direct Browser Execution** – Works by opening `index.html`.
**Full API Integration** – Connects to all 8 back-end endpoints.
**Card Display** – Books are displayed in interactive visual cards.

## Author
Maria Browning - Project developed as an MVP for the Basic Full Stack Development course at **PUC-Rio**.
