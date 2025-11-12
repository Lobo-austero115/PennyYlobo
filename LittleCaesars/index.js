const btnsAgregar = document.querySelectorAll('.btn-add-cart');
const contador = document.getElementById('contador-productos');
const carrito = document.querySelector('.container-cart-products');
const listaCarrito = carrito.querySelector('.row-product');
const totalCarrito = carrito.querySelector('.total-pagar');
const textoVacio = carrito.querySelector('.cart-empty');

let productosCarrito = [];
let total = 0;

document.querySelector('.container-cart-icon').addEventListener('click', () => {
    carrito.classList.toggle('hidden-cart');
});

function actualizarCarrito() {
    listaCarrito.innerHTML = '';
    total = 0;

    productosCarrito.forEach(producto => {
        const div = document.createElement('div');
        div.classList.add('cart-product');

        div.innerHTML = `
            <div class="info-cart-product">
                <span class="cantidad-producto-carrito">${producto.cantidad}</span>
                <p class="titulo-producto-carrito">${producto.titulo}</p>
                <span class="precio-producto-carrito">$${producto.precio}</span>
            </div>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                stroke-width="1.5" stroke="currentColor" class="icon-close">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
            </svg>
        `;

        div.querySelector('.icon-close').addEventListener('click', () => {
            productosCarrito = productosCarrito.filter(p => p.titulo !== producto.titulo);
            actualizarCarrito();
        });

        listaCarrito.appendChild(div);
        total += producto.precio * producto.cantidad;
    });

    contador.textContent = productosCarrito.reduce((acc, p) => acc + p.cantidad, 0);
    totalCarrito.textContent = `$${total}`;
    textoVacio.style.display = productosCarrito.length === 0 ? 'block' : 'none';
    carrito.querySelector('.cart-total').classList.toggle('hidden', productosCarrito.length === 0);
}

btnsAgregar.forEach(btn => {
    btn.addEventListener('click', () => {
        const item = btn.closest('.item');
        const titulo = item.querySelector('h2').textContent;
        const precio = parseInt(item.querySelector('.price').textContent.replace('$', ''));

        const productoExistente = productosCarrito.find(p => p.titulo === titulo);
        if (productoExistente) {
            productoExistente.cantidad += 1;
        } else {
            productosCarrito.push({ titulo, precio, cantidad: 1 });
        }

        actualizarCarrito();
    });
});