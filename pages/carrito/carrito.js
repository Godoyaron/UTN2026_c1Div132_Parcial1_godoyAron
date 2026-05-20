function obtenerCarrito() 
{
    let carrito = JSON.parse(localStorage.getItem("carrito"));

    if(carrito === null){
        return [];
    }

    return carrito;
}

function cargarProductosCarrito() 
{
    let tabla = document.getElementById("tabla-carrito");

    let carrito = obtenerCarrito();

    //inicializamos en 0 el total
    let total = 0;

    //recorremos cada producto del carrito
    carrito.forEach(producto => {
        
        // Si la cantidad del producto es menor a 1, no se muestra y pasa al siguiente 
        if(producto.cantidad < 1){
            return;
        }

        // Creo una fila para la tabla
        let fila = document.createElement("tr"); 

        // Agrego el contenido HTML de la fila
        fila.innerHTML = 
           ` <td>${producto.nombre}</td>
            <td>${producto.cantidad}</td>
            <td>${producto.precio}</td> `;

         
        // Agrego la fila a la tabla    
        tabla.appendChild(fila);

        total+= producto.precio * producto.cantidad;

    });

    document.getElementById("valor-final").textContent = `El valor final a pagar es de: $${total}`;
  
}

function limpiarCarrito() 
{
    localStorage.removeItem("carrito");
    alert("Carrito limpiado correctamente")

}

// Asociar evento al botón cuando la página carga
window.addEventListener("DOMContentLoaded", () =>
{
    cargarProductosCarrito();
    document.querySelector(".btn-limpiar-carrito").addEventListener("click", limpiarCarrito);
});