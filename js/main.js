const empleadas = [
    {
        nombre : "micaela",
        cargo : "gerente"
    },
    {
        nombre : "tatiana",
        cargo : "vendedora"
    }
]

let subtitulo1 = document.getElementById("subtitulo1")
let nombre = prompt("¿Cómo es tu nombre?")
subtitulo1.innerText = "¡Bienvenida/o " + nombre +"!"

class Producto {
    static id = 0
    constructor(nombre, marca,cantidad,precio){
        this.nombre = nombre,
        this.marca = marca,
        this.cantidad = cantidad,
        this.precio = precio
    }}

const productos = [
{
    id:1,
    nombre : "Shampoo anticaida de frutos rojos",
    marca : "elvive",
    cantidad : 350,
    precio : 3500
},
{
    id:2,
    nombre : "Acondicionador anticaida de frutos rojos",
    marca : "elvive",
    cantidad : 350,
    precio: 3500
},
{
    id:3,
    nombre : "Mascarilla nutricion reparadora",
    marca : "elvive",
    cantidad : 450,
    precio : 4000
},
{
    id:4,
    nombre : "Óleo rejuvenecedor",
    marca : "garnier",
    cantidad : 150,
    precio : 7000
}
]
    const cargaProductos= ()=>{
    let cargaNombre = prompt ("ingrese el nombre del producto")
    let cargaMarca = prompt("ingrese la marca del producto")
    let cargaCantidad= (prompt("ingrese la cantidad del producto"))
    let cargaPrecio = (prompt("ingrese el precio del producto"))
    const producto = new Producto(cargaNombre, cargaMarca, cargaCantidad, cargaPrecio)
    productos.push(producto)
    console.log(productos)
}
    
    const verProductos =()=>{
        console.log(productos)
    }

    if (nombre == empleadas[0].nombre){
let menu = parseInt (prompt("Ingrese 1 para ver los productos cargados, 2 para ingresar un nuevo producto, 3 para salir."))

while(menu !== 3){
    switch(menu)
    {
case 1:
    verProductos()
    break
case 2:
    cargaProductos()
    break
default:
        alert ("opcion incorrecta")}

    menu = parseInt (prompt("Ingrese 1 para ver los productos cargados, 2 para ingresar un nuevo producto, 3 para salir."))
    }
}

let comprar = document.getElementById("comprar")
comprar.onclick= () =>{
    let compra = confirm("desea comprar alguno de nuestros productos?")

    if (compra==true){
const contenedor = document.getElementById("contenedor")    
    productos.forEach(producto => {
        const li = document.createElement("li");
        li.innerText = `${producto.nombre} - $${producto.precio}`;
        contenedor.appendChild(li);
    })}
else{
    alert("vuelva prontos!")}}

const counter =document.getElementById("counter")
const sumar =document.getElementById("plus-button")
const restar =document.getElementById("minus-button")
const aceptar= document.getElementById("aceptar")
let contador = 0

sumar.onclick = () => {
    contador++
    counter.innerHTML=contador
}
restar.onclick = () => {
    if(contador>0){
        contador--;
    counter.innerHTML=contador
    }
}
const trata = document.getElementById("trata")
const fin = document.getElementById("fin")

aceptar.addEventListener("click", () => {
    const servicio = parseInt(trata.value);
    if (trata == "" || contador <= 0) {
        alert("Complete todos los campos.")
        trata.style.backgroundColor = "red"
        sumar.style.backgroundColor = "red"
        return}

    switch (servicio) {
        case 1:
            fin.innerText = "Tienes "+contador+" turno/s para Esmaltado semipermanente!";
            break;
        case 2:
            fin.innerText = "Tienes "+contador+" turno/s para Esmaltado común.";
            break;
        case 3:
            fin.innerText = "Tienes "+contador+" turno/s para Kapping en gel.";
            break;
        case 4:
            fin.innerText = "Tienes "+contador+" turno/s para Esculpidas en gel.";
            break;
        case 5:
            fin.innerText = "Tienes "+contador+" turno/s para Corte de pelo.";
            break;
        case 6:
            fin.innerText = "Tienes "+contador+" turno/s para Nutrición capilar.";
            break;
            default:
            fin.innerText = "Servicio no disponible.";
    }
});
