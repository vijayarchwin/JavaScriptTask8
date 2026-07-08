let allProducts = [];

fetch("https://fakestoreapi.com/products")
.then(function(response){
    return response.json();
})
.then(function(data){

    allProducts = data;

    displayProducts(allProducts);

})
.catch(function(){

    document.getElementById("message").innerHTML = `
        <h2>❌ Unable to Load Products</h2>
        <p>Please try again later.</p>
    `;

});


// Filter Button
document.getElementById("filterButton").addEventListener("click",function(){

    let searchValue = document.getElementById("searchProduct").value.toLowerCase();

    let categoryValue = document.getElementById("categorySelect").value;

    let priceValue = document.getElementById("priceInput").value;

    let filteredProducts = [];

    allProducts.forEach(function(item){

        let searchMatch = false;
        let categoryMatch = false;
        let priceMatch = false;

        // Search
        if(item.title.toLowerCase().includes(searchValue)){
            searchMatch = true;
        }

        // Category
        if(categoryValue == "all"){
            categoryMatch = true;
        }
        else if(item.category == categoryValue){
            categoryMatch = true;
        }

        // Price
        if(priceValue == ""){
            priceMatch = true;
        }
        else if(item.price <= Number(priceValue)){
            priceMatch = true;
        }

        // Final Check
        if(searchMatch && categoryMatch && priceMatch){
            filteredProducts.push(item);
        }

    });

    displayProducts(filteredProducts);

});


// Display Products
function displayProducts(products){

    let productContainer = document.getElementById("productContainer");

    let productCount = document.getElementById("productCount");

    let message = document.getElementById("message");

    productContainer.innerHTML = "";

    message.innerHTML = "";

    productCount.innerHTML = "Total Products : " + products.length;

    if(products.length == 0){

        message.innerHTML = "<h2>No Products Found</h2>";

    }
    else{

        products.forEach(function(item){

            productContainer.innerHTML += `

            <div class="card">

                <img src="${item.image}">

                <h3>${item.title}</h3>

                <p><b>Category :</b> ${item.category}</p>

                <p><b>Price :</b> $${item.price}</p>

                <p><b>Rating :</b> ⭐ ${item.rating.rate}</p>

                <button class="buyBtn">Buy Now</button>

            </div>

            `;

        });

    }

}