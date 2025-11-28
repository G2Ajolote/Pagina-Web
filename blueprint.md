# Project Blueprint

## Overview

This project is a modern, responsive e-commerce page for selling video game accessories. The page will be built using HTML, CSS, and JavaScript, following modern web standards and design principles.

## Current Implementation

### Structure

*   `index.html`: The main entry point of the application. Features a product carousel.
*   `style.css`: Contains all the styles for the application.
*   `main.js`: Handles dynamic functionality, including product rendering and user interactions.
*   `controllers.html`, `chargers.html`, `wheels.html`, `headsets.html`: Separate pages for each product category, displaying products in a grid layout.
*   `embajadores.html`, `acerca-de-nosotros.html`: Additional pages for company information.
*   `img/`: A directory containing all local product images.
*   `blueprint.md`: This file, documenting the project's structure and development plan.

### Design and Features

*   **Responsive Design:** The layout adapts to different screen sizes.
*   **Modern Aesthetics:** The design uses a vibrant color palette and modern typography.
*   **Header Layout:** A three-column header with logo, navigation, and user/search icons.
*   **Navigation:** A dropdown menu for products and links to other sections.
*   **Web Components:** Product listings are created using `ProductCard` custom elements.
*   **Homepage Carousel:** The homepage features a perfectly centered carousel with a larger active slide and side navigation arrows.
*   **Multi-Column Footer:** A comprehensive, responsive footer is implemented on the main page.

## Plan for Current Request

**Goal:** Implement a large, visually engaging "Hero" section on the homepage and reorganize the product carousel into a separate "Featured Products" section.

1.  **Update `blueprint.md`:** Document the plan to add the new Hero section and restructure the homepage.
2.  **Modify `index.html`:**
    *   Introduce a new `<section class="hero">` right after the `<header>`.
    *   This section will contain a title (`<h2>`), subtitle (`<p>`), a call-to-action button (`<a>`), and a representative image (`<img>`).
    *   Restructure the `<main>` element to wrap a new `<section class="featured-products">`.
    *   Move the existing Swiper carousel container inside this new section and add a title like "Novedades".
3.  **Modify `style.css`:**
    *   Add styles for the `.hero` section to create the blue grid background, large typography, and prominent orange button from the user's example.
    *   Style the layout for the hero content and image, ensuring it's responsive (stacking on mobile).
    *   Style the new `.featured-products` section to visually separate it from the hero banner.
    *   Adjust padding and margins on existing elements (`main`, `.swiper-container`) to fit the new layout.