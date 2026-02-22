# Coffee R Us - Admin Portal

## About This Project

I built this project as a summative lab for my React course. It is a Single Page Application (SPA) that serves as an administrator portal for a coffee e-commerce store called **Coffee R Us**. I chose to build a coffee shop because I wanted to work with a product I'm passionate about, and it gave me a great opportunity to practice all the React concepts I've been learning.

The app lets an administrator manage the product catalog — they can view all products, add new ones, edit existing product details (like price, description, and origin), and search through the catalog in real time.

## Features

- **Landing Page**: A welcoming home page that describes the store and showcases featured products.
- **Product Listing**: A page that displays all coffee products in a responsive grid layout.
- **Product Detail & Edit**: Each product has its own detail page where the admin can view and edit product information (name, price, description, origin).
- **Add New Product**: A form page that allows the admin to add a brand new coffee product to the catalog.
- **Search Functionality**: A search bar in the navigation that dynamically filters products by name, description, or origin.
- **Client-Side Routing**: I used React Router to handle navigation between pages without full page reloads.
- **Simulated Backend**: I used JSON Server to simulate a REST API so all changes (add, edit) persist in a `db.json` file.
- **Responsive Design**: The layout adapts to different screen sizes — it looks good on desktop, tablet, and mobile.

## Tech Stack

- **React 19** (with Vite for fast development)
- **React Router** for client-side routing
- **JSON Server** for the simulated backend API
- **Vitest** and **React Testing Library** for unit tests
- **CSS** (custom, no frameworks) for styling

## React Concepts I Used

- **useState** — for managing local component state (form inputs, edit mode toggle, messages).
- **useEffect** — for fetching data when the app loads and when route parameters change.
- **useContext** — for sharing global state (products, store info, search term) across all components.
- **useRef** — for referencing the search input and the add product form element.
- **useId** — for generating unique IDs for form labels (accessibility best practice).
- **Custom Hook (`useStore`)** — I created this hook to make it easy to access the store context from any component.

## Project Structure

```
showcase-app/
├── db.json                  # Simulated backend data
├── index.html               # HTML entry point
├── package.json             # Dependencies and scripts
├── vite.config.js           # Vite configuration (includes test setup)
├── public/                  # Static assets
└── src/
    ├── main.jsx             # App entry point
    ├── App.jsx              # Root component with routing
    ├── App.css              # App layout styles
    ├── index.css            # Global styles
    ├── components/          # All React components
    │   ├── Navbar.jsx       # Navigation bar with search
    │   ├── Home.jsx         # Landing page
    │   ├── Products.jsx     # Product listing page
    │   ├── ProductDetail.jsx # Single product view/edit
    │   └── AddProduct.jsx   # Add new product form
    ├── context/
    │   └── StoreContext.jsx # Global state provider
    ├── hooks/
    │   └── useStore.js      # Custom hook for context access
    ├── styles/              # CSS files for each component
    │   ├── Navbar.css
    │   ├── Home.css
    │   ├── Products.css
    │   ├── ProductDetail.css
    │   └── AddProduct.css
    └── tests/               # Unit tests
        ├── setup.js         # Test environment setup
        ├── Navbar.test.jsx
        ├── Home.test.jsx
        ├── Products.test.jsx
        └── AddProduct.test.jsx
```

## Setup Instructions

### Prerequisites

Make sure you have **Node.js** (version 16 or higher) installed on your computer. You can check by running:

```bash
node --version
```

### Installation

1. **Clone the repository:**

```bash
git clone <your-github-repo-url>
cd showcase-app
```

2. **Install dependencies:**

```bash
npm install
```

### Running the Application

You need to run **two terminals** — one for the JSON Server (backend) and one for the React app (frontend).

**Terminal 1 — Start the backend (JSON Server):**

```bash
npm run server
```

This starts the simulated API at `http://localhost:3001`.

**Terminal 2 — Start the React app:**

```bash
npm run dev
```

This starts the development server at `http://localhost:5173` (Vite will show the exact URL).

### Running Tests

```bash
npm test
```

Or to run tests once without watch mode:

```bash
npm run test:run
```

## API Endpoints (JSON Server)

| Method | Endpoint            | Description              |
|--------|---------------------|--------------------------|
| GET    | `/store_info`       | Get store information    |
| GET    | `/coffee`           | Get all coffee products  |
| GET    | `/coffee/:id`       | Get a single product     |
| POST   | `/coffee`           | Add a new product        |
| PATCH  | `/coffee/:id`       | Update a product         |

## Known Limitations

- The backend is simulated using JSON Server, so data is stored locally in `db.json`. In a real application, I would connect to an actual database.
- Image URLs are linked to external sources (Unsplash). If the external images become unavailable, placeholder images would need to be added.
- There is no authentication — any user can access the admin portal. In a real-world scenario, I would add login functionality.

## What I Learned

Building this project helped me solidify my understanding of:

- How React components communicate through props and context.
- How client-side routing works with React Router.
- How to manage application state with hooks.
- How to make HTTP requests (GET, POST, PATCH) to interact with an API.
- How to write meaningful unit tests for React components.
- How to create a responsive layout with CSS Grid and media queries.
