const productos = [
  {
    id: 1,
    name: "Banana",
    brand: "Ecuador",
    price: 500,
    imageURL: "https://upload.wikimedia.org/wikipedia/commons/9/9b/Cavendish_Banana_DS.jpg?utm_source=es.wikipedia.org&utm_campaign=index&utm_content=original"
  },
  {
    id: 2,
    name: "Manzana",
    brand: "Argentina",
    price: 400,
    imageURL: "https://waapple.org/wp-content/uploads/2021/06/Untitled-design-20-e1745534545813-658x677.png"
  },
  {
    id: 3,
    name: "Naranja",
    brand: "Brasil",
    price: 450,
    imageURL: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqrSmiW7M7kaQY3imMTegYB6ahY_Yo28oJfcMaRW_KJC4NcPXXc3Awwhw&s=10"
  }
];

function tarjeta(producto){
const card = document.createElement("DIV");

card.id = producto.id;

const name = document.createElement("H1");
name.textContent = producto.name;
card.appendChild(name);

const brand = document.createElement("P");
brand.textContent = producto.brand;
card.appendChild(brand)

const price = document.createElement("P")
price.textContent = producto.price;
card.appendChild(price);

const img = document.createElement("IMG");
img.src = producto.imageURL;
img.alt = producto.name;
img.style.width = "40px"
card.appendChild(img);


card.style.border = "1px solid #999";
card.style.borderRadius = "10px";
card.style.width = "150px";
card.style.padding = "10px";
card.style.margin = "5px"



return card;
}
document.body.style.display = "flex"
document.body.style.justifyContent = "center"


function cargarListaProductos(lista) {

  const contenedor = document.createElement("DIV");
  contenedor.id = "lista-productos";
  
  contenedor.style.display = "flex";
  contenedor.style.justifyContent = "center";

  for (let i = 0; i < lista.length; i++) {
    const nuevaTarjeta = tarjeta(lista[i]);
    contenedor.appendChild(nuevaTarjeta);
  }

  document.body.appendChild(contenedor);
}


cargarListaProductos(productos);
