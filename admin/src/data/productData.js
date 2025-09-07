// src/data/productData.js

// Helper function to import all images from a folder
function importAll(r) {
  return r.keys().map(r);
}

// Import all images
const clothingImages = importAll(require.context("../assets/Images/Clothes", false, /\.(jpg|jpeg|png)$/));
const watcheImages = importAll(require.context("../assets/Images/Watches", false, /\.(jpg|jpeg|png)$/));
const footwearImages = importAll(require.context("../assets/Images/Footwear", false, /\.(jpg|jpeg|png)$/));

// Create products array
export const products = [];

// Add Clothing products
for (let i = 0; i < clothingImages.length; i++) {
  products.push({
    id: i + 1,
    name: "Clothing Item " + (i + 1),
    price: "$" + (29 + i) + ".99",
    image: clothingImages[i],
    category: "Clothing"
  });
}

// Add Watches
for (let i = 0; i < watcheImages.length; i++) {
  products.push({
    id: i + 1 + clothingImages.length,
    name: "Watch Item " + (i + 1),
    price: "$" + (19 + i) + ".99",
    image: watcheImages[i],
    category: "Watches"
  });
}

// Add Footwear
for (let i = 0; i < footwearImages.length; i++) {
  products.push({
    id: i + 1 + clothingImages.length + watcheImages.length,
    name: "Footwear Item " + (i + 1),
    price: "$" + (39 + i) + ".99",
    image: footwearImages[i],
    category: "Footwear"
  });
}
