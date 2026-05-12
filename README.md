# Bookmarks

A full-featured Django web application that allows users to easily bookmark images from across the web. It includes a custom bookmarklet for scraping images, a modern Dark Mode UI, and seamless social authentication.

## Features

- **Image Bookmarklet:** Drag and drop a custom bookmarklet to your browser's bookmarks bar to scrape and save images from any website.
- **Modern UI/UX:** A sleek, premium Dark Mode design utilizing glassmorphism, smooth animations, and a responsive layout.
- **Social Authentication:** Secure user login via Google OAuth 2.0.
- **Image Management:** View, like, and manage your bookmarked images in a dedicated dashboard. Automatically generates thumbnails for performance.
- **Secure Development:** Configured to run locally over HTTPS using `django-extensions` and `Werkzeug`.

## Tech Stack

- **Backend:** Django 5, Python
- **Database:** SQLite (default for development)
- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Key Libraries:** `social-auth-app-django`, `django-extensions`, `easy-thumbnails`, `python-decouple`, `requests`

## Getting Started

### Prerequisites

- Python 3.10+
- Git

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Aryan1196/Bookmarks.git
   cd Bookmarks/bookmarks
   ```

2. **Create a virtual environment:**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows use `venv\Scripts\activate`
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Environment Variables:**
   Create a `.env` file in the same directory as `manage.py` and configure your OAuth keys:
   ```env
   GOOGLE_OAUTH2_KEY=your_google_oauth2_key
   GOOGLE_OAUTH2_SECRET=your_google_oauth2_secret
   ```

5. **Apply Migrations:**
   ```bash
   python manage.py migrate
   ```

6. **Generate SSL Certificates (for local HTTPS):**
   ```bash
   # Use OpenSSL or another tool to generate cert.crt and cert.key in the root folder.
   ```

7. **Run the Development Server:**
   ```bash
   python manage.py runserver_plus --cert-file cert.crt --key-file cert.key
   ```
   Access the site at `https://127.0.0.1:8000/`.

## Usage
- Register or log in with your Google account.
- Navigate to the dashboard and drag the "Bookmark it" button to your bookmarks bar.
- Visit any website, click the bookmarklet, and choose an image to save to your Bookmarks app!

## License
This project is open-source and available under the MIT License.