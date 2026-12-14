
// ======================================================
// MERCH FRESH - JavaScript
// Código adaptado tomando como referencia el de Paw Paradise
// Se conservan los productos, precios, imágenes y descripciones.
// ======================================================

document.addEventListener("DOMContentLoaded", () => {

  // 1. Inicializar íconos de Lucide
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // 2. Reproducción de videos al pasar el cursor
  const videoCards = document.querySelectorAll("[data-video-card]");
  const hoverAvailable = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  );

  function updateVideoButton(card, isPlaying) {
    const toggleButton = card.querySelector("[data-video-toggle]");
    const toggleText = card.querySelector("[data-toggle-text]");
    const toggleIcon = card.querySelector("[data-toggle-icon]");

    if (!toggleButton || !toggleText || !toggleIcon) return;

    toggleButton.setAttribute("aria-pressed", String(isPlaying));
    toggleButton.setAttribute(
      "aria-label",
      isPlaying ? "Pausar video" : "Reproducir video"
    );

    toggleText.textContent = isPlaying ? "Pausar video" : "Reproducir video";
    toggleIcon.textContent = isPlaying ? "Ⅱ" : "▶";
  }

  async function playCardVideo(card) {
    const video = card.querySelector("[data-hover-video]");
    if (!video) return;

    try {
      video.muted = true;
      await video.play();
      card.classList.add("is-playing");
      updateVideoButton(card, true);
    } catch (error) {
      console.warn("No se pudo iniciar el video:", error);
      card.classList.remove("is-playing");
      updateVideoButton(card, false);
    }
  }

  function pauseCardVideo(card) {
    const video = card.querySelector("[data-hover-video]");
    if (!video) return;

    video.pause();

    try {
      if (video.readyState > 0) {
        video.currentTime = 0;
      }
    } catch (error) {
      // El navegador puede impedir cambiar el tiempo antes de cargar metadatos.
    }

    card.classList.remove("is-playing");
    updateVideoButton(card, false);
  }

  videoCards.forEach((card) => {
    const video = card.querySelector("[data-hover-video]");
    const toggleButton = card.querySelector("[data-video-toggle]");

    if (!video) return;

    updateVideoButton(card, false);

    card.addEventListener("pointerenter", (event) => {
      if (hoverAvailable.matches && event.pointerType === "mouse") {
        playCardVideo(card);
      }
    });

    card.addEventListener("pointerleave", (event) => {
      if (hoverAvailable.matches && event.pointerType === "mouse") {
        pauseCardVideo(card);
      }
    });

    if (toggleButton) {
      toggleButton.addEventListener("click", () => {
        if (video.paused) {
          playCardVideo(card);
        } else {
          video.pause();
          card.classList.remove("is-playing");
          updateVideoButton(card, false);
        }
      });
    }

    video.addEventListener("pause", () => {
      if (!hoverAvailable.matches) {
        card.classList.remove("is-playing");
        updateVideoButton(card, false);
      }
    });

    video.addEventListener("ended", () => {
      card.classList.remove("is-playing");
      updateVideoButton(card, false);
    });
  });

  // 3. Productos de Merch Fresh
  const productosMerchFresh = [
    {
      id: 1,
      nombre: "Pantalon Baggy",
      categoria: "Pantalones",
      image: "img/Foto 7.png",
      etiqueta: "Pantalones",
      descripcion: "Pantalon de algodon, estilo baggy, ideal para un look casual.",
      precio: 1098
    },
    {
      id: 2,
      nombre: "Pangtalones Baggy",
      categoria: "Pantalones",
      image: "img/Foto 8.png",
      etiqueta: "Pantalones",
      descripcion: "Pantalon de algodon, estilo baggy, gris claro ideal para un look casual.",
      precio: 1298
    },
    {
      id: 3,
      nombre: "Pantalones Baggy",
      categoria: "Pantalones",
      image: "img/Foto 9.png",
      etiqueta: "Pantalones",
      descripcion: "Pantalon de algodon, estilo baggy,gris con blanco ideal para un look casual.",
      precio: 1098
    },
    {
      id: 4,
      nombre: "Pantalones Baggy",
      categoria: "Pantalones",
      image: "img/Foto 10.png",
      etiqueta: "Pantalones",
      descripcion: "Pantalon de algodon, estilo baggy, negro ideal para un look casual.",
      precio: 1098
    },
    {
      id: 5,
      nombre: "Pantalones Baggy",
      categoria: "Pantalones",
      image: "img/Foto 12.png",
      etiqueta: "Pantalones",
      descripcion: "Pantalon de lino, estilo baggy, negro ideal para un look formal.",
      precio: 1298
    },
    {
      id: 6,
      nombre: "Pantalones Baggy",
      categoria: "Pantalones",
      image: "img/Foto 13.png",
      etiqueta: "Pantalones",
      descripcion: "Pantalon de algodon, estilo baggy, azul claro ideal para un look casual.",
      precio: 1098
    },

     {
      id: 1,
      nombre: "Pantalones regulares",
      categoria: "Pantalones regulares",
      image: "img/Pant.regular1.webp",
      etiqueta: "Pantalones regulares",
      descripcion: "Pantalon de mezclilla, estilo regular, azul ideal para un look casual.",
      precio: 1098
    },

    {
      id: 2,
      nombre: "Pantalones regulares",
      categoria: "Pantalones regulares",
      image: "img/Pant.regular2.jpg",
      etiqueta: "Pantalones regulares",
      descripcion: "Pantalon de mezclilla, estilo regular, azul obscuro ideal para un look casual.",
      precio: 1098
    },

    {
      id: 3,
      nombre: "Pantalones regulares",
      categoria: "Pantalones regulares",
      image: "img/Pant.regular3.avif",
      etiqueta: "Pantalones regulares",
      descripcion: "Pantalon de mezclilla, estilo regular, azul claro ideal para el dia a dia.",
      precio: 1098
    },
    {
      id: 4,
      nombre: "Pantalones regulares",
      categoria: "Pantalones regulares",
      image: "img/Pant.regular4.webp",
      etiqueta: "Pantalones regulares",
      descripcion: "Pantalon de mezclilla negra, estilo regular, negro ideal para un look casual o semi-formal.",
      precio: 1198
    },
    {
      id: 5,
      nombre: "Pantalones regulares",
      categoria: "Pantalones regulares",
      image: "img/Pant.regular5.avif",
      etiqueta: "Pantalones regulares",
      descripcion: "Pantalon de lino, estilo regular, azul ideal para un look formal o semi-formal.",
      precio: 1298
    },
    {
      id: 6,
      nombre: "Pantalones regulares",
      categoria: "Pantalones regulares",
      image: "img/Pant.regular6.avif",
      etiqueta: "Pantalones regulares",
      descripcion: "Pantalon de algodon, estilo regular, beige ideal para un look semi-formal.",
      precio: 1198
    },

    {
      id: 1,
      nombre: "Calcetines",
      categoria: "Calcetas & Extras",
      image: "img/Calceta1.jpg",
      etiqueta: "Calceta deportiva blanca",
      descripcion: "Calcetin de algodon, estilo deportivo, blanco ideal para hacer ejercicio.",
      precio: 298
    },
    {
      id: 2,
      nombre: "Calcetines",
      categoria: "Calcetas & Extras",
      image: "img/Calceta2.jpg",
      etiqueta: "Calceta deportiva negra",
      descripcion: "Calcetin de algodon, estilo deportivo, negro ideal para hacer ejercicio.",
      precio: 298
    },
    {
      id: 3,
      nombre: "Calcetines",
      categoria: "Calcetas & Extras",
      image: "img/Calceta3.jpg",
      etiqueta: "3 Pack Calcetas formales",
      descripcion: "Calcetin de algodon, estilo formal, 3 colores diferentes.",
      precio: 498
    },
    {
      id: 4,
      nombre: "Calcetines",
      categoria: "Calcetas & Extras",
      image: "img/Calceta4.avif",
      etiqueta: "Calceta diabetica negra",
      descripcion: "Calcetin de licra, estilo casual, negro ideal para el dia a dia.",
      precio: 378
    },
    {
      id: 5,
      nombre: "Calcetines",
      categoria: "Calcetas & Extras",
      image: "img/Calceta5.jpg",
      etiqueta: "Tines blancos",
      descripcion: "Calcetin de algodon, estilo casual, para el dia a dia.",
      precio: 248
    },
    {
      id: 6,
      nombre: "Calcetines",
      categoria: "Calcetas & Extras",
      image: "img/Calceta6.jpg",
      etiqueta: "Tines deportivos",
      descripcion: "Calcetines de algodon, estilo deportivo, grises ideales para hacer ejercicio.",
      precio: 278
    },

  ];

  // 4. Elementos del catálogo y del carrito
  const gridProductos = document.getElementById("merchfresh-grid");
  const botonesCategoria = document.querySelectorAll(".category-pill");

  const cartTrigger = document.getElementById("cart-trigger");
  const cartDrawer = document.getElementById("cart-drawer");
  const cartBackdrop = document.getElementById("cart-merchfresh");
  const cartClose = document.getElementById("cart-close");
  const cartItemsContainer = document.getElementById("cart-items");
  const cartCount = document.getElementById("cart-count");
  const cartTotal = document.getElementById("cart-total");
  const cartClear = document.getElementById("cart-clear");
  const cartCheckout = document.getElementById("cart-checkout");

  let carrito = [];
  let categoriaActual = "todos";

  // 5. Mostrar los productos de la categoría seleccionada
  function renderizarProductos(categoria) {
    if (!gridProductos) return;

    const productosFiltrados =
      categoria === "todos"
        ? productosMerchFresh
        : productosMerchFresh.filter(
            (producto) => producto.categoria === categoria
          );

    if (productosFiltrados.length === 0) {
      gridProductos.innerHTML =
        '<p class="cart-empty">No hay productos disponibles en esta categoría.</p>';
      return;
    }

    gridProductos.innerHTML = productosFiltrados
      .map((producto) => {
        const rutaImagen = producto.image || "img/Foto 12.png";

        return `
          <article class="product-card">
            <div class="product-card__img-wrap">
              <img
                class="product-card__img"
                src="${rutaImagen}"
                alt="${producto.nombre}"
                loading="lazy"
              />
              <span class="product-card__badge">${producto.etiqueta}</span>
            </div>

            <div class="product-card__body">
              <h3 class="product-card__title">${producto.nombre}</h3>
              <p class="product-card__desc">${producto.descripcion}</p>

              <div class="product-card__footer">
                <span class="product-card__price">$${producto.precio} MXN</span>
                <button
                  class="btn-add-cart"
                  type="button"
                  onclick="agregarAlCarrito(${producto.id})"
                >
                  <i class="fa-solid fa-plus" aria-hidden="true"></i>
                  Agregar
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // 6. Filtros de categorías
  botonesCategoria.forEach((boton) => {
    boton.addEventListener("click", () => {
      botonesCategoria.forEach((btn) => {
        btn.classList.remove("is-active");
        btn.setAttribute("aria-selected", "false");
      });

      boton.classList.add("is-active");
      boton.setAttribute("aria-selected", "true");

      categoriaActual = boton.dataset.category || "todos";
      renderizarProductos(categoriaActual);
    });
  });

  // 7. Abrir y cerrar el carrito
  function abrirCarrito() {
    if (!cartDrawer || !cartBackdrop) return;

    cartDrawer.classList.add("is-open");
    cartDrawer.setAttribute("aria-hidden", "false");
    cartBackdrop.hidden = false;
  }

  function cerrarCarrito() {
    if (!cartDrawer || !cartBackdrop) return;

    cartDrawer.classList.remove("is-open");
    cartDrawer.setAttribute("aria-hidden", "true");
    cartBackdrop.hidden = true;
  }

  // 8. Agregar productos al carrito
  function agregarAlCarrito(idProducto) {
    const producto = productosMerchFresh.find(
      (item) => item.id === Number(idProducto)
    );

    if (!producto) return;

    const existente = carrito.find((item) => item.id === producto.id);

    if (existente) {
      existente.cantidad += 1;
    } else {
      carrito.push({
        ...producto,
        image: producto.image || "img/Foto 12.png",
        cantidad: 1
      });
    }

    actualizarCarritoUI();
    abrirCarrito();
  }

  // 9. Cambiar la cantidad de un producto
  function cambiarCantidad(idProducto, delta) {
    const item = carrito.find(
      (producto) => producto.id === Number(idProducto)
    );

    if (!item) return;

    item.cantidad += delta;

    if (item.cantidad <= 0) {
      eliminarDelCarrito(idProducto);
      return;
    }

    actualizarCarritoUI();
  }

  // 10. Eliminar un producto del carrito
  function eliminarDelCarrito(idProducto) {
    carrito = carrito.filter(
      (item) => item.id !== Number(idProducto)
    );

    actualizarCarritoUI();
  }

  // 11. Actualizar cantidades, productos y total del carrito
  function actualizarCarritoUI() {
    const totalUnidades = carrito.reduce(
      (acumulado, item) => acumulado + item.cantidad,
      0
    );

    const totalPrecio = carrito.reduce(
      (acumulado, item) => acumulado + item.precio * item.cantidad,
      0
    );

    if (cartCount) {
      cartCount.textContent = totalUnidades;
    }

    if (cartTotal) {
      cartTotal.textContent = `$${totalPrecio} MXN`;
    }

    if (!cartItemsContainer) return;

    if (carrito.length === 0) {
      cartItemsContainer.innerHTML =
        '<p class="cart-empty">Tu carrito está vacío. Agrega productos desde el menú.</p>';
      return;
    }

    cartItemsContainer.innerHTML = carrito
      .map(
        (item) => `
          <div class="cart-item">
            <img
              class="cart-item__thumb"
              src="${item.image}"
              alt="${item.nombre}"
            />

            <div class="cart-item__info">
              <h4>${item.nombre}</h4>
              <p>
                $${item.precio} MXN c/u &middot;
                Subtotal: $${item.precio * item.cantidad} MXN
              </p>
            </div>

            <div class="cart-item__controls">
              <button
                class="qty-btn"
                type="button"
                aria-label="Disminuir cantidad"
                onclick="cambiarCantidad(${item.id}, -1)"
              >-</button>

              <span>${item.cantidad}</span>

              <button
                class="qty-btn"
                type="button"
                aria-label="Aumentar cantidad"
                onclick="cambiarCantidad(${item.id}, 1)"
              >+</button>

              <button
                class="cart-remove-btn"
                type="button"
                aria-label="Eliminar producto"
                onclick="eliminarDelCarrito(${item.id})"
              >
                <i class="fa-solid fa-trash" aria-hidden="true"></i>
              </button>
            </div>
          </div>
        `
      )
      .join("");
  }

  // 12. Eventos de los controles del carrito
  if (cartTrigger) {
    cartTrigger.addEventListener("click", abrirCarrito);
  }

  if (cartClose) {
    cartClose.addEventListener("click", cerrarCarrito);
  }

  if (cartBackdrop) {
    cartBackdrop.addEventListener("click", cerrarCarrito);
  }

  if (cartClear) {
    cartClear.addEventListener("click", () => {
      carrito = [];
      actualizarCarritoUI();
    });
  }

  if (cartCheckout) {
    cartCheckout.addEventListener("click", () => {
      if (carrito.length === 0) {
        alert("Tu carrito está vacío. Agrega al menos un producto.");
        return;
      }

      const total = cartTotal ? cartTotal.textContent : "";

      alert(
        `¡Gracias por tu pedido en Merch Fresh! Total a pagar: ${total}`
      );

      carrito = [];
      actualizarCarritoUI();
      cerrarCarrito();
    });
  }

  // 13. Permitir que los botones generados en el HTML llamen a estas funciones
  window.agregarAlCarrito = agregarAlCarrito;
  window.cambiarCantidad = cambiarCantidad;
  window.eliminarDelCarrito = eliminarDelCarrito;

  // 14. Cargar el catálogo y el carrito al iniciar la página
  renderizarProductos(categoriaActual);
  actualizarCarritoUI();

});
