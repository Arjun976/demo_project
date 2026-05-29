# Project Architecture & Data Flow Guide

Welcome! This guide explains how your Headless WordPress practice project is built, how data moves from the "backend" to your screen, and how to manage your GraphQL setup.

---

## 1. The High-Level View
Your project uses a **Headless Architecture**. This means the "Backend" (where data lives) is separate from the "Frontend" (what the user sees).

*   **Frontend:** Next.js (React)
*   **Backend (Mock):** A GraphQL API running inside your Next.js app.
*   **Bridge:** Apollo Client (The tool that fetches the data).

---

## 2. How the GraphQL API is Set Up
In a real project, your data would come from a WordPress site with the **WPGraphQL** plugin. For this practice, we created a "Mock API" that mimics WordPress.

*   **Location:** `app/api/graphql/route.js`
*   **Technology:** `graphql-yoga`
*   **How it works:** 
    *   **Schema:** Defines what data *can* be asked for (e.g., `Page`, `Service`, `ImageNode`).
    *   **Resolvers:** These are functions that return the actual data (like the titles and Unsplash image URLs).

**To add or change data:** You edit the `resolvers` section in that file.

---

## 3. How the Data is "Wired" (The Bridge)
To get data from the API into your React components, we use two files in the `lib/` folder:

1.  **`lib/apollo-client.js`**: This creates a "Client" that knows where your API is located (`/api/graphql`).
2.  **`lib/queries.js`**: This contains the **GraphQL Queries**. These are specific requests written in the GraphQL language that ask for only the data you need.

---

## 4. How Data Displays on the Page
Let's look at the flow in `app/page.js`:

1.  **Request:** The `HomePage()` function calls `client.query({ query: GET_HOMEPAGE_DATA })`.
2.  **Fetch:** Apollo Client sends that request to `/api/graphql`.
3.  **Receive:** The API responds with a JSON object containing your titles, descriptions, and images.
4.  **Extract:** We "destructure" the data:
    ```javascript
    const pageData = data?.page?.homepageFields;
    const services = data?.services;
    ```
5.  **Render:** 
    *   Simple text is shown using curly braces: `{pageData?.bannerTitle}`.
    *   Lists (like Services) are handled with `.map()`:
        ```javascript
        {services?.map((service) => (
          <h3 key={service.id}>{service.title}</h3>
        ))}
        ```

---

## 5. How to Set Up/Change GraphQL
If you want to move from this "Mock" data to a **Real WordPress site**:

1.  **Install WordPress:** Set up a local or live WP site.
2.  **Install Plugins:** Install the **WPGraphQL** plugin.
3.  **Update Endpoint:** In `lib/apollo-client.js`, change the `uri` from `/api/graphql` to `https://your-wp-site.com/graphql`.
4.  **Match Queries:** Ensure the queries in `lib/queries.js` match the structure of your real WordPress data (WPGraphQL usually provides a "GraphiQL" IDE inside WordPress to help you test this).

---

## 6. Important Notes for Beginners
*   **Server Components:** `app/page.js` is a "Server Component." This means it fetches data on the server *before* sending the page to your browser, which is great for SEO and speed.
*   **Images:** We use the `next/image` component for performance. Because images come from Unsplash, we have to "allow" `images.unsplash.com` in your `next.config.mjs` file.
*   **Tailwind CSS:** Styles are handled using Tailwind utility classes (like `bg-gray-900` or `text-white`) directly in the HTML tags.
