
# Course Detail Page - Next.js Project

This project implements a high-performance, SEO-optimized "Course Detail" page using **Next.js App Router**, **Tailwind CSS**, and **TypeScript**. It is designed to demonstrate best practices for Server-Side Rendering (SSR), structured data, and semantic HTML.

## Features

-   **Server-Side Rendering (SSR)**: Leveraging Next.js App Router to fetch data on the server for optimal SEO and performance.
-   **Dynamic Metadata**: Automatically generates `<title>`, `<meta name="description">`, and Open Graph (OG) tags based on the course data.
-   **Structured Data (JSON-LD)**: Injects Schema.org `Course` markup to enable Rich Snippets in Google Search results.
-   **Semantic HTML**: Uses `<article>`, `<section>`, `<header>`, `<footer>`, and `<time>` elements for better accessibility and structure.
-   **Performance**: Optimized with `next/image` (using `priority` for LCP) and code-splitting.
-   **Mock Data**: A simulated data service (`src/lib/courses.ts`) mimics API responses.

## Tech Stack

-   **Framework**: Next.js 15+ (App Router)
-   **Language**: TypeScript
-   **Styling**: Tailwind CSS
-   **Deployment**: Ready for Vercel

## Getting Started

1.  **Clone the repository** (if applicable) or download the source.

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Run the development server**:
    ```bash
    npm run dev
    ```

4.  **Open the application**:
    Navigate to [http://localhost:3000](http://localhost:3000).
    -   Click on a course card to view the **Course Detail Page** (e.g., `/courses/advanced-nextjs-seo`).

## Project Structure

```
src/
├── app/
│   ├── courses/
│   │   └── [slug]/
│   │       └── page.tsx    # Course Detail Page (SSR, Metadata, JSON-LD)
│   ├── layout.tsx          # Root Layout
│   └── page.tsx            # Home Page (Course List)
├── lib/
│   └── courses.ts          # Mock Data Service & Types
```

## Key Implementation Details

### 1. Dynamic Metadata (SEO)
Located in `src/app/courses/[slug]/page.tsx`, the `generateMetadata` function fetches course data server-side to populate the `<head>` tags before the page is sent to the client.

### 2. Structured Data (JSON-LD)
We construct a valid Schema.org `Course` object and inject it using:
```tsx
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
/>
```
This allows search engines to understand the specific properties of the course (provider, rating, price).

### 3. Performance Optimization
-   **LCP (Largest Contentful Paint)**: The main course image uses `<Image priority />` to preload critical assets.
-   **CLS (Cumulative Layout Shift)**: Images have defined aspect ratios.
-   **Fonts**: `next/font` is used to optimize font loading.

## Verification

-   **SEO**: Inspect the page source to verify `<title>` and `<meta>` tags.
-   **Rich Snippets**: Test the URL or code snippet in the [Google Rich Results Test](https://search.google.com/test/rich-results).
-   **Accessibility**: The page uses semantic tags (`<article>`, `<time>`, `aria-label`) for better screen reader support.
