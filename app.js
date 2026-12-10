// ============ PRODUCTOS ============
// Cada producto lleva su foto en "img". Si una foto no carga, se muestra un icono de taza.
// Para usar tus propias fotos: sube las imágenes a una carpeta img/ y escribe img: "img/latte.jpg".
const U = id => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&h=420&q=80`;
const products = [
  { id: 1, name: "Café Americano", category: "calientes", price: 45, img: U("photo-1514432324607-a09d9b4aefdd"), desc: "Espresso largo con agua caliente, de sabor limpio y balanceado." },
  { id: 2, name: "Cappuccino Tradicional", category: "calientes", price: 55, img: U("photo-1572442388796-11668a67e53d"), desc: "Espresso, leche vaporizada y una capa generosa de espuma." },
  { id: 3, name: "Latte de Vainilla", category: "calientes", price: 60, img: U("photo-1561882468-9110e03e0f78"), desc: "Espresso suave con leche cremosa y un toque de vainilla." },
  { id: 4, name: "Espresso Doble", category: "calientes", price: 40, img: U("photo-1510591509098-f4fdc6d0ff04"), desc: "Dos tiros de café mexicano de especialidad, intenso y aromático." },
  { id: 5, name: "Mocha Blanco", category: "calientes", price: 65, img: U("photo-1541167760496-1628856ab772"), desc: "Espresso con chocolate blanco cremoso y leche al vapor." },
  { id: 6, name: "Cold Brew Artesanal", category: "frias", price: 60, img: U("photo-1517701604599-bb29b565090c"), desc: "Café infusionado en frío durante 18 horas, suave y sin amargor." },
  { id: 7, name: "Iced Caramel Macchiato", category: "frias", price: 68, img: U("photo-1461023058943-07fcbe16d735"), desc: "Espresso helado con jarabe de caramelo y leche fría." },
  { id: 8, name: "Frappé de Chocolate", category: "frias", price: 70, img: U("photo-1572490122747-3968b75cc699"), desc: "Bebida batida con hielo, cacao y crema batida." },
  { id: 9, name: "Smoothie de Frutos Rojos", category: "frias", price: 65, img: U("photo-1553530666-ba11a7da3888"), desc: "Mezcla natural de fresa, zarzamora y yogurt." },
  { id: 10, name: "Té Matcha Helado", category: "frias", price: 62, img: U("photo-1536256263959-770b48d82b0a"), desc: "Té verde matcha con leche de almendra y hielo." },
  { id: 11, name: "Croissant de Mantequilla", category: "reposteria", price: 38, img: U("photo-1555507036-ab1f4038808a"), desc: "Masa hojaldrada dorada y crujiente, horneada cada mañana." },
  { id: 12, name: "Muffin de Arándanos", category: "reposteria", price: 42, img: U("photo-1607958996333-41aef7caefaa"), desc: "Esponjoso panecillo horneado con arándanos." },
  { id: 13, name: "Cheesecake de Fresa", category: "reposteria", price: 58, img: U("photo-1533134242443-d4fd215305ad"), desc: "Pastel de queso cremoso con mermelada artesanal de fresa." },
  { id: 14, name: "Brownie de Nuez", category: "reposteria", price: 45, img: U("photo-1606313564200-e75d5e30476c"), desc: "Pastel denso de chocolate oscuro con trozos de nuez." },
  { id: 15, name: "Dona Glaseada", category: "reposteria", price: 30, img: U("photo-1551024709-8f23befc6f87"), desc: "Dona suave cubierta con una fina capa de glaseado." },
  { id: 16, name: "Panini de Pavo y Queso", category: "salados", price: 85, img: U("photo-1528735602780-2552fd46c7af"), desc: "Pechuga de pavo, queso gouda y aderezo artesanal, al grill." },
  { id: 17, name: "Bagel de Salmón", category: "salados", price: 95, img: U("photo-1510693206972-df098062cb71"), desc: "Bagel tostado con queso crema, salmón ahumado y alcaparras." },
  { id: 18, name: "Sándwich Caprese", category: "salados", price: 80, img: U("photo-1509722747041-616f39b57569"), desc: "Pan ciabatta con mozzarella fresca, jitomate y pesto de albahaca." }
];

// ============ ESTADO ============
// El carrito ahora agrupa por cantidad: [{id, qty}]
let cart = [];
try { cart = JSON.parse(localStorage.getItem('kaue_cart_v2')) || []; } catch (e) { cart = []; }
let currentUser = null;
try { currentUser = JSON.parse(localStorage.getItem('kaue_user')); } catch (e) { currentUser = null; }
let activeTimerInterval = null;

const $ = id => document.getElementById(id);
const money = n => `$${n.toFixed(2)} MXN`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const byId = id => products.find(p => p.id === id);
window.imgFail = img => { img.parentNode.classList.add('no-img'); img.remove(); };

// ============ 1. TARJETAS Y MENÚ ============
function cardHTML(p) {
  const img = p.img ? `<img src="${p.img}" alt="${esc(p.name)}" loading="lazy" referrerpolicy="no-referrer" onerror="imgFail(this)">` : '';
  return `
    <div class="card-media cat-${p.category}">${img}</div>
    <div class="product-info">
      <h3>${esc(p.name)}</h3>
      <div class="product-price">${money(p.price)}</div>
      <button class="btn-primary full-width" onclick="openProductModal(${p.id})">Ver detalle</button>
    </div>`;
}

function renderGrid(container, list) {
  container.innerHTML = "";
  list.forEach(p => {
    const card = document.createElement('div');
    card.className = "product-card";
    card.innerHTML = cardHTML(p);
    container.appendChild(card);
  });
}

function renderProducts(cat = "todos") {
  renderGrid($('productsGrid'), cat === "todos" ? products : products.filter(p => p.category === cat));
}

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', e => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    e.currentTarget.classList.add('active');
    renderProducts(e.currentTarget.dataset.category);
  });
});

// ============ 2. NAVEGACIÓN ENTRE INICIO Y MENÚ ============
let pedidosTimer = null;
function route() {
  let hash = location.hash.replace('#', '') || 'inicio';
  if (hash === 'pedidos' && !(currentUser && currentUser.role === 'empleado')) hash = 'inicio';
  $('homeView').classList.toggle('hidden', hash === 'menu' || hash === 'pedidos');
  $('menuView').classList.toggle('hidden', hash !== 'menu');
  $('pedidosView').classList.toggle('hidden', hash !== 'pedidos');
  document.querySelectorAll('[data-nav]').forEach(a => a.classList.toggle('active', a.dataset.nav === hash));
  clearInterval(pedidosTimer);
  if (hash === 'pedidos') { cargarPedidos(); pedidosTimer = setInterval(cargarPedidos, 20000); }
  if (hash === 'nosotros') $('nosotros').scrollIntoView(); else window.scrollTo({ top: 0 });
}
window.addEventListener('hashchange', route);

// ============ 3. MODAL DE PRODUCTO ============
window.openProductModal = function (id) {
  const p = byId(id);
  if (!p) return;
  const img = p.img ? `<img src="${p.img}" alt="${esc(p.name)}" onerror="imgFail(this)">` : '';
  $('productModalBody').innerHTML = `
    <div class="modal-img cat-${p.category}">${img}</div>
    <h2>${esc(p.name)}</h2>
    <p>${esc(p.desc)}</p>
    <h3>${money(p.price)}</h3>
    <button class="btn-primary full-width" onclick="addToCart(${p.id})">Agregar al carrito</button>`;
  $('productModal').classList.remove('hidden');
};
$('closeProductModal').addEventListener('click', () => $('productModal').classList.add('hidden'));

// Cerrar modales al hacer clic fuera
document.querySelectorAll('.modal').forEach(m => m.addEventListener('click', e => { if (e.target === m) m.classList.add('hidden'); }));

// ============ 4. CARRITO ============
window.addToCart = function (id) {
  const line = cart.find(l => l.id === id);
  if (line) line.qty++; else cart.push({ id, qty: 1 });
  saveCartState();
  updateCartUI();
  $('productModal').classList.add('hidden');
};

window.changeQty = function (id, delta) {
  const line = cart.find(l => l.id === id);
  if (!line) return;
  line.qty += delta;
  if (line.qty <= 0) cart = cart.filter(l => l.id !== id);
  saveCartState();
  updateCartUI();
};

function saveCartState() { localStorage.setItem('kaue_cart_v2', JSON.stringify(cart)); }

function cartTotals() {
  return cart.reduce((acc, l) => { const p = byId(l.id); if (p) { acc.count += l.qty; acc.total += p.price * l.qty; } return acc; }, { count: 0, total: 0 });
}

function updateCartUI() {
  cart = cart.filter(l => byId(l.id));
  const { count, total } = cartTotals();
  $('cartCount').textContent = count;
  const list = $('cartItemsList');
  list.innerHTML = cart.length ? "" : `<p class="cart-empty">Tu carrito está vacío. Agrega algo del menú ☕</p>`;
  cart.forEach(l => {
    const p = byId(l.id);
    const row = document.createElement('div');
    row.className = "cart-row";
    row.innerHTML = `
      <div class="name">${esc(p.name)}<small>${money(p.price)} c/u</small></div>
      <div class="qty">
        <button onclick="changeQty(${p.id}, -1)" aria-label="Quitar uno">−</button>
        <span>${l.qty}</span>
        <button onclick="changeQty(${p.id}, 1)" aria-label="Agregar uno">+</button>
      </div>
      <strong>${money(p.price * l.qty)}</strong>`;
    list.appendChild(row);
  });
  $('cartTotal').textContent = money(total);
}

$('cartBtn').addEventListener('click', () => abrirCarrito(false));
$('closeCartModal').addEventListener('click', () => $('cartModal').classList.add('hidden'));

// ============ 5. SESIÓN (Supabase, o modo local si no hay claves) ============
// Pega aquí los datos de tu proyecto: Supabase > Project Settings > API
const SUPABASE_URL = "";       // ejemplo: "https://abcdxyz.supabase.co"
const SUPABASE_ANON_KEY = "";  // clave "anon public" (NO la service_role)
const sb = (window.supabase && SUPABASE_URL && SUPABASE_ANON_KEY) ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;

function authMsg(text, ok = false) {
  const m = $('authMsg');
  m.textContent = text || '';
  m.classList.toggle('hidden', !text);
  m.classList.toggle('ok', ok);
}

$('loginBtn').addEventListener('click', () => { authMsg(''); $('authModal').classList.remove('hidden'); });
$('closeAuthModal').addEventListener('click', () => $('authModal').classList.add('hidden'));
$('tabLogin').addEventListener('click', () => {
  authMsg(''); $('tabLogin').classList.add('active'); $('tabRegister').classList.remove('active');
  $('loginForm').classList.remove('hidden'); $('registerForm').classList.add('hidden');
});
$('tabRegister').addEventListener('click', () => {
  authMsg(''); $('tabRegister').classList.add('active'); $('tabLogin').classList.remove('active');
  $('registerForm').classList.remove('hidden'); $('loginForm').classList.add('hidden');
});

// Carga el rol (cliente / empleado) desde la tabla perfiles
async function cargarSesion(user) {
  const { data } = await sb.from('perfiles').select('nombre_completo, rol').eq('id', user.id).maybeSingle();
  currentUser = {
    id: user.id, email: user.email,
    name: (data && data.nombre_completo) || (user.user_metadata && user.user_metadata.full_name) || 'Cliente',
    role: (data && data.rol) || 'cliente'
  };
  onUserLoggedIn();
}

$('registerForm').addEventListener('submit', async e => {
  e.preventDefault(); authMsg('');
  const name = $('regName').value.trim(), email = $('regEmail').value.trim(), pass = $('regPassword').value;
  if (sb) {
    const { data, error } = await sb.auth.signUp({ email, password: pass, options: { data: { full_name: name } } });
    if (error) return authMsg(error.message);
    if (!data.session) return authMsg('Cuenta creada. Revisa tu correo para confirmarla y después inicia sesión.', true);
    await cargarSesion(data.user);
  } else {
    currentUser = { name, email, role: 'cliente' };
    localStorage.setItem('kaue_user', JSON.stringify(currentUser));
    onUserLoggedIn();
  }
});

$('loginForm').addEventListener('submit', async e => {
  e.preventDefault(); authMsg('');
  const email = $('loginEmail').value.trim(), pass = $('loginPassword').value;
  if (sb) {
    const { data, error } = await sb.auth.signInWithPassword({ email, password: pass });
    if (error) return authMsg(/invalid login/i.test(error.message) ? 'Correo o contraseña incorrectos.' : error.message);
    await cargarSesion(data.user);
  } else {
    currentUser = { name: "Cliente Kaué", email, role: 'cliente' };
    localStorage.setItem('kaue_user', JSON.stringify(currentUser));
    onUserLoggedIn();
  }
});

$('logoutBtn').addEventListener('click', async () => {
  if (sb) await sb.auth.signOut();
  currentUser = null;
  localStorage.removeItem('kaue_user');
  $('userGreeting').classList.add('hidden');
  $('logoutBtn').classList.add('hidden');
  $('loginBtn').classList.remove('hidden');
  $('navPedidos').classList.add('hidden');
  if (location.hash === '#pedidos') location.hash = '#inicio'; else route();
});

function onUserLoggedIn() {
  $('authModal').classList.add('hidden');
  $('loginBtn').classList.add('hidden');
  $('logoutBtn').classList.remove('hidden');
  const g = $('userGreeting');
  g.classList.remove('hidden');
  g.innerHTML = `Hola, ${esc(currentUser.name)}` + (currentUser.role === 'empleado' ? '<span class="role-tag">Empleado</span>' : '');
  $('navPedidos').classList.toggle('hidden', currentUser.role !== 'empleado');
  if (location.hash === '#pedidos') route();
}

async function initAuth() {
  if (!sb) { if (currentUser) { currentUser.role = currentUser.role || 'cliente'; onUserLoggedIn(); } return; }
  currentUser = null; localStorage.removeItem('kaue_user');
  const { data } = await sb.auth.getSession();
  if (data.session) await cargarSesion(data.session.user);
}

// ============ PANEL DE PEDIDOS (solo empleados) ============
const ESTADOS = [['pendiente', 'Pendiente'], ['preparando', 'En preparación'], ['listo', 'Listo'], ['entregado', 'Entregado']];

async function cargarPedidos() {
  const list = $('pedidosList');
  if (!sb || !currentUser || currentUser.role !== 'empleado') return;
  let q = sb.from('ventas').select('id, usuario_id, productos, total, fecha, estado').order('fecha', { ascending: false }).limit(100);
  const filtro = $('pedidosFiltro').value;
  if (filtro !== 'todos') q = q.eq('estado', filtro);
  const { data, error } = await q;
  if (error) { list.innerHTML = `<p class="pedidos-empty">No se pudieron cargar los pedidos: ${esc(error.message)}</p>`; return; }
  if (!data.length) { list.innerHTML = `<p class="pedidos-empty">No hay pedidos en este estado.</p>`; return; }

  const ids = [...new Set(data.map(v => v.usuario_id).filter(Boolean))];
  const nombres = {};
  if (ids.length) {
    const { data: ps } = await sb.from('perfiles').select('id, nombre_completo').in('id', ids);
    (ps || []).forEach(p => { nombres[p.id] = p.nombre_completo; });
  }
  pedidosCache = {};
  data.forEach(v => { pedidosCache[v.id] = { v, nombre: nombres[v.usuario_id] || 'Cliente' }; });
  list.innerHTML = data.map(v => {
    const items = (Array.isArray(v.productos) ? v.productos : []).map(i => `<li><span>${Number(i.cantidad) || 1} × ${esc(i.nombre || '')}</span><span>${money((Number(i.precio) || 0) * (Number(i.cantidad) || 1))}</span></li>`).join('');
    const opts = ESTADOS.map(([val, txt]) => `<option value="${val}"${val === v.estado ? ' selected' : ''}>${txt}</option>`).join('');
    return `
      <div class="pedido-card st-${esc(v.estado)}">
        <div class="pedido-head"><strong>KC-${String(v.id).padStart(6, '0')}</strong><span class="pedido-meta">${new Date(v.fecha).toLocaleString('es-MX')}</span></div>
        <div class="pedido-meta"><i class="fa-solid fa-user"></i> ${esc(nombres[v.usuario_id] || 'Cliente')}</div>
        <ul class="pedido-items">${items}</ul>
        <div class="pedido-foot"><strong>${money(Number(v.total))}</strong>
          <span class="pedido-acciones"><button class="btn-print" type="button" onclick="imprimirComanda(${v.id})" aria-label="Imprimir pedido"><i class="fa-solid fa-print"></i></button><select onchange="cambiarEstado(${v.id}, this.value)" aria-label="Estado del pedido">${opts}</select></span></div>
      </div>`;
  }).join('');
}

window.cambiarEstado = async (id, estado) => {
  const { error } = await sb.from('ventas').update({ estado }).eq('id', id);
  if (error) alert("No se pudo actualizar el pedido: " + error.message);
  cargarPedidos();
};
$('pedidosFiltro').addEventListener('change', cargarPedidos);
$('pedidosRefresh').addEventListener('click', cargarPedidos);

// ============ 6. PEDIDO Y TICKET PDF ============
$('checkoutBtn').addEventListener('click', async () => {
  if (cart.length === 0) { alert("El carrito está vacío"); return; }
  if (!currentUser) {
    alert("Por favor inicia sesión para realizar tu pedido.");
    $('cartModal').classList.add('hidden');
    $('authModal').classList.remove('hidden');
    return;
  }
  const btn = $('checkoutBtn');
  btn.disabled = true;

  const { total } = cartTotals();
  const tax = total - total / 1.16; // los precios ya incluyen IVA
  let folio = "KC-" + Math.floor(100000 + Math.random() * 900000);

  // Guardar el pedido en Supabase (tabla ventas)
  if (sb && currentUser.id) {
    const productos = cart.map(l => { const p = byId(l.id); return { id: p.id, nombre: p.name, cantidad: l.qty, precio: p.price }; });
    const { data, error } = await sb.from('ventas').insert({ usuario_id: currentUser.id, productos, total }).select('id').single();
    if (error) { btn.disabled = false; alert("No se pudo registrar tu pedido: " + error.message); return; }
    folio = "KC-" + String(data.id).padStart(6, '0');
  }

  $('pdfFolio').textContent = folio;
  $('pdfDate').textContent = new Date().toLocaleString('es-MX');
  $('pdfClientName').textContent = currentUser.name;
  $('pdfClientEmail').textContent = currentUser.email;
  $('pdfTableBody').innerHTML = cart.map(l => {
    const p = byId(l.id);
    return `<tr><td>${l.qty}</td><td>${esc(p.name)}</td><td class="text-right">$${p.price.toFixed(2)}</td><td class="text-right">$${(p.price * l.qty).toFixed(2)}</td></tr>`;
  }).join("");
  $('pdfSubtotal').textContent = money(total - tax);
  $('pdfTax').textContent = money(tax);
  $('pdfTotalAmount').textContent = money(total);

  const opt = {
    margin: 10,
    filename: `Ticket_Kaue_Coffee_${folio}.pdf`,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, scrollX: 0, scrollY: 0, backgroundColor: '#ffffff' },
    jsPDF: { unit: 'mm', format: 'a5', orientation: 'portrait' }
  };

  // El ticket se dibuja en blanco si está fuera de pantalla: se usa una copia visible mientras se genera.
  const stage = document.createElement('div');
  stage.className = 'pdf-stage';
  const clone = $('pdfInvoiceTemplate').cloneNode(true);
  clone.removeAttribute('id');
  stage.appendChild(clone);
  document.body.appendChild(stage);

  const limpiar = () => { stage.remove(); btn.disabled = false; };
  setTimeout(() => {
    html2pdf().set(opt).from(clone).outputPdf('blob').then(blob => {
      limpiar();
      ultimoTicket = { blob, folio, nombre: opt.filename };
      descargarBlob(blob, opt.filename);
      cart = [];
      saveCartState();
      updateCartUI();
      $('cartModal').classList.add('hidden');
      localStorage.setItem('kaue_order_endtime', Date.now() + 15 * 60 * 1000);
      iniciarNotificacionPedido();
      mostrarTicketListo();
    }).catch(err => {
      limpiar();
      console.error(err);
      alert("Tu pedido se guardó, pero no se pudo generar el ticket. Intenta de nuevo.");
    });
  }, 250);
});

// ============ PEDIDO POR VOZ Y POR TEXTO ============
// El mismo analizador sirve para el micrófono, el cuadro de texto y el chatbot.
const normTxt = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

// Cómo puede llamarle la gente (o entenderle el micrófono) a cada producto. Sin acentos.
const ALIAS = {
  1: ['cafe americano', 'americano', 'cafe', 'cafecito'],
  2: ['cappuccino', 'capuchino', 'capuccino', 'cappucino', 'capucino', 'cappuchino'],
  3: ['latte de vainilla', 'cafe latte', 'latte', 'late'],
  4: ['espresso doble', 'cafe expreso', 'espresso', 'expreso', 'expresso', 'espreso'],
  5: ['mocha blanco', 'mocha', 'moca', 'mokka'],
  6: ['cold brew artesanal', 'cold brew', 'coldbrew', 'cold bru', 'cafe frio', 'cafe helado'],
  7: ['iced caramel macchiato', 'caramel macchiato', 'iced caramel', 'caramelo helado', 'macchiato', 'maquiato', 'maquiado'],
  8: ['frappe de chocolate', 'frappe', 'frape', 'frappuccino', 'frapuchino'],
  9: ['smoothie de frutos rojos', 'batido de frutos rojos', 'frutos rojos', 'smoothie', 'esmuti', 'esmusi'],
  10: ['te matcha helado', 'te matcha', 'matcha', 'macha'],
  11: ['croissant de mantequilla', 'croissant', 'croisant', 'croasan', 'cruasan', 'crusan', 'croisan', 'crosan', 'cuernito'],
  12: ['muffin de arandanos', 'panque de arandanos', 'muffin', 'mufin', 'maffin', 'mofin'],
  13: ['cheesecake de fresa', 'cheesecake', 'cheescake', 'cheese cake', 'chisqueik', 'chiskeik', 'chizcake', 'pastel de queso', 'pay de queso'],
  14: ['brownie de nuez', 'brownie', 'brauni', 'brouni', 'brownis'],
  15: ['dona glaseada', 'dona', 'donut', 'rosquilla'],
  16: ['panini de pavo y queso', 'sandwich de pavo', 'pavo y queso', 'panini', 'panino'],
  17: ['bagel de salmon', 'bagel', 'beigel', 'beigl', 'bagle', 'salmon'],
  18: ['sandwich caprese', 'sandwich de caprese', 'caprese', 'capresse', 'ciabatta']
};
const PALABRAS_NUM = { un: 1, uno: 1, una: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6, siete: 7, ocho: 8, nueve: 9, diez: 10, once: 11, doce: 12, quince: 15, veinte: 20 };
const VERBOS_PEDIDO = ['quiero', 'quisiera', 'ponme', 'dame', 'agrega', 'agregame', 'anade', 'anademe', 'pido', 'pedir', 'pediria', 'ordenar', 'mandame', 'traeme', 'me das', 'me pones', 'me regalas', 'necesito', 'llevo', 'llevar', 'compro', 'comprar', 'apartame'];
const PALABRAS_PREGUNTA = ['cuanto', 'cuesta', 'precio', 'que lleva', 'que tiene', 'tienen', 'hay ', 'ingredientes', 'que es', 'como '];
const STOP = new Set(['quiero', 'quisiera', 'dame', 'ponme', 'agrega', 'agregame', 'anade', 'pedir', 'pedido', 'pediria', 'ordenar', 'favor', 'gracias', 'tambien', 'necesito', 'comprar', 'llevar', 'carrito', 'ademas', 'bebida', 'bebidas', 'postre', 'postres', 'buenas', 'buenos', 'tardes', 'noches', 'hola', 'porfavor', 'mandame', 'traeme', 'regalas', 'pones', 'cuesta', 'cuanto', 'precio', 'tienen', 'tiene', 'ayuda']);
const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const ALIAS_RE = [];
const FUZZY = [];
Object.entries(ALIAS).forEach(([id, lista]) => lista.forEach(a => {
  ALIAS_RE.push({ id: Number(id), len: a.length, re: new RegExp('\\b' + escRe(a) + '(?:s|es)?\\b', 'g') });
  if (!a.includes(' ') && a.length >= 5) FUZZY.push({ id: Number(id), alias: a });
}));

function lev(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}

// Texto -> cadena simple donde las cantidades quedan como dígitos ("dos" -> "2")
function normalizarPedido(text) {
  let t = normTxt(text).replace(/[^a-z0-9\s]/g, ' ').replace(/(\d)([a-z])/g, '$1 $2').replace(/([a-z])(\d)/g, '$1 $2');
  t = t.replace(/\bcafes\b/g, 'cafe')
    .replace(/\bmedia docena\b/g, ' 6 ')
    .replace(/\b(?:una |un )?docena\b/g, ' 12 ')
    .replace(/\b(?:un )?par de\b/g, ' 2 ');
  t = t.replace(/\b[a-z]+\b/g, w => Object.prototype.hasOwnProperty.call(PALABRAS_NUM, w) ? ' ' + PALABRAS_NUM[w] + ' ' : w);
  return t.replace(/\s+/g, ' ').trim();
}

// Devuelve { items: [{ p, qty, explicit }] }  (explicit = la persona dijo la cantidad)
function parseOrder(text) {
  const t = normalizarPedido(text);
  const cand = [];
  ALIAS_RE.forEach(({ id, len, re }) => {
    re.lastIndex = 0; let m;
    while ((m = re.exec(t))) cand.push({ id, len, start: m.index, end: m.index + m[0].length });
  });
  cand.sort((a, b) => b.len - a.len || a.start - b.start);   // gana el nombre más largo
  const picked = [];
  const libre = c => picked.every(p => c.end <= p.start || c.start >= p.end);
  cand.forEach(c => { if (libre(c)) picked.push(c); });

  // Palabras mal escuchadas o mal escritas (ej. "cruasanes", "capuchinos", "americana")
  const reW = /[a-z]{5,}/g; let m;
  while ((m = reW.exec(t))) {
    const c = { start: m.index, end: m.index + m[0].length };
    if (STOP.has(m[0]) || !libre(c)) continue;
    let best = null, bd = 99;
    FUZZY.forEach(f => { const d = lev(m[0], f.alias); if (d < bd) { bd = d; best = f; } });
    if (best && bd <= (m[0].length <= 6 ? 1 : 2)) picked.push({ ...c, id: best.id });
  }

  picked.sort((a, b) => a.start - b.start);
  let prevEnd = 0; const items = [];
  picked.forEach(c => {
    const nums = t.slice(prevEnd, c.start).match(/\d+/g);   // la cantidad es el último número antes del producto
    const explicit = !!nums;
    const qty = Math.max(1, Math.min(explicit ? parseInt(nums[nums.length - 1], 10) : 1, 20));
    prevEnd = c.end;
    const ya = items.find(i => i.p.id === c.id);
    if (ya) { ya.qty = Math.min(ya.qty + qty, 20); ya.explicit = ya.explicit || explicit; }
    else items.push({ p: byId(c.id), qty, explicit });
  });
  return { items };
}
// --- fin del analizador ---

function addQty(id, qty) {
  const line = cart.find(l => l.id === id);
  if (line) line.qty = Math.min(line.qty + qty, 99); else cart.push({ id, qty });
  saveCartState();
  updateCartUI();
}

function abrirCarrito(porPedidoRapido) {
  const hint = $('cartHint');
  hint.classList.toggle('hidden', !porPedidoRapido);
  hint.textContent = currentUser
    ? 'Revisa tu pedido y presiona el botón para comprar y descargar tu ticket.'
    : 'Revisa tu pedido. Para comprar necesitas iniciar sesión.';
  $('cartModal').classList.remove('hidden');
}

// Agrega los productos al carrito, abre el carrito y devuelve un resumen en texto
function agregarPedido(items) {
  items.forEach(({ p, qty }) => addQty(p.id, qty));
  abrirCarrito(true);
  return items.map(i => `${i.qty} × ${i.p.name}`).join(', ');
}

function setVoice(msg, tipo) {
  const s = $('voiceStatus');
  s.textContent = msg;
  s.className = 'voice-status' + (tipo ? ' ' + tipo : '');
}

function procesarPedido(texto) {
  const { items } = parseOrder(texto);
  if (!items.length) {
    setVoice('No encontré productos del menú en lo que dijiste. Prueba con: «quiero dos cappuccinos y un croissant».', 'error');
    return false;
  }
  setVoice(`Agregué a tu carrito: ${agregarPedido(items)}.`, 'ok');
  return true;
}

// ---- Micrófono (Web Speech API: Chrome, Edge y Safari) ----
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let recog = null, escuchando = false;

function iniciarVoz() {
  if (!SR) {
    setVoice('Tu navegador no permite dictado por voz (usa Chrome o Edge). Puedes escribir tu pedido en el cuadro de abajo.', 'error');
    $('voiceText').focus();
    return;
  }
  const finales = [];
  let huboError = false;
  recog = new SR();
  recog.lang = 'es-MX';
  recog.interimResults = true;
  recog.continuous = false;
  recog.maxAlternatives = 4;

  recog.onstart = () => {
    escuchando = true;
    $('voiceBtn').classList.add('listening');
    $('voiceTranscript').textContent = '';
    setVoice('Escuchando… di tu pedido, por ejemplo: «dos croissants y un latte».');
  };
  recog.onresult = e => {
    let parcial = '';
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const r = e.results[i];
      if (r.isFinal) finales.push(Array.from(r).map(a => a.transcript)); else parcial += r[0].transcript;
    }
    $('voiceTranscript').textContent = '“' + (finales.map(a => a[0]).join(' ') + ' ' + parcial).trim() + '”';
  };
  recog.onerror = e => {
    huboError = true;
    const msg = {
      'not-allowed': 'No tengo permiso para usar el micrófono. Actívalo en el candado de la barra de direcciones y vuelve a intentarlo.',
      'service-not-allowed': 'El navegador bloqueó el reconocimiento de voz. Revisa el permiso del micrófono.',
      'no-speech': 'No te escuché. Toca el micrófono e inténtalo otra vez.',
      'audio-capture': 'No encontré ningún micrófono conectado.',
      'network': 'El dictado por voz necesita conexión a internet.'
    }[e.error] || 'No se pudo usar el micrófono (' + e.error + '). Puedes escribir tu pedido abajo.';
    setVoice(msg, 'error');
  };
  recog.onend = () => {
    escuchando = false;
    $('voiceBtn').classList.remove('listening');
    if (!finales.length) { if (!huboError) setVoice('No te escuché. Toca el micrófono e inténtalo otra vez.', 'error'); return; }
    // De las alternativas que entregó el micrófono, se usa la que mejor reconoce productos
    const mejor = finales.map(alts => alts.reduce((b, a) => parseOrder(a).items.length > parseOrder(b).items.length ? a : b, alts[0])).join(' ');
    $('voiceTranscript').textContent = '“' + mejor + '”';
    procesarPedido(mejor);
  };
  try { recog.start(); } catch (err) { setVoice('No se pudo iniciar el micrófono. Intenta de nuevo.', 'error'); }
}

$('voiceBtn').addEventListener('click', () => { if (escuchando && recog) recog.stop(); else iniciarVoz(); });
$('voiceForm').addEventListener('submit', e => {
  e.preventDefault();
  const texto = $('voiceText').value.trim();
  if (!texto) return;
  $('voiceTranscript').textContent = '“' + texto + '”';
  if (procesarPedido(texto)) $('voiceText').value = '';
});

// ============ IMPRESIÓN (impresora Wi-Fi conectada a internet) ============
// IMPRESION_REMOTA = true: al comprar, el ticket se envía por internet a la impresora del local (/api/imprimir).
const IMPRESION_REMOTA = true;
let ultimoTicket = null;
let pedidosCache = {};

function descargarBlob(blob, nombre) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = nombre;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

const blobABase64 = blob => new Promise((ok, fail) => {
  const r = new FileReader();
  r.onload = () => ok(String(r.result).split(',')[1]);
  r.onerror = fail;
  r.readAsDataURL(blob);
});

function setImpresion(msg, tipo) {
  const s = $('printStatus');
  s.textContent = msg;
  s.className = 'voice-status' + (tipo ? ' ' + tipo : '');
}

// Imprime un PDF con la impresora del equipo (abre el cuadro de impresión)
function imprimirBlobPDF(blob) {
  const url = URL.createObjectURL(blob);
  const f = document.createElement('iframe');
  f.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;';
  f.onload = () => {
    try { f.contentWindow.focus(); f.contentWindow.print(); } catch (e) { window.open(url, '_blank'); }
    setTimeout(() => { f.remove(); URL.revokeObjectURL(url); }, 60000);
  };
  f.src = url;
  document.body.appendChild(f);
}

// Imprime una página HTML con la impresora del equipo
function imprimirHTML(html) {
  const f = document.createElement('iframe');
  f.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;';
  f.onload = () => {
    try { f.contentWindow.focus(); f.contentWindow.print(); } catch (e) { alert('No se pudo abrir la impresión.'); }
    setTimeout(() => f.remove(), 30000);
  };
  f.srcdoc = html;
  document.body.appendChild(f);
}

// Envía el PDF por internet a la impresora del local
async function enviarAImpresora(ticket) {
  setImpresion('Enviando el ticket a la impresora por internet…');
  try {
    const headers = { 'Content-Type': 'application/json' };
    if (sb) {
      const { data } = await sb.auth.getSession();
      if (data.session) headers.Authorization = 'Bearer ' + data.session.access_token;
    }
    const r = await fetch('/api/imprimir', { method: 'POST', headers, body: JSON.stringify({ pdf: await blobABase64(ticket.blob), folio: ticket.folio }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.error || 'No se pudo enviar el ticket a la impresora.');
    setImpresion('Ticket enviado a la impresora ✓', 'ok');
  } catch (err) {
    const m = /fetch|network/i.test(err.message) ? 'No hay conexión con el servidor de impresión.' : err.message;
    setImpresion(m + ' Puedes usar «Imprimir en este equipo».', 'error');
  }
}

function mostrarTicketListo() {
  $('ticketFolio').textContent = ultimoTicket.folio;
  setImpresion('');
  $('ticketModal').classList.remove('hidden');
  if (IMPRESION_REMOTA) enviarAImpresora(ultimoTicket);
  else setImpresion('Puedes imprimir tu ticket con el botón de abajo.');
}

$('ticketPrintBtn').addEventListener('click', () => ultimoTicket && imprimirBlobPDF(ultimoTicket.blob));
$('ticketRemoteBtn').addEventListener('click', () => ultimoTicket && enviarAImpresora(ultimoTicket));
$('ticketDownloadBtn').addEventListener('click', () => ultimoTicket && descargarBlob(ultimoTicket.blob, ultimoTicket.nombre));
$('closeTicketModal').addEventListener('click', () => $('ticketModal').classList.add('hidden'));

// Comanda de un pedido (panel de empleados)
function htmlComanda(v, nombre) {
  const filas = (Array.isArray(v.productos) ? v.productos : []).map(i =>
    `<tr><td>${Number(i.cantidad) || 1}</td><td>${esc(i.nombre || '')}</td><td style="text-align:right">${money((Number(i.precio) || 0) * (Number(i.cantidad) || 1))}</td></tr>`).join('');
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Pedido</title>
<style>@page{margin:12mm}body{font-family:Arial,sans-serif;font-size:13px;color:#222}h1{font-size:20px;margin:0}h2{font-size:15px;margin:2px 0 10px}table{width:100%;border-collapse:collapse;margin-top:10px}th,td{padding:6px 4px;border-bottom:1px solid #ccc;text-align:left}.t{font-size:16px;text-align:right;margin-top:12px}</style></head>
<body><h1>KAUÉ COFFEE</h1><h2>Pedido KC-${String(v.id).padStart(6, '0')}</h2>
<p>Cliente: ${esc(nombre)}<br>Fecha: ${new Date(v.fecha).toLocaleString('es-MX')}<br>Estado: ${esc(v.estado)}</p>
<table><thead><tr><th>Cant.</th><th>Producto</th><th style="text-align:right">Importe</th></tr></thead><tbody>${filas}</tbody></table>
<p class="t"><strong>Total: ${money(Number(v.total))}</strong></p></body></html>`;
}
window.imprimirComanda = id => { const c = pedidosCache[id]; if (c) imprimirHTML(htmlComanda(c.v, c.nombre)); };

// ============ 7. CHATBOT ============
$('chatbotBtn').addEventListener('click', () => $('chatbotWindow').classList.toggle('hidden'));
$('closeChatbotBtn').addEventListener('click', () => $('chatbotWindow').classList.add('hidden'));
$('sendChatbotBtn').addEventListener('click', () => sendBotMessage($('chatbotInput').value));
$('chatbotInput').addEventListener('keydown', e => { if (e.key === 'Enter') sendBotMessage($('chatbotInput').value); });
$('chatbotChips').addEventListener('click', e => { if (e.target.dataset.q) sendBotMessage(e.target.dataset.q); });

const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const has = (q, words) => words.some(w => q.includes(w));
const pick = list => list[Math.floor(Math.random() * list.length)];
const CAT_NAMES = { calientes: "cafés calientes", frias: "bebidas frías", reposteria: "repostería", salados: "bocadillos salados" };

function botReply(text) {
  const q = norm(text);

  // Pedidos: "quiero 2 croissants y un latte" -> se agregan al carrito y se abre el carrito
  const { items } = parseOrder(text);
  const esPregunta = has(q, PALABRAS_PREGUNTA) && !has(q, VERBOS_PEDIDO);
  const quierePedir = has(q, VERBOS_PEDIDO) || items.some(i => i.explicit);
  if (items.length && quierePedir && !esPregunta && !has(q, ['recomien', 'sugier'])) {
    return `Listo, agregué ${agregarPedido(items)} a tu carrito. Revisa tu pedido y presiona el botón para comprar.`;
  }
  if (has(q, ['hola', 'buenas', 'buenos dias', 'buenas tardes'])) return "¡Hola! ☕ ¿Quieres ver horarios, el menú o que te recomiende algo?";
  if (has(q, ['horario', 'abren', 'abierto', 'cierran', 'hora']) ) return "Abrimos de lunes a domingo, de 7:00 a 22:00.";
  if (has(q, ['ubicacion', 'donde', 'direccion', 'llegar'])) return "Estamos en Av. Principal #123, Centro Histórico.";
  if (has(q, ['telefono', 'llamar', 'contacto', 'numero'])) return "Puedes llamarnos al (222) 123-4567.";
  if (has(q, ['pago', 'pagar', 'tarjeta', 'efectivo'])) return "Tu pedido se confirma en línea y el pago se realiza en barra al recoger, con el ticket PDF.";
  if (has(q, ['como pido', 'como pedir', 'pedido', 'ordenar', 'comprar', 'carrito'])) return "1) Entra al Menú y agrega productos.\n2) Inicia sesión y confirma tu pedido en el carrito.\n3) Se descarga tu ticket y la campana 🔔 te muestra el tiempo restante.";
  if (has(q, ['tiempo', 'tarda', 'cuanto demora', 'listo'])) return "Un pedido tarda unos 15 minutos. Puedes ver el cronómetro en la campana 🔔.";
  if (has(q, ['barato', 'economico', 'precio bajo'])) {
    const cheap = [...products].sort((a, b) => a.price - b.price).slice(0, 3);
    return "Lo más económico: " + cheap.map(p => `${p.name} (${money(p.price)})`).join(", ") + ".";
  }
  if (has(q, ['recomien', 'sugier', 'antoj', 'que me'])) {
    let cat = null;
    if (has(q, ['frio', 'frias', 'helado'])) cat = 'frias';
    else if (has(q, ['postre', 'dulce', 'pan', 'reposteria'])) cat = 'reposteria';
    else if (has(q, ['salado', 'comer', 'hambre', 'sandwich'])) cat = 'salados';
    else if (has(q, ['caliente', 'cafe'])) cat = 'calientes';
    const p = pick(cat ? products.filter(x => x.category === cat) : products);
    return `Te recomiendo ${p.name}: ${p.desc} (${money(p.price)})`;
  }
  if (has(q, ['menu', 'producto', 'carta', 'que tienen', 'venden'])) return "Tenemos " + products.length + " productos: " + Object.values(CAT_NAMES).join(", ") + ". Entra a la sección Menú para verlos todos.";
  if (has(q, ['gracias'])) return "¡De nada! Aquí estoy si necesitas algo más ☕";
  // Información de un producto por su nombre (después de las demás respuestas)
  if (items.length) {
    const f = items[0].p;
    return `${f.name}: ${f.desc} Cuesta ${money(f.price)}. Para pedirlo escribe, por ejemplo: "quiero 2 ${f.name.toLowerCase()}".`;
  }
  return "No estoy seguro de haber entendido 😅. Prueba con: horarios, menú, ubicación, cómo pedir o \"recomiéndame algo\".";
}

function sendBotMessage(raw) {
  const text = raw.trim();
  if (!text) return;
  const box = $('chatbotMessages');
  box.insertAdjacentHTML('beforeend', `<div class="message user-message">${esc(text)}</div>`);
  $('chatbotInput').value = "";
  box.scrollTop = box.scrollHeight;
  setTimeout(() => {
    box.insertAdjacentHTML('beforeend', `<div class="message bot-message">${esc(botReply(text))}</div>`);
    box.scrollTop = box.scrollHeight;
  }, 450);
}

// ============ 8. NOTIFICACIÓN DE PEDIDO ============
$('notificationBtn').addEventListener('click', () => $('notificationPanel').classList.toggle('hidden'));
$('closeNotificationBtn').addEventListener('click', () => $('notificationPanel').classList.add('hidden'));

function iniciarNotificacionPedido() {
  const orderEndTime = Number(localStorage.getItem('kaue_order_endtime'));
  if (activeTimerInterval) clearInterval(activeTimerInterval);
  if (!orderEndTime) {
    $('notificationBadge').classList.add('hidden');
    $('notificationBody').innerHTML = `<p class="no-order">No tienes ningún pedido activo en este momento.</p>`;
    return;
  }
  $('notificationBadge').classList.remove('hidden');

  function actualizar() {
    const restante = Math.floor((orderEndTime - Date.now()) / 1000);
    if (restante > 0) {
      const m = Math.floor(restante / 60), s = restante % 60;
      $('notificationBody').innerHTML = `
        <div class="order-status-card">
          <span>☕ <strong>¡Tu pedido está en preparación!</strong></span>
          <div class="timer-box">Tiempo estimado: <span>${m}:${s < 10 ? '0' : ''}${s} min</span></div>
          <small style="color:#666;">Te avisaremos cuando tu orden esté lista para recoger en barra.</small>
        </div>`;
    } else {
      clearInterval(activeTimerInterval);
      $('notificationBadge').classList.add('hidden');
      $('notificationBody').innerHTML = `
        <div class="order-status-card">
          <span style="color:#27ae60;">✅ <strong>¡Tu pedido está listo!</strong></span>
          <p>Puedes pasar a recogerlo en la barra.</p>
        </div>`;
    }
  }
  actualizar();
  activeTimerInterval = setInterval(actualizar, 1000);
}

// ============ INICIO ============
renderProducts();
updateCartUI();
initAuth();
iniciarNotificacionPedido();
route();

// ============ PORTADA (se muestra al abrir la página y espera a que el usuario entre) ============
(function () {
  const s = $('splash');
  if (!s) return;
  document.body.classList.add('no-scroll');
  const entrar = destino => {
    location.hash = destino;           // #inicio o #menu
    s.classList.add('hide');
    document.body.classList.remove('no-scroll');
    setTimeout(() => s.remove(), 800);
  };
  $('splashEnter').addEventListener('click', () => entrar('#inicio'));
  $('splashMenu').addEventListener('click', () => entrar('#menu'));
  setTimeout(() => $('splashEnter').focus(), 4800);
})();
