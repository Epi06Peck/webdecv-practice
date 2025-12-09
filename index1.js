const products = [
  { id: 1, name: 'T-shirt', category: 'Apparel', price: 25.00, inStock: true },
  { id: 2, name: 'Coffee Mug', category: 'Home', price: 12.50, inStock: true },
  { id: 3, name: 'Web Dev Book', category: 'Education', price: 55.00, inStock: false },
  { id: 4, name: 'Hoodie', category: 'Apparel', price: 45.00, inStock: true },
  { id: 5, name: 'Premium Backpack', category: 'Apparel', price: 80.00, inStock: true }
];

const productList = document.getElementById('product-list');
const searchTermInput = document.getElementById('search-term');
const inStockCheckbox = document.getElementById('in-stock-only');

function renderProductList() {
    // 1. Get the current filter values (search term and checkbox state).
    const searchTerm = searchTermInput.value.toLowerCase().trim();
    const inStockOnly = inStockCheckbox.checked;

    // 2. Filter the 'products' array based on the current filters.
    //    Your filtering logic goes here!
      const filteredProducts = products.filter(product => {
        
        // CONDITION 1: Search Term Match (Name)
        // Check if the product's name (converted to lowercase) includes the search term.
        const nameMatch = product.name.toLowerCase().includes(searchTerm);

        // CONDITION 2: In-Stock Status Match
        // This must be true if EITHER:
        // a) The checkbox is NOT checked (inStockOnly is false), OR
        // b) The checkbox IS checked AND the product is in stock (product.inStock is true).
        const stockMatch = inStockOnly ? product.inStock : true;

        // FINAL CHECK: Only return the product if BOTH conditions are met.
        return nameMatch && stockMatch;
    });


    // 3. Clear the current list (productList.innerHTML = '').
        productList.innerHTML = '';
    // 4. Loop through the filtered products and dynamically create/add 
    //    the HTML elements (<div> or <li>) to the productList container.
    //    * Remember to apply the 'high-price' class if price >= 50.00!
      filteredProducts.forEach(product => {
        const productItem = document.createElement('div');

        if(product.price >= 50) {
          productItem.classList.add('high-price');
        }
        productItem.innerHTML = `
        <h3> ${product.name}</h3>
        <p><strong>Category:</strong> ${product.category}<p>
        <p><strong>Price: </strong> $${product.price.toFixed(2)}<p>
        <p><strong>Status: </strong> ${product.inStock ? 'inStock' : 'Out of Stock'}<p>
        `
        productList.appendChild(productItem);
      });
}
    // Run on initial load to display all products
document.addEventListener('DOMContentLoaded', renderProductList); 

// Listen for changes on the search input (key up)
searchTermInput.addEventListener('keyup', renderProductList);
// Listen for changes on the checkbox (change)
inStockCheckbox.addEventListener('change', renderProductList);
// -----------------------