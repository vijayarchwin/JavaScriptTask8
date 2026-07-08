// Task 1 - Show Product Count
let products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Mouse", price: 500 },
    { id: 3, name: "Keyboard", price: 1500 },
    { id: 4, name: "Monitor", price: 12000 },
    { id: 5, name: "Printer", price: 8000 },
    { id: 6, name: "Speaker", price: 3000 },
    { id: 7, name: "Webcam", price: 2500 },
    { id: 8, name: "Headphones", price: 4000 },
    { id: 9, name: "USB Drive", price: 1000 },
    { id: 10, name: "Power Bank", price: 2000 }
];

// Display total products
document.getElementById("totalProducts").textContent =
    `Products Available : ${products.length}`;

// Display product cards
let container = document.getElementById("productContainer");

products.forEach(product => {
    container.innerHTML += `
        <div class="card">
            <h3>${product.name}</h3>
            <p>Price: ₹${product.price}</p>
        </div>
    `;
});

//Task 2 - Display Only Product Names
let productsNames = [
    { id: 1, name: "Leather Wallet" },
    { id: 2, name: "Classic Watch" },
    { id: 3, name: "Sunglasses" },
    { id: 4, name: "Backpack" },
    { id: 5, name: "Sports Shoes" }
];

let container2 = document.getElementById("productContainer2");

productsNames.forEach(product => {
    container2.innerHTML += `
        <div class="card">
            <h3>${product.name}</h3>
        </div>
    `;
});

//Task 3 - Display Products Below ₹100
fetch("https://fakestoreapi.com/products")
.then(function(response){
    return response.json();
})
.then(function(data){

    let belowHundredProducts = document.getElementById("belowHundredProducts");

    data.forEach(function(item){

        if(item.price < 100){
            belowHundredProducts.innerHTML += `
                <h3>${item.title}</h3>
                <p>Price : $${item.price}</p>
                <hr>
            `;
        }

    });

});

// Task 4 - Display Products Above ₹100
fetch("https://fakestoreapi.com/products")
.then(function(response){
    return response.json();
})
.then(function(data){

    let aboveHundredProducts = document.getElementById("aboveHundredProducts");

    data.forEach(function(item){

        if(item.price > 100){

            aboveHundredProducts.innerHTML += `
                <h3>${item.title}</h3>
                <p>Price : $${item.price}</p>
                <hr>
            `;

        }

    });

})
.catch(function(){
    console.log("Error");
});

//Task 5 - Show Category
fetch("https://fakestoreapi.com/products")
.then(function(response){
    return response.json();
})
.then(function(data){

    let categoryProducts = document.getElementById("categoryProducts");

    data.forEach(function(item){

        categoryProducts.innerHTML += `
            <h3>${item.title}</h3>
            <p>Category : ${item.category}</p>
            <hr>
        `;

    });

})
.catch(function(){
    console.log("Error");
});

// Task 6 - Display Rating
fetch("https://fakestoreapi.com/products")
.then(function(response){
    return response.json();
})
.then(function(data){

    let ratingProducts = document.getElementById("ratingProducts");

    data.forEach(function(item){

        ratingProducts.innerHTML += `
            <h3>${item.title}</h3>
            <p>Rating : ⭐ ${item.rating.rate}</p>
            <hr>
        `;

    });

})
.catch(function(){
    console.log("Error");
});


//Task 7 - Product Search
function searchProduct(){

    let searchValue = document.getElementById("searchBox").value.toLowerCase();

    fetch("https://fakestoreapi.com/products")
    .then(function(response){
        return response.json();
    })
    .then(function(data){

        let searchProducts = document.getElementById("searchProducts");
        searchProducts.innerHTML = "";

        data.forEach(function(item){

            if(item.title.toLowerCase().includes(searchValue)){

                searchProducts.innerHTML += `
                    <h3>${item.title}</h3>
                    <p>Price : $${item.price}</p>
                    <hr>
                `;

            }

        });

    })
    .catch(function(){
        console.log("Error");
    });

}

//Task 8 - Electronics Products
fetch("https://fakestoreapi.com/products")
.then(function(response){
    return response.json();
})
.then(function(data){

    let electronicsProducts = document.getElementById("electronicsProducts");

    data.forEach(function(item){

        if(item.category == "electronics"){

            electronicsProducts.innerHTML += `
                <h3>${item.title}</h3>
                <p>Category : ${item.category}</p>
                <p>Price : $${item.price}</p>
                <hr>
            `;

        }

    });

})
.catch(function(){
    console.log("Error");
});

//Task 9 - Men's Clothing
fetch("https://fakestoreapi.com/products")
.then(function(response){
    return response.json();
})
.then(function(data){

    let mensClothingProducts = document.getElementById("mensClothingProducts");

    data.forEach(function(item){

        if(item.category == "men's clothing"){

            mensClothingProducts.innerHTML += `
                <h3>${item.title}</h3>
                <p>Category : ${item.category}</p>
                <p>Price : $${item.price}</p>
                <hr>
            `;

        }

    });

})
.catch(function(){
    console.log("Error");
});


// Task 10 - Women's Clothing
fetch("https://fakestoreapi.com/products")
.then(function(response){
    return response.json();
})
.then(function(data){

    let womensClothingProducts = document.getElementById("womensClothingProducts");

    data.forEach(function(item){

        if(item.category == "women's clothing"){

            womensClothingProducts.innerHTML += `
                <h3>${item.title}</h3>
                <p>Category : ${item.category}</p>
                <p>Price : $${item.price}</p>
                <hr>
            `;

        }

    });

})
.catch(function(){
    console.log("Error");
});

//Task 11 - Jewellery Products
fetch("https://fakestoreapi.com/products")
.then(function(response){
    return response.json();
})
.then(function(data){

    let jewelleryProducts = document.getElementById("jewelleryProducts");

    data.forEach(function(item){

        if(item.category == "jewelery"){

            jewelleryProducts.innerHTML += `
                <h3>${item.title}</h3>
                <p>Category : ${item.category}</p>
                <p>Price : $${item.price}</p>
                <hr>
            `;

        }

    });

})
.catch(function(){
    console.log("Error");
});


// Task 12 - Show First 5 Products
fetch("https://fakestoreapi.com/products")
.then(function(response){
    return response.json();
})
.then(function(data){

    let firstFiveProducts = document.getElementById("firstFiveProducts");

    for(let i = 0; i < 5; i++){

        firstFiveProducts.innerHTML += `
            <h3>${data[i].title}</h3>
            <p>Price : $${data[i].price}</p>
            <hr>
        `;

    }

})
.catch(function(){
    console.log("Error");
});


//Task 13 - Show Last 5 Products
fetch("https://fakestoreapi.com/products")
.then(function(response){
    return response.json();
})
.then(function(data){

    let lastFiveProducts = document.getElementById("lastFiveProducts");

    for(let i = data.length - 5; i < data.length; i++){

        lastFiveProducts.innerHTML += `
            <h3>${data[i].title}</h3>
            <p>Price : $${data[i].price}</p>
            <hr>
        `;

    }

})
.catch(function(){
    console.log("Error");
});

//Task 14 - Add Serial Number
fetch("https://fakestoreapi.com/products")
.then(function(response){
    return response.json();
})
.then(function(data){

    let serialNumberProducts = document.getElementById("serialNumberProducts");

    data.forEach(function(item,index){

        serialNumberProducts.innerHTML += `
            <h3>Product ${index + 1}</h3>
            <p>${item.title}</p>
            <hr>
        `;

    });

})
.catch(function(){
    console.log("Error");
});

//Task 15 - Long Description
fetch("https://fakestoreapi.com/products")
.then(function(response){
    return response.json();
})
.then(function(data){

    let longDescriptionProducts = document.getElementById("longDescriptionProducts");

    data.forEach(function(item){

        let description = item.description;

        if(description.length > 100){
            description = description.substring(0,100) + " Read More...";
        }

        longDescriptionProducts.innerHTML += `
            <h3>${item.title}</h3>
            <p>${description}</p>
            <hr>
        `;

    });

})
.catch(function(){
    console.log("Error");
});

// Task 16 - Highest Rated Product
fetch("https://fakestoreapi.com/products")
.then(function(response){
    return response.json();
})
.then(function(data){

    let highestRatedProduct = document.getElementById("highestRatedProduct");

    let highest = data[0];

    data.forEach(function(item){

        if(item.rating.rate > highest.rating.rate){
            highest = item;
        }

    });

    highestRatedProduct.innerHTML = `
        <h3>${highest.title}</h3>
        <p>Rating : ⭐ ${highest.rating.rate}</p>
        <p>Price : $${highest.price}</p>
    `;

})
.catch(function(){
    console.log("Error");
});


// Task 17 - Cheapest Product
fetch("https://fakestoreapi.com/products")
.then(function(response){
    return response.json();
})
.then(function(data){

    let cheapestProduct = document.getElementById("cheapestProduct");

    let cheapest = data[0];

    data.forEach(function(item){

        if(item.price < cheapest.price){
            cheapest = item;
        }

    });

    cheapestProduct.innerHTML = `
        <h3>${cheapest.title}</h3>
        <p>Price : $${cheapest.price}</p>
        <p>Rating : ⭐ ${cheapest.rating.rate}</p>
    `;

})
.catch(function(){
    console.log("Error");
});


//Task 18 - Costliest Product
fetch("https://fakestoreapi.com/products")
.then(function(response){
    return response.json();
})
.then(function(data){

    let costliestProduct = document.getElementById("costliestProduct");

    let costliest = data[0];

    data.forEach(function(item){

        if(item.price > costliest.price){
            costliest = item;
        }

    });

    costliestProduct.innerHTML = `
        <h3>${costliest.title}</h3>
        <p>Price : $${costliest.price}</p>
        <p>Rating : ⭐ ${costliest.rating.rate}</p>
    `;

})
.catch(function(){
    console.log("Error");
});

// Task 19 - Error Page
fetch("https://fakestoreapi.com/products")
.then(function(response){
    return response.json();
})
.then(function(data){

    let errorProducts = document.getElementById("errorProducts");

    data.forEach(function(item){

        errorProducts.innerHTML += `
            <h3>${item.title}</h3>
            <p>Price : $${item.price}</p>
            <hr>
        `;

    });

})
.catch(function(){

    let errorProducts = document.getElementById("errorProducts");

    errorProducts.innerHTML = `
        <h2>❌ Unable to Load Products</h2>
        <p>Please try again later.</p>
    `;

});

// Task 20 - Company-Level Mini Project
