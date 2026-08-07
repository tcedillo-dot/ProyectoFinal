// 1. Verificación de Sesión Activa
const usuario = localStorage.getItem("usuario");
const rol = localStorage.getItem("rol");

if (!usuario) {
  window.location.href = "index.html";
}

const esInvitado = (rol === "invitado");

const keyTokens = `tokens_${usuario}`;
const keyGastados = `gastados_${usuario}`;
const keyVip = `vipExpiration_${usuario}`;

let vipExpiration = localStorage.getItem(keyVip);
let esVip = false;

if (vipExpiration) {
  const ahora = new Date().getTime();
  if (ahora < parseInt(vipExpiration)) {
    esVip = true;
  } else {
    localStorage.removeItem(keyVip);
    localStorage.setItem(keyTokens, 0);
    alert("⚠️ Tu Membresía VIP de 1 mes ha vencido.");
  }
}

let tokens = parseInt(localStorage.getItem(keyTokens) || "0");
let tokensGastados = parseInt(localStorage.getItem(keyGastados) || "0");

document.getElementById("user-display").textContent = usuario;
actualizarUI();

function actualizarUI() {
  const tokenDisplay = document.getElementById("token-count");
  const spentDisplay = document.getElementById("spent-count");
  const memBadge = document.getElementById("membership-display");

  spentDisplay.textContent = tokensGastados;

  if (esVip) {
    tokenDisplay.textContent = "∞ (Ilimitados)";
    memBadge.textContent = "Membresía VIP Activa";
    memBadge.className = "badge badge-vip";
  } else if (esInvitado) {
    tokenDisplay.textContent = "0";
    memBadge.textContent = "Modo Invitado";
    memBadge.className = "badge badge-guest";
  } else {
    tokenDisplay.textContent = tokens;
    memBadge.textContent = "Usuario Registrado";
    memBadge.className = "badge badge-user";
  }
}

// 2. CONFIGURACIÓN INDIVIDUAL DE CADA LIBRO
const listaLibros = [
  { id:1, titulo:"El Dolor", categoria:"Narrativo", esDePaga:false, portada:"https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300", pdf:"El_Dolor-B.pdf" },
  { id:2, titulo:"Un escandalo en bohemia", categoria:"Narrativo", esDePaga:true, portada:"https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300", pdf:"Un_escandalo_en_Bohemia-Conan_Doyle_Arthur.pdf" },
  { id:3, titulo:"Popol Vuh", categoria:"Narrativo", esDePaga:true, portada:"https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=300", pdf:"PopolVuhN.pdf" },
  { id:4, titulo:"Presidente", categoria:"Narrativo", esDePaga:true, portada:"https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=300", pdf:"presidenteN.pdf" },
  { id:5, titulo:"Anónimo las mil y una noches", categoria:"Narrativo", esDePaga:true, portada:"https://images.unsplash.com/photo-1532012197267-da84d127e765?w=300", pdf:"Anónimo_Las_Mil_y_Una_NochesN.pdf" },
  { id:6, titulo:"Alicia", categoria:"Fantasia", esDePaga:false, portada:"https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=300", pdf:"AliciaF.pdf" },
  { id:7, titulo:"Coraline", categoria:"Fantasia", esDePaga:true, portada:"https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?w=300", pdf:"coralineF.pdf" },
  { id:8, titulo:"El principito", categoria:"Fantasia", esDePaga:true, portada:"https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=300", pdf:"principitoN.pdf" },
  { id:9, titulo:"Artifices del azar", categoria:"Fantasia", esDePaga:true, portada:"https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300", pdf:"artificesdelazarF.pdf" },
  { id:10, titulo:"Hitler", categoria:"Guerra", esDePaga:false, portada:"https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300", pdf:"HitlerB.pdf" },
  { id:11, titulo:"El francotirador", categoria:"Guerra", esDePaga:true, portada:"https://images.unsplash.com/photo-1532012197267-da84d127e765?w=300", pdf:"El_Francotirador-B.pdf" },
  { id:12, titulo:"La Guerra no tiene rostro de mujer", categoria:"Guerra", esDePaga:true, portada:"https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=300", pdf:"La_Guerra_No_Tiene_Rostro_de_Mujer-B.pdf" },
  { id:13, titulo:"El circulo Rojo", categoria:"Guerra", esDePaga:true, portada:"https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=300", pdf:"El_circulo_rojo-Conan_Doyle_Arthur.pdf" },
  { id:14, titulo:"El clavo", categoria:"Guerra", esDePaga:true, portada:"https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=300", pdf:"El_clavo-de_Alarcon_Pedro_Antonio.pdf" },
  { id:15, titulo:"A dos metros de ti", categoria:"Amor", esDePaga:false, portada:"https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?w=300", pdf:"A_2_Metros_De_Ti-A.pdf" },
  { id:16, titulo:"Bajo la misma estrella", categoria:"Amor", esDePaga:true, portada:"https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=300", pdf:"Bajo_La_Misma_Estrella-A.pdf" },
  { id:17, titulo:"El primer amor", categoria:"Amor", esDePaga:true, portada:"https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300", pdf:"ElPrimerAmorN.pdf" },
  { id:18, titulo:"Eramos unos", categoria:"Amor", esDePaga:true, portada:"https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300", pdf:"Eramos_Unos-A.pdf" },
  { id:19, titulo:"Morsamor", categoria:"Amor", esDePaga:true, portada:"https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=300", pdf:"MorsamorF.pdf" },
  { id:20, titulo:"Matilda", categoria:"Misterio", esDePaga:true, portada:"https://images.unsplash.com/photo-1532012197267-da84d127e765?w=300", pdf:"Matilda.pdf" },
  { id:21, titulo:"Habitación 706", categoria:"Misterio", esDePaga:false, portada:"https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=300", pdf:"habitacion-706.pdf" }
];

// 3. Renderizado de Libros
const container = document.getElementById("catalog-container");
const categoriasUnicas = [...new Set(listaLibros.map(l => l.categoria))];

categoriasUnicas.forEach(cat => {
  const section = document.createElement("div");
  section.className = "category-section";
  
  const title = document.createElement("h3");
  title.className = "category-title";
  title.textContent = `Categoría: ${cat}`;
  section.appendChild(title);

  const grid = document.createElement("div");
  grid.className = "grid-books";

  const librosCat = listaLibros.filter(l => l.categoria === cat);

  librosCat.forEach(libro => {
    const card = document.createElement("div");
    card.className = "card-book";

    const tagClass = libro.esDePaga ? "tag-paid" : "tag-free";
    const tagText = libro.esDePaga ? "De Paga (1 Token)" : "Gratis (0 Tokens)";

    card.innerHTML = `
      <span class="tag-type ${tagClass}">${tagText}</span>
      <div class="cover">
        <img src="${libro.portada}" alt="${libro.titulo}">
      </div>
      <h4>${libro.titulo}</h4>
      <button class="btn-read" onclick="abrirLibro(${libro.id})">
        ${libro.esDePaga ? 'Abrir (1 Token)' : 'Leer Gratis'}
      </button>
    `;
    grid.appendChild(card);
  });

  section.appendChild(grid);
  container.appendChild(section);
});

// 4. Lógica de Apertura y Consumo de Tokens
function abrirLibro(idLibro) {
  const libro = listaLibros.find(l => l.id === idLibro);
  if (!libro) return;

  if (libro.esDePaga) {
    if (esInvitado) {
      alert("🔒 Acceso Restringido: Los invitados SOLO pueden leer libros GRATIS.");
      return;
    }

    if (esVip) {
      document.getElementById("modal-subtitle").textContent = "Acceso Ilimitado gracias a tu Membresía VIP.";
    } else {
      if (tokens <= 0) {
        alert("❌ No tienes suficientes tokens.");
        return;
      }

      tokens -= 1;
      tokensGastados += 1;
      localStorage.setItem(keyTokens, tokens);
      localStorage.setItem(keyGastados, tokensGastados);
      actualizarUI();

      document.getElementById("modal-subtitle").textContent = "Has consumido 1 Token de tu saldo.";
    }
  } else {
    document.getElementById("modal-subtitle").textContent = "Acceso Gratuito - No gastaste ningún token.";
  }

  document.getElementById("modal-title").textContent = libro.titulo;
  document.getElementById("pdf-frame").src = libro.pdf;
  document.getElementById("reader-modal").style.display = "flex";
}

function cerrarModal(id) {
  if (id === 'reader-modal') {
    document.getElementById("pdf-frame").src = "";
  }
  document.getElementById(id).style.display = "none";
}

// 5. Configuración de Tienda y Selección de Producto
let productoSeleccionado = null;

function abrirCarrito() {
  document.getElementById("payment-form").style.display = "none";
  document.getElementById("resultado").innerHTML = "";
  limpiarCamposTarjeta();
  document.getElementById("cart-modal").style.display = "flex";
}

function seleccionarProducto(tipo, precio, nombre) {
  productoSeleccionado = { tipo, precio, nombre };
  document.getElementById("selected-product-name").textContent = nombre;
  document.getElementById("selected-product-price").textContent = `$${precio.toFixed(2)} USD`;
  
  document.getElementById("payment-form").style.display = "block";
  document.getElementById("resultado").innerHTML = "";
}

function limpiarCamposTarjeta() {
  if (document.getElementById("tarjeta")) document.getElementById("tarjeta").value = "";
  if (document.getElementById("fecha")) document.getElementById("fecha").value = "";
  if (document.getElementById("cvv")) document.getElementById("cvv").value = "";
}

// 6. Validación de Tarjeta y Procesamiento del Pago Directo
function validarTarjeta(e) {
  if (e) e.preventDefault();

  let numero = document.getElementById("tarjeta").value.replace(/\s/g, "");
  let fecha = document.getElementById("fecha").value;
  let cvv = document.getElementById("cvv").value;
  let resultado = document.getElementById("resultado");

  if (numero === "" || fecha === "" || cvv === "") {
    resultado.style.color = "red";
    resultado.innerHTML = "Complete todos los campos.";
    return;
  }

  if (!/^\d{2}\/\d{2}$/.test(fecha)) {
    resultado.style.color = "red";
    resultado.innerHTML = "Fecha inválida (MM/AA).";
    return;
  }

  if (!/^\d{3}$/.test(cvv)) {
    resultado.style.color = "red";
    resultado.innerHTML = "CVV inválido.";
    return;
  }

  // Algoritmo de Luhn
  let suma = 0;
  let doble = false;
  for (let i = numero.length - 1; i >= 0; i--) {
    let digito = parseInt(numero.charAt(i));
    if (isNaN(digito)) {
      resultado.style.color = "red";
      resultado.innerHTML = "La tarjeta solo debe contener números.";
      return;
    }

    if (doble) {
      digito *= 2;
      if (digito > 9) {
        digito -= 9;
      }
    }

    suma += digito;
    doble = !doble;
  }

  if (suma % 10 === 0) {
    resultado.style.color = "green";
    resultado.innerHTML = "✔ Pago aceptado.";

    // Aplicar la compra al usuario
    if (productoSeleccionado) {
      if (productoSeleccionado.tipo === 'VIP') {
        const unMesEnMs = 30 * 24 * 60 * 60 * 1000;
        const fechaVencimiento = new Date().getTime() + unMesEnMs;
        localStorage.setItem(keyVip, fechaVencimiento);
        esVip = true;
      } else {
        tokens += productoSeleccionado.tipo;
        localStorage.setItem(keyTokens, tokens);
      }

      actualizarUI();
      alert(`✅ ¡Pago procesado con éxito! Compra realizada: ${productoSeleccionado.nombre}`);
      cerrarModal("cart-modal");
    }
  } else {
    resultado.style.color = "red";
    resultado.innerHTML = "✘ Tarjeta inválida.";
  }
}

// 7. Cierre de Sesión
function cerrarSesion() {
  localStorage.removeItem("usuario");
  localStorage.removeItem("rol");
  window.location.href = "index.html";
}