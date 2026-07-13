# Temperature Converter

A simple, intuitive temperature converter that supports Celsius, Fahrenheit, and Kelvin conversions with input validation and error handling.

## 🌟 Features

- **Multiple Unit Conversions** - Convert between Celsius, Fahrenheit, and Kelvin
- **Input Validation** - Validates user input before conversion
- **Error Handling** - Handles invalid inputs and edge cases (e.g., absolute zero)
- **Attractive UI** - Modern, clean interface with gradient backgrounds
- **Responsive Design** - Works seamlessly on desktop and mobile devices
- **Swap Units** - Easy swap between source and target units
- **Real-time Conversion** - Auto-converts when units change
- **Formula Reference** - Displays all conversion formulas for reference

## 📁 Project Structure

```
WebDev-L1-TemperatureConverter/
├── index.html          # Main HTML structure
├── style.css           # All styling and responsive design
├── script.js           # Conversion logic and validation
└── README.md           # Project documentation
```

## 🚀 Getting Started

### Prerequisites
- A web browser (Chrome, Firefox, Safari, Edge)
- A code editor (VS Code, Sublime Text, etc.)

### Installation
1. Clone or download this project
2. Navigate to the project directory
3. Open `index.html` in your web browser

### Local Development
1. Open the project folder in your code editor
2. Make changes to HTML, CSS, or JavaScript files
3. Refresh your browser to see changes

## 📸 Screenshots Guidance

### Required Screenshots

For project documentation or portfolio submission, include the following screenshots:

1. **Converter Interface** - Capture the main converter card with input fields
2. **Conversion Result** - Screenshot showing a successful conversion with result
3. **Error Handling** - Demonstrate error message for invalid input
4. **Swap Units** - Show the swap button and unit selection
5. **Formula Section** - Capture the conversion formulas reference
6. **Mobile View** - Demonstrate the responsive design on mobile devices
7. **Different Conversions** - Show examples of different unit conversions (C→F, F→K, etc.)

### How to Take Screenshots

#### Using Browser Dev Tools (Desktop)
1. Open the converter in your browser
2. Press `F12` or `Ctrl+Shift+I` (Windows) / `Cmd+Option+I` (Mac) to open DevTools
3. Click the device toolbar icon (or press `Ctrl+Shift+M` / `Cmd+Shift+M`)
4. Select different device sizes (iPhone, iPad, Android, etc.)
5. Take screenshots using screenshot tools or `Ctrl+Shift+S` (Chrome)

#### Using Screenshot Tools
- **Windows**: Use Snipping Tool, Win+Shift+S, or third-party tools like Lightshot
- **Mac**: Use Cmd+Shift+4 for partial screenshots or Cmd+Shift+3 for full screen
- **Chrome Extensions**: Use "GoFullPage" or "Awesome Screenshot" for full-page captures

#### Recommended Dimensions
- Desktop screenshots: 1920x1080 or 1366x768
- Mobile screenshots: 375x812 (iPhone X) or 360x640 (Android)

### Screenshot Naming Convention
```
screenshots/
├── converter-interface.png
├── conversion-result.png
├── error-handling.png
├── swap-units.png
├── formula-section.png
├── mobile-view.png
├── celsius-to-fahrenheit.png
├── fahrenheit-to-kelvin.png
└── kelvin-to-celsius.png
```

## 🎨 Customization

### Changing Colors
Edit the CSS variables in `style.css`:
```css
:root {
    --primary-color: #6366f1;      /* Main brand color */
    --secondary-color: #8b5cf6;    /* Secondary accent color */
    --dark-color: #1f2937;         /* Dark text color */
    --text-color: #374151;         /* Body text color */
    --error-color: #ef4444;        /* Error message color */
    --success-color: #10b981;      /* Success result color */
}
```

### Modifying Conversion Logic
Edit the conversion functions in `script.js`:
```javascript
const conversions = {
    celsius: {
        fahrenheit: (c) => (c * 9/5) + 32,
        kelvin: (c) => c + 273.15,
        celsius: (c) => c
    },
    // ... add more conversions
};
```

### Adding More Units
To add more temperature units (e.g., Rankine, Newton):
1. Add options to the select elements in `index.html`
2. Add conversion functions in `script.js`
3. Add unit symbols in the `getUnitSymbol` function
4. Add formulas to the formula section in `index.html`

## 📱 Responsive Breakpoints

The design includes responsive breakpoints at:
- **Desktop**: 600px and above
- **Mobile**: Below 600px
- **Small Mobile**: Below 480px

## 🔧 Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS variables and Flexbox
- **JavaScript (ES6+)** - Conversion logic and validation

## ✨ Key Features Explained

### Input Validation
- Checks for empty inputs
- Validates numeric values
- Shows error messages for invalid inputs
- Clears errors on input change

### Error Handling
- Handles invalid numeric inputs
- Detects absolute zero violations
- Displays appropriate error messages
- Prevents invalid conversions

### Unit Swapping
- One-click swap between source and target units
- Smooth rotation animation
- Auto-converts after swap if value exists

### Real-time Conversion
- Converts automatically when units change
- Supports Enter key for quick conversion
- Clears result when input is cleared

### Formula Reference
- Displays all 6 conversion formulas
- Easy reference for users
- Styled for readability

### Responsive Design
- Adapts to different screen sizes
- Mobile-friendly layout
- Touch-friendly buttons
- Readable text on all devices

## 🌐 Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📐 Conversion Formulas

### Celsius Conversions
- **Celsius to Fahrenheit**: (°C × 9/5) + 32 = °F
- **Celsius to Kelvin**: °C + 273.15 = K

### Fahrenheit Conversions
- **Fahrenheit to Celsius**: (°F − 32) × 5/9 = °C
- **Fahrenheit to Kelvin**: (°F − 32) × 5/9 + 273.15 = K

### Kelvin Conversions
- **Kelvin to Celsius**: K − 273.15 = °C
- **Kelvin to Fahrenheit**: (K − 273.15) × 9/5 + 32 = °F

## 📝 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Feel free to fork this project and customize it for your needs. Suggestions and improvements are welcome!

## 📞 Support

If you encounter any issues or have questions, please refer to the code comments or reach out for assistance.

---

**Built with ❤️ using HTML, CSS, and JavaScript**
