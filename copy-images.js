const fs = require('fs');
const path = require('path');

console.log('Copying eco-friendly images to public directory...');

// Define the source and destination paths
const imageMappings = [
  { src: 'img1.jpg', dest: 'client/public/images/eco-station1.jpg' },
  { src: 'img2.jpg', dest: 'client/public/images/eco-station2.jpg' },
  { src: 'img3.jpg', dest: 'client/public/images/eco-station3.jpg' },
  
  // Also copy to replace the existing ones
  { src: 'img1.jpg', dest: 'client/public/images/hero-station.jpg' },
  { src: 'img2.jpg', dest: 'client/public/images/ev-station-future.jpg' },
  { src: 'img3.jpg', dest: 'client/public/images/cng-station-future.jpg' }
];

// Ensure the destination directory exists
const dir = 'client/public/images';
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true });
  console.log(`Created directory: ${dir}`);
}

// Copy each image
imageMappings.forEach(({ src, dest }) => {
  try {
    const sourceData = fs.readFileSync(src);
    fs.writeFileSync(dest, sourceData);
    console.log(`Copied ${src} to ${dest}`);
  } catch (err) {
    console.error(`Error copying ${src} to ${dest}:`, err.message);
  }
});

console.log('All images copied successfully'); 