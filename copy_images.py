import os
import shutil

# Source and destination configurations
image_mappings = {
    r"C:\Users\kalpe\.gemini\antigravity-ide\brain\5069f816-cdf1-4ac6-ab15-14fb98750393\profile_headshot_1783839260427.png": "WebDev-L1-PersonalPortfolio/images/profile.jpg",
    r"C:\Users\kalpe\.gemini\antigravity-ide\brain\5069f816-cdf1-4ac6-ab15-14fb98750393\project1_ecommerce_1783839311491.png": "WebDev-L1-PersonalPortfolio/images/project1.jpg",
    r"C:\Users\kalpe\.gemini\antigravity-ide\brain\5069f816-cdf1-4ac6-ab15-14fb98750393\project2_task_manager_1783839324931.png": "WebDev-L1-PersonalPortfolio/images/project2.jpg",
    r"C:\Users\kalpe\.gemini\antigravity-ide\brain\5069f816-cdf1-4ac6-ab15-14fb98750393\project3_weather_1783839338452.png": "WebDev-L1-PersonalPortfolio/images/project3.jpg",
    r"C:\Users\kalpe\.gemini\antigravity-ide\brain\5069f816-cdf1-4ac6-ab15-14fb98750393\project4_portfolio_1783839351807.png": "WebDev-L1-PersonalPortfolio/images/project4.jpg",
    r"C:\Users\kalpe\.gemini\antigravity-ide\brain\5069f816-cdf1-4ac6-ab15-14fb98750393\technova_labs_1783840340521.png": "WebDev-L1-LandingPage/images/technova_labs.jpg"
}

# Try importing PIL to convert PNG to JPEG correctly
try:
    from PIL import Image
    use_pil = True
    print("[INFO] Pillow library detected. Images will be converted to JPEG format.")
except ImportError:
    use_pil = False
    print("[WARNING] Pillow library not found. Images will be copied directly.")

# Copy/Convert files
for src, dest in image_mappings.items():
    if not os.path.exists(src):
        print(f"[ERROR] Source image not found: {src}")
        continue
    
    # Create target directory dynamically
    dest_dir = os.path.dirname(dest)
    if dest_dir and not os.path.exists(dest_dir):
        os.makedirs(dest_dir)
        print(f"Created directory: {dest_dir}")
        
    try:
        if use_pil:
            # Convert PNG to JPEG
            with Image.open(src) as img:
                rgb_img = img.convert('RGB')
                rgb_img.save(dest, 'JPEG', quality=90)
            print(f"[SUCCESS] Converted & saved to {dest}")
        else:
            # Direct copy
            shutil.copy(src, dest)
            print(f"[SUCCESS] Copied to {dest}")
    except Exception as e:
        print(f"[ERROR] Failed to process {dest}: {e}")

print("\nDone! All images setup successfully.")

