# Bill Calculator

A simple web-based bill calculator application that computes the total price based on product price and quantity.

## Features

- Calculate total bill amount
- Input product name, price, and quantity
- Real-time calculations

## Project Structure

```
├── index.html      # Main HTML file
├── script.js       # JavaScript logic
├── styles.css      # CSS styling
└── .github/workflows/ci.yml  # GitHub Actions CI workflow
```

## How to Run Locally

### Option 1: Using a Local Server

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Mini-Project
   ```

2. **Start a local server** (choose one method)

   **Using Python:**
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Python 2
   python -m SimpleHTTPServer 8000
   ```

   **Using Node.js (http-server):**
   ```bash
   npm install -g http-server
   http-server
   ```

   **Using Live Server (VS Code Extension):**
   - Install the "Live Server" extension in VS Code
   - Right-click on `index.html` and select "Open with Live Server"

3. **Access the application**
   - Open your browser and navigate to `http://localhost:8000`

### Option 2: Direct File Access

- Simply open `index.html` directly in your web browser by double-clicking the file

## Usage

1. Enter the product name
2. Enter the product price (in Rs.)
3. Enter the quantity (1-10)
4. Click "Submit" to calculate the total price
5. The total amount will be displayed in the output field

## GitHub Actions CI/CD

This project includes a GitHub Actions workflow that:

- **Triggers on:** Push to `main`/`master` branch or Pull Requests
- **Validates:**
  - HTML structure using `html-validate`
  - Checks for required files (index.html, script.js, styles.css)
  - Lints JavaScript with `jshint`

The workflow runs automatically on every commit and pull request to ensure code quality.

## Requirements

- Modern web browser (Chrome, Firefox, Safari, Edge)
- No backend server required
- No external dependencies (pure HTML, CSS, JavaScript)

## License

Open source - feel free to use and modify
