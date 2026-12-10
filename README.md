# Temperature Converter

## Table of Contents

- [Introduction](#introduction)
- [Application Idea](#application-idea)
- [Features](#features)
- [Technologies Used](#technologies-used)
- [Advanced Web Concepts](#advanced-web-concepts)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
- [Project Structure](#project-structure)
- [Contributors](#contributors)

## Introduction

A simple web application that converts temperatures between Celsius and Fahrenheit. It is built with HTML, CSS, and vanilla JavaScript.

## Application Idea

Temperature units differ between countries and sources, and converting by hand is easy to get wrong. The aim of this application is to give users a quick tool where they type a temperature, choose a direction, and get the converted value instantly.

## Features

- Convert Celsius to Fahrenheit and Fahrenheit to Celsius
- Result rounded to one decimal place
- Radio buttons to choose the conversion direction
- Message prompting the user to select an option if none is chosen
- Centered, card-style layout with hover animation on the button
- Icons from Font Awesome

## Technologies Used

- **HTML5**: Page structure, form, number input, and radio buttons.
- **CSS3**: Styling, Flexbox layout, and button transitions.
- **JavaScript (ES6)**: Conversion logic and DOM manipulation.
- **Font Awesome**: Icons, loaded through a CDN.

## Advanced Web Concepts

1. **Form controls and conditional logic**
   The script checks which radio button is selected using the `checked` property and runs the matching conversion with `if / else if / else`. If no option is selected, it shows a message asking the user to choose one.

2. **Type conversion and number formatting**
   The input value is read as a string, converted with `Number()`, calculated, and formatted with `toFixed(1)` before being written to the page with `textContent`.

3. **Flexbox layout**
   The page and the form card are centered both vertically and horizontally using Flexbox.

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Edge, or Safari)
- An internet connection (needed to load the Font Awesome icons from the CDN)
- Optional: Git, to clone the repository

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/yourusername/temperature-converter.git
   ```

2. Navigate to the project folder:

   ```bash
   cd temperature-converter
   ```

3. Open `index.html` in your browser (double-click it, or use an extension like VS Code Live Server).

## Project Structure

```
temperature-converter/
├── index.html
├── style.css
└── script.js
```

## Contributors

- [Wasan Bin Owayed](https://github.com/wasanalowayed)
