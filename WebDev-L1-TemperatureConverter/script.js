// Temperature Converter JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const temperatureInput = document.getElementById('temperature');
    const fromUnit = document.getElementById('fromUnit');
    const toUnit = document.getElementById('toUnit');
    const convertBtn = document.getElementById('convertBtn');
    const swapBtn = document.getElementById('swapBtn');
    const resultValue = document.getElementById('resultValue');
    const resultContainer = document.getElementById('resultContainer');
    const tempError = document.getElementById('tempError');

    // Temperature conversion functions
    const conversions = {
        celsius: {
            fahrenheit: (c) => (c * 9/5) + 32,
            kelvin: (c) => c + 273.15,
            celsius: (c) => c
        },
        fahrenheit: {
            celsius: (f) => (f - 32) * 5/9,
            kelvin: (f) => (f - 32) * 5/9 + 273.15,
            fahrenheit: (f) => f
        },
        kelvin: {
            celsius: (k) => k - 273.15,
            fahrenheit: (k) => (k - 273.15) * 9/5 + 32,
            kelvin: (k) => k
        }
    };

    // Get unit symbol
    function getUnitSymbol(unit) {
        const symbols = {
            celsius: '°C',
            fahrenheit: '°F',
            kelvin: 'K'
        };
        return symbols[unit] || '';
    }

    // Validate input
    function validateInput(value) {
        if (value === '' || value === null || value === undefined) {
            return false;
        }
        
        const num = parseFloat(value);
        if (isNaN(num)) {
            return false;
        }
        
        return true;
    }

    // Format result
    function formatResult(value, unit) {
        if (value === null || isNaN(value)) {
            return 'Error';
        }
        
        // Round to 2 decimal places if needed
        const rounded = Math.round(value * 100) / 100;
        
        // Handle very small numbers
        if (Math.abs(rounded) < 0.01 && rounded !== 0) {
            return rounded.toExponential(2) + ' ' + getUnitSymbol(unit);
        }
        
        return `${rounded} ${getUnitSymbol(unit)}`;
    }

    // Show error
    function showError(show) {
        if (show) {
            temperatureInput.classList.add('error');
            tempError.classList.add('show');
        } else {
            temperatureInput.classList.remove('error');
            tempError.classList.remove('show');
        }
    }

    // Convert temperature
    function convertTemperature() {
        const temp = temperatureInput.value;
        
        // Validate input
        if (!validateInput(temp)) {
            showError(true);
            resultContainer.classList.remove('show');
            resultValue.textContent = '--';
            return;
        }
        
        showError(false);
        
        const temperature = parseFloat(temp);
        const from = fromUnit.value;
        const to = toUnit.value;

        let converted;
        if (from === to) {
            converted = temperature;
        } else if (!conversions[from] || typeof conversions[from][to] !== 'function') {
            resultValue.textContent = 'Conversion error';
            resultValue.style.color = 'var(--error-color)';
            resultContainer.classList.add('show');
            return;
        } else {
            converted = conversions[from][to](temperature);
        }

        // Check for invalid inputs (below absolute zero)
        const absoluteZero = {
            celsius: -273.15,
            fahrenheit: -459.67,
            kelvin: 0
        };
        
        if (temperature < absoluteZero[from]) {
            resultValue.textContent = 'Below absolute zero!';
            resultValue.style.color = 'var(--error-color)';
            resultContainer.classList.add('show');
            return;
        }

        resultValue.style.color = 'var(--success-color)';
        resultValue.textContent = formatResult(converted, to);
        resultContainer.classList.add('show');
    }

    // Swap units
    function swapUnits() {
        const tempFrom = fromUnit.value;
        const tempTo = toUnit.value;
        
        fromUnit.value = tempTo;
        toUnit.value = tempFrom;
        
        // Add rotation animation
        swapBtn.style.transform = 'rotate(180deg)';
        setTimeout(() => {
            swapBtn.style.transform = 'rotate(0deg)';
        }, 300);
        
        // Re-convert if there's a value
        if (temperatureInput.value && validateInput(temperatureInput.value)) {
            convertTemperature();
        }
    }

    // Clear result when input is cleared
    function clearResult() {
        if (!temperatureInput.value) {
            showError(false);
            resultContainer.classList.remove('show');
            resultValue.textContent = '--';
        }
    }

    // Event listeners
    convertBtn.addEventListener('click', convertTemperature);
    swapBtn.addEventListener('click', swapUnits);

    // Allow Enter key to convert
    temperatureInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            convertTemperature();
        }
    });

    // Auto-convert when units change
    fromUnit.addEventListener('change', function() {
        if (temperatureInput.value && validateInput(temperatureInput.value)) {
            convertTemperature();
        }
    });

    toUnit.addEventListener('change', function() {
        if (temperatureInput.value && validateInput(temperatureInput.value)) {
            convertTemperature();
        }
    });

    // Clear error on input
    temperatureInput.addEventListener('input', function() {
        if (validateInput(this.value)) {
            showError(false);
        }
        clearResult();
    });

    // Clear error on focus
    temperatureInput.addEventListener('focus', function() {
        showError(false);
    });
});
