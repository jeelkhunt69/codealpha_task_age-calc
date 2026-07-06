# Age Calculator

A simple web-based Age Calculator built using HTML, CSS, and JavaScript. This project was made as part of my Web Development internship at CodeAlpha (Task 1).

## Objective

To create a web app where a user can enter their Date of Birth (day, month, year) and instantly find out their exact age in years, months, and days.

## Features

- Input fields for Day, Month, and Year of birth
- Calculates and displays age in **years, months, and days**
- Validates input (checks for empty fields, invalid dates like 31st Feb, and future dates)
- Clean and responsive UI that works on both desktop and mobile
- No page reload — everything happens instantly using JavaScript

## Tech Stack

- **HTML** – for the structure and input form
- **CSS** – for styling and layout
- **JavaScript** – for logic and calculations (using the built-in `Date` object)

No external libraries or frameworks were used. This is a pure HTML/CSS/JS project.

## Folder Structure

```
age-calculator/
├── index.html      # Main HTML file (structure of the page)
├── style.css       # Styling for the page
├── script.js       # JavaScript logic for age calculation
└── README.md        # Project documentation
```

## How It Works

1. User enters their date of birth (day, month, year) in the input fields.
2. On clicking "Calculate Age", the JavaScript:
   - Validates that all fields are filled
   - Checks that the entered date is a real, valid date
   - Checks that the date isn't in the future
   - Calculates the difference between the entered date and today's date
3. The result (age in years, months, and days) is displayed on the screen.

## How to Run

No installation is required — this is a plain HTML/CSS/JS project.

**Option 1: Direct method**
1. Download or clone this folder
2. Double-click `index.html`
3. It will open in your default browser and work right away

**Option 2: Using VS Code + Live Server (recommended for development)**
1. Install [VS Code](https://code.visualstudio.com/)
2. Install the **Live Server** extension from the Extensions panel
3. Open the project folder in VS Code
4. Right-click `index.html` → "Open with Live Server"

## Key Concepts Covered

- DOM Manipulation
- Working with JavaScript Date & Time
- Input validation
- Event handling (form submit)
- Basic responsive CSS design

## Possible Future Improvements

- Add option to calculate age as of a custom date (not just today)
- Show age in total days/weeks/hours as an extra detail
- Add dark mode toggle
- Animate the result display

## Author

Made by [Your Name] as part of the CodeAlpha Web Development Internship.

## License

This project is free to use for learning purposes.
