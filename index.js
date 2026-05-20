//--- Funcion que obtiene el carrito del LocalStorage, lo parsea a un array y lo retorna ---//
function obtenerCarrito() 
{  
    let carrito = JSON.parse(localStorage.getItem("carrito"));

    if(carrito === null){
        return [];
    }

    return carrito;
}

//--- Funcion que guarda el carrito recibido al LocalStorage, previamente transformado a string ---//
function guardarCarrito(carrito) 
{
    localStorage.setItem("carrito",JSON.stringify(carrito));
}

function sumarAlCarrito(e) 
{
    //--- Obtengo la referencia al elemento clickeado desde en base al evento (Propiedad exclusivamente de todos los Events) ---//
    let elementoClickeado = e.target;

    //Obtengo el elemento padre del elemento clickeado
    let card = elementoClickeado.parentElement;
    
    // Busca dentro del padre el elemento con la clase ".nombre-producto" y obtiene el texto que contiene
    let nombreProducto = card.querySelector(".nombre-producto").textContent;

    //Busca dentro del padre el elemento con la clase ".precio-producto" y obtiene el numero que contiene sin el string "$"
    let precioProducto = Number(card.querySelector(".precio-producto").textContent.replace("$",""));

    //Obtenemos el carrito del localStorage
    let carrito= obtenerCarrito()

    //Verificamos si el producto ya existe
    let productoExistente = carrito.find(
        producto => producto.nombre === nombreProducto
    );

    //Si existe le sumamos uno a "cantidad"
    if (productoExistente){
        productoExistente.cantidad++;
    }

    //Sino lo creamos con "cantidad" en 1
    else{
        carrito.push({
            nombre: nombreProducto,
            cantidad: 1,
            precio: precioProducto

        }
        );
    }

    console.log(carrito);
    
    guardarCarrito(carrito);

    alert(`Un/una: ${nombreProducto} fue agregado al carrito`)
}


function restarDelCarrito(e) 
{
    //--- Obtengo la referencia al elemento clickeado desde en base al evento (Propiedad exclusivamente de todos los Events) ---//
    let elementoClickeado = e.target;

    //Obtengo el elemento padre del elemento clickeado
    let card = elementoClickeado.parentElement;

    // Busca dentro del padre el elemento con la clase ".nombre-producto" y obtiene el texto que contiene
    let nombreProducto = card.querySelector(".nombre-producto").textContent;
    

    //Obtenemos el carrito del localStorage
    let carrito= obtenerCarrito()

    //Verificamos si el carrito esta vacio y alertamos de ser asi
    if(carrito.length === 0){
        alert("No hay ningún producto guardado en el carrito")

    } 

    //Verificamos si el producto ya existe
    let productoExistente = carrito.find(
        producto => producto.nombre === nombreProducto
    );

    //Si el producto ya existe, entramos en el siguiente if
    if(productoExistente){
        //si el producto existente solo es 1, encontramos su indice en carrito y borramos 1 desde ese indice. 
        if(productoExistente.cantidad === 1){

            let indiceProducto = carrito.findIndex(
            producto => producto.nombre === nombreProducto
            );

            if(indiceProducto !== -1)
            {
                carrito.splice(indiceProducto, 1);
            }
            alert(` "Un/una: ${nombreProducto} fue eliminado del carrito"`)
        }
        //si el mismo tiene mas de 1, entonces restamos uno a la cantidad
        if(productoExistente.cantidad > 1){

            productoExistente.cantidad--
            alert(` "Un/una: ${nombreProducto} fue eliminado del carrito"`)
        }
    }
    //Sino devolvemos una alerta
    else{
        alert(`No hay más ${nombreProducto} en el carrito`)
    }
    guardarCarrito(carrito);
}

//--- [EVENTOS] Asociacion del evento "click" a los botones "+" y "-" con la funcion manejadora del evento ---//
window.addEventListener("DOMContentLoaded", () => 
{
    const botonesSumar = document.querySelectorAll(".btn-sumar-a-carrito");
    const botonesRestar = document.querySelectorAll(".btn-restar-a-carrito");

    botonesSumar.forEach(btn => btn.addEventListener("click", sumarAlCarrito));
    botonesRestar.forEach(btn => btn.addEventListener("click", restarDelCarrito));
});
