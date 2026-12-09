
// OCASO ÜRÜN İŞLEMLERİ

const products = {

    // PAREOLAR

    sirena: {
        name: "Sirena Pareo",
        price: 900,
        image: "images/sirena.jpeg",
        description: "Zarif tasarımıyla yaz stilinizi tamamlayan Sirena Pareo."
    },

    sueno: {
        name: "Sueño Pareo",
        price: 850,
        image: "images/sueno.jpeg",
        description: "Özgün tasarımıyla yaz kombinlerinize zarafet katar."
    },

    noche: {
        name: "Noche Pareo",
        price: 850,
        image: "images/noche.jpeg",
        description: "Şık ve zarif görünümüyle OCASO koleksiyonundan Noche Pareo."
    },

    medusa: {
        name: "Medusa Pareo",
        price: 900,
        image: "images/medusa.jpeg",
        description: "Özel tasarımıyla plaj stilinize farklılık katar."
    },

    lydia: {
        name: "Lydia Pareo",
        price: 750,
        image: "images/lydia.jpeg",
        description: "Zarif detaylarıyla yaz stilinizi tamamlayan Lydia Pareo."
    },

    amor: {
        name: "Amor Pareo",
        price: 750,
        image: "images/amor.jpeg",
        description: "Romantik ve zarif tasarımıyla Amor Pareo."
    },

    estrella: {
        name: "Estrella Pareo",
        price: 750,
        image: "images/estrella.jpeg",
        description: "OCASO koleksiyonunun dikkat çeken parçalarından Estrella Pareo."
    },

    linda: {
        name: "Linda Pareo",
        price: 750,
        image: "images/linda.jpeg",
        description: "Zarif görünümüyle yaz kombinlerinize eşlik eden Linda Pareo."
    },

    // OMUZ ŞALLARI

    black: {
        name: "Black Fringed Scarf",
        price: 1000,
        image: "images/siyahomuzsali.jpeg",
        description: "Zamansız siyah rengi ve püsküllü tasarımıyla şık bir omuz şalı."
    },

    brown: {
        name: "Brown Fringed Scarf",
        price: 1000,
        image: "images/kahveomuzsali.jpeg",
        description: "Sıcak kahverengi tonlarıyla kombinlerinizi tamamlayın."
    },

    burgundy: {
        name: "Burgundy Fringed Scarf",
        price: 1000,
        image: "images/bordoomuzsali.jpeg",
        description: "Bordo rengi ve zarif püskül detaylarıyla dikkat çeken bir omuz şalı."
    }

};


// URL'DEN ÜRÜNÜ AL

const params = new URLSearchParams(window.location.search);
const selectedProduct = params.get("urun");
const product = products[selectedProduct];


// ÜRÜN BİLGİLERİNİ GÖSTER

if (product) {

    document.getElementById("productName").innerText = product.name;

    document.getElementById("productPrice").innerText =
        product.price.toLocaleString("tr-TR") + " TL";

    document.getElementById("productImage").src = product.image;

    document.getElementById("productDescription").innerText =
        product.description;

    document.title = product.name + " | OCASO";

    const backButton = document.getElementById("backButton");

    if (backButton) {

        if (["black", "brown", "burgundy"].includes(selectedProduct)) {
            backButton.href = "omuz-sallari.html";
        } else {
            backButton.href = "pareo.html";
        }

    }

} else {

    document.querySelector(".product-detail").innerHTML =
        "<h1>Ürün bulunamadı! Bağlantıyı kontrol edin.</h1>";

}


// SEPETE ÜRÜN EKLE

function addToCart() {

    if (!product) return;

    const quantity = Number(
        document.getElementById("quantity").value
    );

    if (!Number.isInteger(quantity) || quantity < 1) {
        alert("Lütfen geçerli bir adet girin.");
        return;
    }

    let cart = JSON.parse(
        localStorage.getItem("ocasoCart") || "[]"
    );

    const existingProduct = cart.find(
        item => item.id === selectedProduct
    );

    if (existingProduct) {

        existingProduct.quantity += quantity;

    } else {

        cart.push({
            id: selectedProduct,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity
        });

    }

    localStorage.setItem("ocasoCart", JSON.stringify(cart));

    document.getElementById("message").innerText =
        "Ürün sepetinize eklendi!";

}
