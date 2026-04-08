## Plan for Semera Local Business Directory App

**1. Project Setup:**
    * Initialize a new frontend project.

**2. Core Features:**
    * **Categories:** Implement distinct sections for Hotels, Hospitals, and Shops.
    * **Business Listings:** For each category, display:
        * Business Name
        * Phone Number
        * Location Description
        * Button to open Google Maps with the location.
    * **Design:** Simple and clean user interface.

**3. Implementation Steps:**
    * **Frontend Engineer:**
        * Generate necessary images using `generate_images_bulk`.
        * Create UI components for:
            * Category selection/display.
            * Business list view.
            * Individual business details view (including map button).
        * Implement navigation between categories and listings.
        * Ensure the design is clean and user-friendly.
    * **Supabase Engineer:** (Not required for this initial phase as no database or edge functions are explicitly mentioned for persistence or complex backend logic.)

**4. Future Considerations (Out of Scope for initial build):**
    * User reviews and ratings.
    * Search functionality.
    * Admin panel for adding/managing businesses.
    * Data persistence using a database.
