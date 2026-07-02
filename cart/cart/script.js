const flag = false

// localStorage.setItem('cart', JSON.stringify([])); // Clears and initializes the cart to an empty array
const productsData = [
    {
        "id": "product1",
        "image": "img/products/f1.jpg",
        "brand": "adidas",
        "name": "Cartoon Astronaut Shirts",
        "price": 99.99,
        "url": "sproduct1.html",
        "description": "A stylish and fun Cartoon Astronaut T-shirt by Adidas, perfect for casual wear.",
        "sizes": ["S", "M", "L", "XL"],
        "additionalImages": [
            "img/products/f1.jpg",
            "img/products/f2.jpg",
            "img/products/f3.jpg"
        ]
    },
    {
        "id": "product2",
        "image": "img/products/f2.jpg",
        "brand": "Allen Solly",
        "name": "Cartoon Astronaut Shirts",
        "price": 110.99,
        "url": "sproduct2.html",
        "description": "A high-quality T-shirt from Allen Solly featuring a fun astronaut design.",
        "sizes": ["M", "L", "XL"],
        "additionalImages": [
            "img/products/f2.jpg",
            "img/products/f3.jpg",
            "img/products/f4.jpg"
        ]
    },
    {
        "id": "product3",
        "image": "img/products/f3.jpg",
        "brand": "Levis",
        "name": "Cartoon Astronaut Shirts",
        "price": 90.99,
        "url": "sproduct3.html",
        "description": "Levis brings you this playful astronaut T-shirt for a trendy look.",
        "sizes": ["S", "M", "L"],
        "additionalImages": [
            "img/products/f3.jpg",
            "img/products/f4.jpg",
            "img/products/f1.jpg"
        ]
    },
    {
        "id": "product4",
        "image": "img/products/f4.jpg",
        "brand": "Arrow",
        "name": "Cartoon Astronaut Shirts",
        "price": 79,
        "url": "sproduct4.html",
        "description": "Arrow's Cartoon Astronaut T-shirt is a unique, fun design for casual wear.",
        "sizes": ["S", "M", "L", "XL"],
        "additionalImages": [
            "img/products/f4.jpg",
            "img/products/f1.jpg",
            "img/products/f2.jpg"
        ]
    },
    {
        "id": "product5",
        "image": "img/products/f5.jpg",
        "brand": "Peter Englend",
        "name": "Cartoon Astronaut Shirts",
        "price": 89.89,
        "url": "sproduct5.html",
        "description": "Arrow's Cartoon Astronaut T-shirt is a unique, fun design for casual wear.",
        "sizes": ["S", "M", "L", "XL"],
        "additionalImages": [
            "img/products/f4.jpg",
            "img/products/f1.jpg",
            "img/products/f2.jpg"
        ]
    },
    {
        "id": "product6",
        "image": "img/products/f6.jpg",
        "brand": "Allen Solly",
        "name": "Cartoon Astronaut Shirts",
        "price": 150.99,
        "url": "sproduct6.html",
        "description": "Arrow's Cartoon Astronaut T-shirt is a unique, fun design for casual wear.",
        "sizes": ["S", "M", "L", "XL"],
        "additionalImages": [
            "img/products/f4.jpg",
            "img/products/f1.jpg",
            "img/products/f2.jpg"
        ]
    },
    {
        "id": "product7",
        "image": "img/products/f7.jpg",
        "brand": "Allen Solly",
        "name": "Women's Floral Straight Leg Lounge Pants",
        "price": 128.99,
        "url": "sproduct7.html",
        "description": "Arrow's Cartoon Astronaut T-shirt is a unique, fun design for casual wear.",
        "sizes": ["S", "M", "L", "XL"],
        "additionalImages": [
            "img/products/f4.jpg",
            "img/products/f1.jpg",
            "img/products/f2.jpg"
        ]
    },
    {
        "id": "product8",
        "image": "img/products/f8.jpg",
        "brand": "Allen Solly",
        "name": "Women Kaftan Multicolor Dress",
        "price": 125.99,
        "url": "sproduct8.html",
        "description": "Arrow's Cartoon Astronaut T-shirt is a unique, fun design for casual wear.",
        "sizes": ["S", "M", "L", "XL"],
        "additionalImages": [
            "img/products/f4.jpg",
            "img/products/f1.jpg",
            "img/products/f2.jpg"
        ]
    },
    {
        "id": "product9",
        "image": "img/products/n1.jpg",
        "brand": "Van Heusen",
        "name": "Plain Light-Blue Shirts",
        "price": 125.99,
        "url": "sproduct9.html",
        "description": "A sophisticated plain light-blue shirt by Van Heusen, ideal for formal settings.",
        "sizes": ["M", "L", "XL"],
        "additionalImages": [
            "img/products/n1.jpg",
            "img/products/n2.jpg",
            "img/products/n3.jpg"
        ]
    },
    {
        "id": "product10",
        "image": "img/products/n2.jpg",
        "brand": "Pepe Jeans",
        "name": "Men Checks Shirts",
        "price": 110.99,
        "url": "sproduct10.html",
        "description": "Pepe Jeans offers this stylish checked shirt for men, perfect for casual and semi-formal occasions.",
        "sizes": ["S", "M", "L", "XL"],
        "additionalImages": [
            "img/products/n2.jpg",
            "img/products/n3.jpg",
            "img/products/n4.jpg"
        ]
    },
    {
        "id": "product11",
        "image": "img/products/n3.jpg",
        "brand": "H&M",
        "name": "White Shirts for Men",
        "price": 190.99,
        "url": "sproduct11.html",
        "description": "A classic white shirt from H&M, a must-have staple for any wardrobe.",
        "sizes": ["M", "L", "XL"],
        "additionalImages": [
            "img/products/n3.jpg",
            "img/products/n4.jpg",
            "img/products/n1.jpg"
        ]
    },
    {
        "id": "product12",
        "image": "img/products/n4.jpg",
        "brand": "John Players",
        "name": "Cartoon Astronaut Shirts",
        "price": 179,
        "url": "sproduct12.html",
        "description": "John Players presents this fun and creative Cartoon Astronaut T-shirt for a playful style.",
        "sizes": ["S", "M", "L", "XL"],
        "additionalImages": [
            "img/products/n4.jpg",
            "img/products/n1.jpg",
            "img/products/n2.jpg"
        ]
    },
    {
        "id": "product13",
        "image": "img/products/n5.jpg",
        "brand": "Nike",
        "name": "Jeans Shirts",
        "price": 189.89,
        "url": "sproduct13.html",
        "description": "John Players presents this fun and creative Cartoon Astronaut T-shirt for a playful style.",
        "sizes": ["S", "M", "L", "XL"],
        "additionalImages": [
            "img/products/n4.jpg",
            "img/products/n1.jpg",
            "img/products/n2.jpg"
        ]
    },
    {
        "id": "product14",
        "image": "img/products/n6.jpg",
        "brand": "US Polo",
        "name": "U.S. Polo Assn. Men's Stretch Lounge Shorts",
        "price": 190.99,
        "url": "sproduct14.html",
        "description": "John Players presents this fun and creative Cartoon Astronaut T-shirt for a playful style.",
        "sizes": ["S", "M", "L", "XL"],
        "additionalImages": [
            "img/products/n4.jpg",
            "img/products/n1.jpg",
            "img/products/n2.jpg"
        ]
    },
    {
        "id": "product15",
        "image": "img/products/n7.jpg",
        "brand": "Zara",
        "name": "Women's Floral Straight Leg Lounge Pants",
        "price": 188.99,
        "url": "sproduct15.html",
        "description": "John Players presents this fun and creative Cartoon Astronaut T-shirt for a playful style.",
        "sizes": ["S", "M", "L", "XL"],
        "additionalImages": [
            "img/products/n4.jpg",
            "img/products/n1.jpg",
            "img/products/n2.jpg"
        ]
    },
    {
        "id": "product16",
        "image": "img/products/n8.jpg",
        "brand": "Jack and Jones",
        "name": "Plain Black Shirts",
        "price": 175.99,
        "url": "sproduct16.html",
        "description": "John Players presents this fun and creative Cartoon Astronaut T-shirt for a playful style.",
        "sizes": ["S", "M", "L", "XL"],
        "additionalImages": [
            "img/products/n4.jpg",
            "img/products/n1.jpg",
            "img/products/n2.jpg"
        ]
    },
    {
        "id": "product17",
        "image": "img/products/s1.jpg",
        "brand": "Nike",
        "name": "Air Jordan 1 Mid",
        "price": 1199.99,
        "url": "sproduct17.html",
        "description": "Nike's iconic Air Jordan 1 Mid, a classic sneaker that combines style and performance.",
        "sizes": ["8", "9", "10", "11", "12"],
        "additionalImages": [
            "img/products/s1.jpg",
            "img/products/s2.jpg",
            "img/products/s3.jpg"
        ]
    },
    {
        "id": "product18",
        "image": "img/products/s2.jpg",
        "brand": "Nike",
        "name": "Air Jordan 1 Mid",
        "price": 1100.99,
        "url": "sproduct18.html",
        "description": "Another version of the Air Jordan 1 Mid by Nike, offering a sleek design and top-tier comfort.",
        "sizes": ["8", "9", "10", "11"],
        "additionalImages": [
            "img/products/s2.jpg",
            "img/products/s3.jpg",
            "img/products/s1.jpg"
        ]
    },
    {
        "id": "product19",
        "image": "img/products/s3.jpg",
        "brand": "Nike",
        "name": "Air Jordan 1 Low SE",
        "price": 800.99,
        "url": "sproduct19.html",
        "description": "The Air Jordan 1 Low SE from Nike is the perfect balance between style and comfort.",
        "sizes": ["8", "9", "10", "11"],
        "additionalImages": [
            "img/products/s3.jpg",
            "img/products/s1.jpg",
            "img/products/s2.jpg"
        ]
    }
    ,
    {
        "id": "product20",
        "image": "img/products/s4.jpg",
        "brand": "Nike",
        "name": "Air Jordan 1 Mid",
        "price": 600,
        "url": "sproduct20.html",
        "description": "The Air Jordan 1 Low SE from Nike is the perfect balance between style and comfort.",
        "sizes": ["8", "9", "10", "11"],
        "additionalImages": [
            "img/products/s3.jpg",
            "img/products/s1.jpg",
            "img/products/s2.jpg"
        ]
    },
    {
        "id": "product21",
        "image": "img/products/s5.jpg",
        "brand": "Nike",
        "name": "Air Jordan 1 Mid",
        "price": 500.89,
        "url": "sproduct21.html",
        "description": "The Air Jordan 1 Low SE from Nike is the perfect balance between style and comfort.",
        "sizes": ["8", "9", "10", "11"],
        "additionalImages": [
            "img/products/s3.jpg",
            "img/products/s1.jpg",
            "img/products/s2.jpg"
        ]
    },
    {
        "id": "product22",
        "image": "img/products/s6.jpg",
        "brand": "Nike",
        "name": "Air Jordan 1 Low",
        "price": 600.99,
        "url": "sproduct22.html",
        "description": "The Air Jordan 1 Low SE from Nike is the perfect balance between style and comfort.",
        "sizes": ["8", "9", "10", "11"],
        "additionalImages": [
            "img/products/s3.jpg",
            "img/products/s1.jpg",
            "img/products/s2.jpg"
        ]
    },
    {
        "id": "product23",
        "image": "img/products/s7.jpg",
        "brand": "Nike",
        "name": "Ambush X Nike Air Force 1 Low",
        "price": 585.99,
        "url": "sproduct23.html",
        "description": "The Air Jordan 1 Low SE from Nike is the perfect balance between style and comfort.",
        "sizes": ["8", "9", "10", "11"],
        "additionalImages": [
            "img/products/s3.jpg",
            "img/products/s1.jpg",
            "img/products/s2.jpg"
        ]
    },
    {
        "id": "product24",
        "image": "img/products/s8.jpg",
        "brand": "Nike",
        "name": "Ambush X Nike Air Force 1 Low",
        "price": 590.99,
        "url": "sproduct24.html",
        "description": "The Air Jordan 1 Low SE from Nike is the perfect balance between style and comfort.",
        "sizes": ["8", "9", "10", "11"],
        "additionalImages": [
            "img/products/s3.jpg",
            "img/products/s1.jpg",
            "img/products/s2.jpg"
        ]
    },
    {
        "id": "product25",
        "image": "img/products/s9.jpg",
        "brand": "Nike",
        "name": "Ambush X Nike Air Force 1 Low",
        "price": 588.99,
        "url": "sproduct25.html",
        "description": "The Air Jordan 1 Low SE from Nike is the perfect balance between style and comfort.",
        "sizes": ["8", "9", "10", "11"],
        "additionalImages": [
            "img/products/s3.jpg",
            "img/products/s1.jpg",
            "img/products/s2.jpg"
        ]
    },
    {
        "id": "product26",
        "image": "img/products/s10.jpg",
        "brand": "Nike",
        "name": "Air Jordan 1 Low",
        "price": 499.99,
        "url": "sproduct26.html",
        "description": "The Air Jordan 1 Low SE from Nike is the perfect balance between style and comfort.",
        "sizes": ["8", "9", "10", "11"],
        "additionalImages": [
            "img/products/s3.jpg",
            "img/products/s1.jpg",
            "img/products/s2.jpg"
        ]
    },
    {
        "id": "product27",
        "image": "img/products/s11.jpg",
        "brand": "Nike",
        "name": "Air Jordan 1 Low",
        "price": 679.99,
        "url": "sproduct27.html",
        "description": "The Air Jordan 1 Low SE from Nike is the perfect balance between style and comfort.",
        "sizes": ["8", "9", "10", "11"],
        "additionalImages": [
            "img/products/s3.jpg",
            "img/products/s1.jpg",
            "img/products/s2.jpg"
        ]
    },
    {
        "id": "product28",
        "image": "img/products/s12.jpg",
        "brand": "Nike",
        "name": "Air Jordan 1 Low",
        "price": 599.99,
        "url": "sproduct28.html",
        "description": "The Air Jordan 1 Low SE from Nike is the perfect balance between style and comfort.",
        "sizes": ["8", "9", "10", "11"],
        "additionalImages": [
            "img/products/s3.jpg",
            "img/products/s1.jpg",
            "img/products/s2.jpg"
        ]
    }
]

function toggleNavbar() {
    const nav = document.getElementById('navbar');
    const close = document.getElementById('mobile');
    const bar = document.getElementById('bar'); z

    // Toggle 'active' class on navbar and the hamburger icon
    nav.classList.toggle('active');
    bar.classList.toggle('active');
    if (!flag) {
        close.classList.toggle('disapp2')
        flag = true
    } else {
        close.classList.toggle('disapp')

    }

}


document.addEventListener('DOMContentLoaded', function () {
    // Fetch the products data from the JSON file
    fetch('products.json')
        .then(response => response.json())
        .then(data => {
            productsData = data
            const productsContainer = document.getElementById('products-container');
            data.forEach(product => {
                // Create a new div for each product
                const productDiv = document.createElement('div');
                productDiv.classList.add('pro');
                productDiv.innerHTML = `
                    <img src="${product.image}" alt="${product.name}">
                    <div class="des">
                        <span>${product.brand}</span>
                        <h5>${product.name}</h5>
                        <div class="star">
                            <i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                            </i>
                        </div>
                        <h4>${product.price}</h4>
                    </div>
                    <a href="${product.url}"><i class="fal fa-shopping-cart cart"></i></a>
                `;
                // Append the product div to the container
                productsContainer.appendChild(productDiv);
            });
        })
        .catch(error => {
            console.error('Error loading products:', error);
        });
});


document.addEventListener("DOMContentLoaded", function () {
    const removeButtons = document.querySelectorAll(".remove-btn");

    removeButtons.forEach(button => {
        button.addEventListener("click", function () {
            this.closest("tr").remove(); // Remove the row when clicked
            updateTotal(); // Update the total price
        });
    });

    function updateTotal() {
        let total = 0;
        document.querySelectorAll(".subtotal").forEach(item => {
            total += parseFloat(item.textContent.replace("$", "")) || 0;
        });

        document.querySelector("#subtotal strong").textContent = `$${total.toFixed(2)}`;
    }
});



function addToCart(productId) {
    // Get the product details (in a real scenario, this would be dynamic from the page)
    const productDetails = {
        id: productId,
        name: "Men's Fashion Shirt",  // You can dynamically update this from the JSON file
        price: "$99.99",  // Similarly, get this from the JSON
        quantity: document.getElementById('product-quantity').value,
        size: document.querySelector('select').value
    };

    // Get the existing cart from localStorage (or an empty array if no cart exists)
    let cart = JSON.parse(localStorage.getItem('cart')) || []; // Retrieves the cart or initializes it to an empty array


    // Check if the product is already in the cart
    const existingProductIndex = cart.findIndex(item => item.id === productId);

    if (existingProductIndex > -1) {
        // If it exists, update the quantity
        cart[existingProductIndex].quantity = parseInt(cart[existingProductIndex].quantity) + parseInt(productDetails.quantity);
    } else {
        // If not, add the product to the cart
        cart.push(productDetails);
    }

    // Save the updated cart back to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    dammy(cart)
    alert("Product added to cart!");
}
function removeFromCart(id) {

    // Get the cart from localStorage
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    // Find the index of the product with the given id
    const productIndex = cart.findIndex(item => item.id == id);

    // Check if the product was found
    if (productIndex !== -1) {
        // Remove the product at the found index
        cart.splice(productIndex, 1);

        // Save the updated cart back to localStorage
        localStorage.setItem('cart', JSON.stringify(cart));
        cart = JSON.parse(localStorage.getItem('cart')) || [];
        alert("Product removed from cart!");
        // // Re-render the cart after removal

        dammy(cart)

        const cartItemsContainer = document.getElementById('cart-items');
        cartItemsContainer.innerHTML = ''; // Clear existing items

        let total = 0; // Initialize total for the cart

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<tr><td colspan="6">Your cart is empty.</td></tr>';
        } else {


            cart.forEach((cartItem, index) => {
                console.log("productsData", productsData)
                // var cartSubtotal = 0;
                // var shippingCost = 0; // Since shipping is free
                // var totalAmount = cartSubtotal + shippingCost; // Total is calculated
                const product = productsData.find(p => p.id == cartItem.id);
                console.log("product", product)
                // count=count+1

                // Assuming you're working with a cart that holds product objects

                if (product) {
                    const price = parseFloat(product.price);  // Price from the productsData, converted to a float
                    const quantity = parseFloat(cartItem.quantity);  // Quantity from the cart, converted to a float
                    const itemTotal = price * quantity;  // Calculate subtotal for this item

                    total += itemTotal;

                    // Create a row for the cart
                    const cartRow = document.createElement('tr');
                    cartRow.innerHTML = `
        <td>
            <div onClick="removeFromCart('${product.id}')" class="remove-item" data-id="${product.id}">
                <i class="far fa-times-circle"></i>
            </div>
        </td>
        <td><img src="${product.image}" alt="${product.name}"></td>
        <td>${product.name}</td>
        <td>$${price}</td>
        <td><input type="number" value="${quantity}" data-id="${product.id}" class="quantity-input" min="1"></td>
        <td>$${itemTotal.toFixed(2)}</td>
        `;
                    cartItemsContainer.appendChild(cartRow);
                }

            });

            // Updating the DOM elements with the values of the variables
            document.getElementById("subtotalAmount").textContent = "$" + total.toFixed(2);
            // document.getElementById("shippingAmount").textContent = shippingCost === 0 ? "Free" : "$" + shippingCost.toFixed(2);
            document.getElementById("totalAmount2").textContent = "$" + total.toFixed(2);
        }

        // Update the cart total (if needed)
        // document.getElementById('cart-total').innerText = `Total: ₹${total.toFixed(2)}`;


    } else {
        alert("Product not found in cart!");
    }

    // Optionally, you can reload the page if needed, or just update the UI
    // location.reload(); // Uncomment if you want to refresh the page
}


const dammy = (cart) => {
    const count = cart.length
    document.getElementById("cart-badge").innerText = count;

    if (count === 0) {
        document.getElementById("cart-badge").style.display = "none";
    } else {
        document.getElementById("cart-badge").style.display = "flex"; // or "block" depending on your layout
    }
}

document.addEventListener('DOMContentLoaded', function () {
    // Fetch cart data from localStorage
    const cart = JSON.parse(localStorage.getItem('cart')) || [];  // Do not reassign 'cart' later
    dammy(cart)

    console.log("cart", cart);

    // Function to update the cart table
    function updateCart() {
        const cartItemsContainer = document.getElementById("cart-items");
        cartItemsContainer.innerHTML = ""; // Clear existing items
    
        let total = 0; // Initialize total for the cart
        let cart = JSON.parse(localStorage.getItem("cart")) || []; // Fetch cart from storage
    
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<tr><td colspan="6"></td></tr>';
        } else {
            cart.forEach((cartItem) => {
                const product = productsData.find(p => p.id == cartItem.id);
                if (product) {
                    const price = parseFloat(product.price);
                    const quantity = parseFloat(cartItem.quantity);
                    const itemTotal = price * quantity;
                    total += itemTotal; // Update total
    
                    const cartRow = document.createElement("tr");
                    cartRow.innerHTML = `
                        <td>
                            <div onClick="removeFromCart('${product.id}')" class="remove-item" data-id="${product.id}">
                                <i class="far fa-times-circle"></i>
                            </div>
                        </td>
                        <td><img src="${product.image}" alt="${product.name}"></td>
                        <td>${product.name}</td>
                        <td>$${price.toFixed(2)}</td>
                        <td><input type="number" value="${quantity}" data-id="${product.id}" class="quantity-input" min="1"></td>
                        <td class="item-total">$${itemTotal.toFixed(2)}</td>
                    `;
    
                    cartItemsContainer.appendChild(cartRow);
                }
            });
    
            document.getElementById("subtotalAmount").textContent = "$" + total.toFixed(2);
            document.getElementById("totalAmount2").textContent = "$" + total.toFixed(2);
        }
    }
    
    // Event listener for quantity change
    document.addEventListener("input", function (event) {
        if (event.target.classList.contains("quantity-input")) {
            const productId = event.target.dataset.id;
            const newQuantity = parseFloat(event.target.value);
    
            if (newQuantity < 1 || isNaN(newQuantity)) {
                event.target.value = 1;
                return;
            }
    
            let cart = JSON.parse(localStorage.getItem("cart")) || [];
            const cartItem = cart.find(item => item.id === productId);
    
            if (cartItem) {
                cartItem.quantity = newQuantity;
                localStorage.setItem("cart", JSON.stringify(cart)); // Save updated cart
                updateCart(); // Refresh cart display
            }
        }
    }); 
    
    // Initialize the cart display when the page loads
    document.addEventListener("DOMContentLoaded", updateCart);
   
    // Event listener to handle quantity change
    document.getElementById('cart-items').addEventListener('input', function (e) {
        if (e.target.classList.contains('quantity-input')) {
            const index = e.target.getAttribute('data-index');
            const quantity = parseInt(e.target.value, 10);

            if (quantity > 0) {
                cart[index].quantity = quantity;  // Update quantity inside the cart
                localStorage.setItem('cart', JSON.stringify(cart));  // Save changes to localStorage
                updateCart(); // Update the cart table
            }
        }
    });

    // Event listener to remove item from the cart 
    document.getElementById('cart-items').addEventListener('click', function (e) {
        if (e.target.classList.contains('remove-item')) {
            const index = e.target.getAttribute('data-index');
            cart.splice(index, 1); // Remove the item from the cart
            localStorage.setItem('cart', JSON.stringify(cart)); // Save changes to localStorage
            updateCart(); // Update the cart table

        }
    });
    // Initial update of the cart table
    updateCart();
});