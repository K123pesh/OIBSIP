const fs = require('fs');
const path = require('path');

// Image source (artifact) and destination (workspace) configurations
const imageMappings = {
    "C:\\Users\\kalpe\\.gemini\\antigravity-ide\\brain\\5069f816-cdf1-4ac6-ab15-14fb98750393\\profile_headshot_1783839260427.png": "WebDev-L1-PersonalPortfolio/images/profile.jpg",
    "C:\\Users\\kalpe\\.gemini\\antigravity-ide\\brain\\5069f816-cdf1-4ac6-ab15-14fb98750393\\project1_ecommerce_1783839311491.png": "WebDev-L1-PersonalPortfolio/images/project1.jpg",
    "C:\\Users\\kalpe\\.gemini\\antigravity-ide\\brain\\5069f816-cdf1-4ac6-ab15-14fb98750393\\project2_task_manager_1783839324931.png": "WebDev-L1-PersonalPortfolio/images/project2.jpg",
    "C:\\Users\\kalpe\\.gemini\\antigravity-ide\\brain\\5069f816-cdf1-4ac6-ab15-14fb98750393\\project3_weather_1783839338452.png": "WebDev-L1-PersonalPortfolio/images/project3.jpg",
    "C:\\Users\\kalpe\\.gemini\\antigravity-ide\\brain\\5069f816-cdf1-4ac6-ab15-14fb98750393\\project4_portfolio_1783839351807.png": "WebDev-L1-PersonalPortfolio/images/project4.jpg",
    "C:\\Users\\kalpe\\.gemini\\antigravity-ide\\brain\\5069f816-cdf1-4ac6-ab15-14fb98750393\\technova_labs_1783840340521.png": "WebDev-L1-LandingPage/images/technova_labs.jpg"
};

console.log("========================================");
console.log("   Setting Up WebDev Portfolio Images   ");
console.log("========================================\n");

for (const [src, dest] of Object.entries(imageMappings)) {
    if (!fs.existsSync(src)) {
        console.error(`[ERROR] Source image not found: ${src}`);
        continue;
    }
    
    // Dynamically create parent directory
    const destDir = path.dirname(dest);
    if (!fs.existsSync(destDir)) {
        fs.mkdirSync(destDir, { recursive: true });
        console.log(`[INFO] Created directory: ${destDir}`);
    }
    
    try {
        fs.copyFileSync(src, dest);
        console.log(`[SUCCESS] Copied to: ${dest}`);
    } catch (err) {
        console.error(`[ERROR] Failed to copy to ${dest}:`, err.message);
    }
}

console.log("\nImage setup complete!");
