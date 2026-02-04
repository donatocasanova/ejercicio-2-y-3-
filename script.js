const products = [
  {
    id: 1,
    name: "Banana",
    brand: "Ecuador",
    price: 500,
    imageURL: "./Banana.png"
  },
  {
    id: 2,
    name: "Manzana",
    brand: "Argentina",
    price: 400,
    imageURL: "./Manzana.png"
  },
  {
    id: 3,
    name: "Naranja",
    brand: "Brasil",
    price: 450,
    imageURL: "./Naranja.png"
  }
];


function cardProduct(product){
const card = document.createElement("div");

card.id = "producto-card";



const name = document.createElement("h2"); 
name.textContent = product.name
card.appendChild(name);

const brand = document.createElement("p");
brand.textContent = `Marca: ${product.brand}`
card.appendChild(brand);

const price = document.createElement("p");
price.textContent = `Precio: $${product.price}`
card.appendChild(price);

const img = document.createElement("img");
img.src = product.imageURL;
img.alt = product.name;
img.style.width = "50px"
card.appendChild(img)

return card;
}





for(let i = 0 ; i<products.length ; i++){
    const product = products[i];

    

    const card = cardProduct(product);
    document.body.appendChild(card);
}