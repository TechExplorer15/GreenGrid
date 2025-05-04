const fs = require('fs');
const path = require('path');
const https = require('https');

console.log('Creating futuristic station images...');

// Define image URLs and file paths
const imageUrls = [
  {
    url: 'https://images.unsplash.com/photo-1662982696492-957427214236?q=80&w=1074&auto=format&fit=crop',
    path: 'client/public/images/hero-station.jpg'
  },
  {
    url: 'https://images.unsplash.com/photo-1594818379496-da1e345d70eb?q=80&w=1000&auto=format&fit=crop',
    path: 'client/public/images/ev-station-future.jpg'
  },
  {
    url: 'https://images.unsplash.com/photo-1615539962010-0a688783cc89?q=80&w=1000&auto=format&fit=crop',
    path: 'client/public/images/cng-station-future.jpg'
  }
];

// Create directory if it doesn't exist
const dir = 'client/public/images';
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true });
  console.log(`Created directory: ${dir}`);
}

// Function to download an image
const downloadImage = (url, filepath) => {
  return new Promise((resolve, reject) => {
    https.get(url, (response) => {
      if (response.statusCode === 200) {
        const file = fs.createWriteStream(filepath);
        response.pipe(file);
        
        file.on('finish', () => {
          file.close();
          console.log(`Downloaded: ${filepath}`);
          resolve();
        });
        
        file.on('error', (err) => {
          fs.unlink(filepath, () => {}); // Delete the file on error
          console.error(`Error saving ${filepath}:`, err.message);
          reject(err);
        });
      } else {
        console.error(`Failed to download ${url}, status code: ${response.statusCode}`);
        reject(new Error(`HTTP status code ${response.statusCode}`));
      }
    }).on('error', (err) => {
      console.error(`Error downloading ${url}:`, err.message);
      reject(err);
    });
  });
};

// Download all images
const downloadAllImages = async () => {
  try {
    // Create a placeholder if download fails
    const createPlaceholder = (filepath, color) => {
      // Simple SVG placeholder with the filename as text
      const filename = path.basename(filepath);
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="400" viewBox="0 0 800 400">
        <rect width="800" height="400" fill="${color}"/>
        <text x="400" y="200" font-family="Arial" font-size="32" fill="white" text-anchor="middle">${filename}</text>
      </svg>`;
      
      fs.writeFileSync(filepath, svg);
      console.log(`Created placeholder: ${filepath}`);
    };
    
    // Process each image
    for (const img of imageUrls) {
      try {
        await downloadImage(img.url, img.path);
      } catch (err) {
        console.log(`Using placeholder instead for ${img.path}`);
        
        // Choose color based on image type
        let color = '#2c5364';
        if (img.path.includes('ev')) color = '#00b4d8';
        if (img.path.includes('cng')) color = '#10b981';
        if (img.path.includes('hero')) color = '#4f46e5';
        
        createPlaceholder(img.path, color);
      }
    }
    
    console.log('All futuristic station images created successfully');
  } catch (err) {
    console.error('Error processing images:', err);
  }
};

downloadAllImages(); 