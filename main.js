import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-analytics.js";
import { getFirestore, addDoc, collection, setDoc, doc, query, where, getDocs } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const products = [
    { name: 'PS5 Controller', image: 'img/ps5 controller.jpg', price: '69.99', description: 'Experience haptic feedback, adaptive triggers, and a built-in microphone.', category: 'controller' },
    { name: 'Xbox Series X Controller', image: 'img/xbox series x.jpg', price: '59.99', description: 'Features a hybrid D-pad, textured grip, and Bluetooth technology.', category: 'controller' },
    { name: 'Nintendo Switch Pro Controller', image: 'img/switch-pro-con-ztotk-2.jpg', price: '69.99', description: 'Includes motion controls, HD rumble, and built-in amiibo functionality.', category: 'controller' },
    { name: 'PS5 Charging Station', image: 'img/ps5 charging port.jpg', price: '29.99', description: 'Charge two DualSense wireless controllers at the same time.', category: 'charger' },
    { name: 'Xbox Charging Station', image: 'img/xcharging station.jpg', price: '34.99', description: 'Includes two rechargeable battery packs and a charging dock.', category: 'charger' },
    { name: 'Logitech G29 Racing Wheel', image: 'img/g29.jpg', price: '299.99', description: 'A definitive sim racing wheel for PlayStation 5, 4 and PC.', category: 'wheel' },
    { name: 'Thrustmaster T248X Racing Wheel', image: 'img/t248x.jpg', price: '399.99', description: 'Hybrid drive system, magnetic paddle shifters, and an interactive race dashboard.', category: 'wheel' },
    { name: 'SteelSeries Arctis 7+', image: 'img/arctis.jpg', price: '169.99', description: 'Features 30-hour battery life, multi-platform compatibility, and a ClearCast mic.', category: 'headset' },
    { name: 'Razer BlackShark V2', image: 'img/razer.jpg', price: '99.99', description: 'THX 7.1 Spatial Audio, Triforce Titanium 50mm drivers, and a HyperClear cardioid mic.', category: 'headset' },
];

//const productos = []; el registo de firebase tiene que pasar toda la info con las imagenes a esta constante :D

// Firebase Firestore setup
const firebaseConfig = {
    apiKey: "AIzaSyAfFtdipoFLrcY5q5b32ILgNnN10c9IN-4",
    authDomain: "testform-efd1a.firebaseapp.com",
    projectId: "testform-efd1a",
    storageBucket: "testform-efd1a.firebasestorage.app",
    messagingSenderId: "233228132297",
    appId: "1:233228132297:web:4163f19cf2e84c4fd11218",
    measurementId: "G-5SQYCGSRX3"
}; 

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

// Obtener elementos del formulario de contacto
const btnEnviar = document.getElementById("btnEnviar");
const inputName = document.getElementById("inputName");
const inputEmail = document.getElementById("inputEmail");
const inputPhone = document.getElementById("inputPhone");
const resultado = document.getElementById("resultado");

/*const idArt = document.getquerySelector("#idArt");
const nombreArt = document.getqueryselector("#nombreArt");
const marcaArt = document.getqueryselector("#marcaArt");
const precioArt = document.getqueryselector("#precioArt");*/
const btnAdd = document.getElementById("btnAdd");
const resultadoA = document.getElementById("resultadoA");
const btnBuscar = document.getElementById("btnBuscar");
const idArtReg = document.getElementById("idArtReg");
const nombreArtReg = document.getElementById("nombreArtReg");
const tipoArtReg = document.getElementById("tipoArtReg");
const precioArtReg = document.getElementById("precioArtReg");

if (btnEnviar) {
    btnEnviar.addEventListener("click", async function(){
        try {
            // Validar que los campos no estén vacíos
            if (!inputName?.value || !inputEmail?.value || !inputPhone?.value) {
                resultado.innerHTML = "Por favor, completa todos los campos.";
                resultado.style.backgroundColor = "rgba(255, 0, 0, 0.1)";
                resultado.style.color = "#ff3333";
                resultado.classList.add("visible");
                return;
            }

            // Crear un ID único basado en la fecha y hora
            const contactoRef = doc(db, "Contactos", inputEmail.value);

            // Usar setDoc para guardar los datos
            await setDoc(contactoRef, {
                nombre: inputName.value,
                email: inputEmail.value,
                mensaje: inputPhone.value,
            });

            resultado.innerHTML = "¡Mensaje enviado correctamente! Nos pondremos en contacto pronto.";
            resultado.style.backgroundColor = "rgba(75, 181, 67, 0.1)";
            resultado.style.color = "#4BB543";
            resultado.classList.add("visible");

            // Limpiar los campos del formulario
            inputName.value = "";
            inputEmail.value = "";
            inputPhone.value = "";

            // Ocultar el mensaje después de 5 segundos
            setTimeout(() => {
                resultado.classList.remove("visible");
            }, 5000);

        } catch (error) {
            resultado.innerHTML = "Error al enviar el mensaje: " + error.message;
            resultado.style.backgroundColor = "rgba(255, 0, 0, 0.1)";
            resultado.style.color = "#ff3333";
            resultado.classList.add("visible");
        }
    });
}

//Agregar articulos
if (btnAdd) {
    btnAdd.addEventListener("click", async function() {
        try {

            const productRef = doc(db, "Articulos", idArtReg.value);

            await setDoc(productRef, {
                nombreArt: nombreArtReg.value,
                tipoArt: tipoArtReg.value,
                precioArt: precioArtReg.value
            });

            resultadoA.innerHTML = "PRODUCTO AGREGADO EXITOSAMENTE";
            resultadoA.style.backgroundColor = "rgba(75, 181, 67, 0.1)";
            resultadoA.style.color = "#4BB543";
            resultadoA.classList.add("visible");

            idArtReg.value = "";
            nombreArtReg.value = "";
            tipoArtReg.value = "";
            precioArtReg.value = "";

        }   
        
        catch (error) {
            resultadoA.innerHTML = "ERROR AL AGREGAR PRODUCTO " + error.message;
            resultadoA.style.backgroundColor = "rgba(255, 0, 0, 0.1)";
            resultadoA.style.color = "#ff3333";
            resultadoA.classList.add("visible");
        }
        
    });

    btnBuscar.addEventListener("click", async function(){
    const q = query(collection(db, "Articulos"), where("tipoArt", "==", "control"));

    const querySnapshot = await getDocs(q);
    querySnapshot.forEach((doc) => {
    // doc.data() is never undefined for query doc snapshots
    console.log(doc.id, " => ", doc.data());
    });
})

}

document.addEventListener('DOMContentLoaded', async () => {
    const q = query(collection(db, "Articulos"), where("tipoArt", "==", "control"));

    const querySnapshot = await getDocs(q);
    querySnapshot.forEach((doc) => {
    // doc.data() is never undefined for query doc snapshots
    console.log(doc.id, " => ", doc.data());// se puede dejar comentado esta parte
    products.push(doc.data());
    });
});


class ProductCard extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        this.shadowRoot.innerHTML = `
            <style>
                 :host {
                    display: flex;
                    width: 100%;
                }
                .product-card {
                    background-color: var(--card-background);
                    border-radius: 15px;
                    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.25);
                    text-align: center;
                    display: flex;
                    flex-direction: column;
                    justify-content: space-between;
                    transition: transform 0.3s ease, box-shadow 0.3s ease;
                    width: 100%;
                    color: var(--text-color);
                }
                .product-card:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 8px 25px rgba(0,0,0,0.35);
                }
                .product-image-container {
                    background-color: #f9f9f9;
                    border-radius: 15px 15px 0 0;
                    padding: 1rem;
                    height: 250px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                .product-image {
                    max-width: 100%;
                    max-height: 100%;
                    object-fit: contain;
                }
                .product-content {
                    padding: 1.5rem;
                    display: flex;
                    flex-direction: column;
                    flex-grow: 1;
                }
                .product-name {
                    font-size: 1.2rem;
                    margin: 0 0 0.5rem 0;
                    color: var(--secondary-color);
                }
                .product-price {
                    font-size: 1.1rem;
                    font-weight: bold;
                    color: var(--primary-color);
                    margin: 0.5rem 0;
                }
                .buy-button {
                    background: linear-gradient(90deg, #6a11cb, #2575fc);
                    color: white;
                    border: none;
                    padding: 0.8rem 1.5rem;
                    border-radius: 8px;
                    cursor: pointer;
                    font-weight: bold;
                    transition: background 0.3s, transform 0.3s;
                    margin-top: 1rem;
                }
                .buy-button:hover {
                    background: linear-gradient(90deg, #2575fc, #6a11cb);
                    transform: scale(1.05);
                }
            </style>
            <div class="product-card">
                <div class="product-image-container">
                    <img src="${this.dataset.image}" alt="${this.dataset.name}" class="product-image">
                </div>
                <div class="product-content">
                    <h3 class="product-name">${this.dataset.name}</h3>
                    <p class="product-price">$${this.dataset.price}</p>
                    <button class="buy-button">Add to Cart</button>
                </div>
            </div>
        `;
    }
}
customElements.define('product-card', ProductCard);

document.addEventListener('DOMContentLoaded', () => {
    const carouselWrapper = document.querySelector('#product-carousel .swiper-wrapper');
    const gridContainer = document.getElementById('products-container');
    const searchInput = document.getElementById('search-input');

    let activeContainer = null;
    let isSwiper = false;
    let category = null;

    if (carouselWrapper) {
        activeContainer = carouselWrapper;
        isSwiper = true;
    } else if (gridContainer) {
        activeContainer = gridContainer;
        category = gridContainer.dataset.category;
        gridContainer.style.display = 'grid';
        gridContainer.style.gridTemplateColumns = 'repeat(auto-fit, minmax(300px, 1fr))';
        gridContainer.style.gap = '2rem';
        gridContainer.style.maxWidth = '1200px';
        gridContainer.style.margin = '0 auto';
        gridContainer.style.padding = '2rem';
    }

    const renderProducts = (productsToRender, targetContainer) => {
        if (!targetContainer) return;
        targetContainer.innerHTML = '';
        productsToRender.forEach(product => {
            const productCard = document.createElement('product-card');
            productCard.dataset.name = product.name;
            productCard.dataset.image = product.image;
            productCard.dataset.price = product.price;
            productCard.dataset.description = product.description;

            if (isSwiper) {
                const swiperSlide = document.createElement('div');
                swiperSlide.classList.add('swiper-slide');
                swiperSlide.appendChild(productCard);
                targetContainer.appendChild(swiperSlide);
            } else {
                targetContainer.appendChild(productCard);
            }
        });
    };

    const initialProducts = category ? products.filter(p => p.category === category) : products.slice(0, 3);

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            
            const productSource = category ? products.filter(p => p.category === category) : products;

            const filteredProducts = productSource.filter(p => p.name.toLowerCase().includes(searchTerm));
            renderProducts(filteredProducts, activeContainer);
            if (isSwiper && window.swiper) {
                window.swiper.update();
            }
        });
    }

    if (activeContainer) {
        renderProducts(initialProducts, activeContainer);
    }

    if (isSwiper) {
        window.swiper = new Swiper('#product-carousel', {
            loop: true,
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            observer: true,
            observeParents: true,
            breakpoints: {
                320: { slidesPerView: 1, spaceBetween: 20 },
                768: { slidesPerView: 2, spaceBetween: 30 },
                1024: { slidesPerView: 3, spaceBetween: 30 }
            }
        });
    }
});

