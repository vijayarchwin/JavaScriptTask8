let allProducts = [];

fetch("https://fakestoreapi.com/products")
.then(function(response){
    return response.json();
})
.then(function(data){

    allProducts = data;

    displayProducts(allProducts);

    // Search Product
    document.getElementById("searchInput").addEventListener("keyup", function(){

        filterProducts();

    });

    // Filter Category
    document.getElementById("categoryFilter").addEventListener("change", function(){

        filterProducts();

    });

})
.catch(function(){

    document.getElementById("errorMessage").innerHTML = `
        <h2>❌ Unable to Load Products</h2>
        <p>Please try again later.</p>
    `;

});


// Display Products
function displayProducts(products){

    let productContainer = document.getElementById("productContainer");

    productContainer.innerHTML = "";

    document.getElementById("productCount").innerHTML =
    "Total Products : " + products.length;

    products.forEach(function(item){

        productContainer.innerHTML += `

        <div class="card">

            <img src="${item.image}">

            <h3>${item.title}</h3>

            <p><b>Category :</b> ${item.category}</p>

            <p><b>Rating :</b> ⭐ ${item.rating.rate}</p>

            <p><b>Price :</b> $${item.price}</p>

            <button>Buy Now</button>

        </div>

        `;

    });

}


// Search + Category Filter
function filterProducts(){

    let searchValue =
    document.getElementById("searchInput").value.toLowerCase();

    let categoryValue =
    document.getElementById("categoryFilter").value;

    let filteredProducts = [];

    allProducts.forEach(function(item){

        let titleMatch =
        item.title.toLowerCase().includes(searchValue);

        let categoryMatch = false;

        if(categoryValue == "all"){
            categoryMatch = true;
        }
        else if(item.category == categoryValue){
            categoryMatch = true;
        }

        if(titleMatch && categoryMatch){

            filteredProducts.push(item);

        }

    });

    displayProducts(filteredProducts);

}