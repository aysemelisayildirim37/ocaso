
// OCASO SEPET İŞLEMLERİ


// SEPETİ GÖSTER
function displayCart() {

    let cart = JSON.parse(
        localStorage.getItem("ocasoCart") || "[]"
    );

    const cartItems = document.getElementById("cartItems");
    const cartSummary = document.getElementById("cartSummary");

    let total = 0;

    cartItems.innerHTML = "";

    // SEPET BOŞSA
    if (cart.length === 0) {

        cartItems.innerHTML = `
            <div class="empty-cart">
                <h2>Sepetiniz şu anda boş.</h2>
                <p>Henüz sepetinize ürün eklemediniz.</p>
                <a href="urunler.html">Alışverişe Başla</a>
            </div>
        `;

        document.getElementById("totalPrice").innerText = "0 TL";

        cartSummary.style.display = "none";

        return;
    }

    cartSummary.style.display = "block";

    // SEPETTEKİ ÜRÜNLER
    cart.forEach((item, index) => {

        let productTotal = item.price * item.quantity;

        total += productTotal;

        cartItems.innerHTML += `
            <div class="cart-item">

                <img src="${item.image}" alt="${item.name}">

                <div class="item-info">

                    <h3>${item.name}</h3>

                    <p>${item.price.toLocaleString("tr-TR")} TL</p>

                    <div class="quantity">

                        <button onclick="changeQuantity(${index}, -1)">-</button>

                        <span>${item.quantity}</span>

                        <button onclick="changeQuantity(${index}, 1)">+</button>

                    </div>

                    <button class="remove-button" onclick="removeProduct(${index})">
                        Ürünü Sil
                    </button>

                </div>

                <h3 class="product-total">
                    ${productTotal.toLocaleString("tr-TR")} TL
                </h3>

            </div>
        `;

    });

    document.getElementById("totalPrice").innerText =
        total.toLocaleString("tr-TR") + " TL";
}


// ÜRÜN ADEDİNİ DEĞİŞTİR
function changeQuantity(index, amount) {

    let cart = JSON.parse(
        localStorage.getItem("ocasoCart") || "[]"
    );

    cart[index].quantity += amount;

    if (cart[index].quantity < 1) {
        cart.splice(index, 1);
    }

    localStorage.setItem("ocasoCart", JSON.stringify(cart));

    displayCart();
}


// ÜRÜNÜ SİL
function removeProduct(index) {

    let cart = JSON.parse(
        localStorage.getItem("ocasoCart") || "[]"
    );

    cart.splice(index, 1);

    localStorage.setItem("ocasoCart", JSON.stringify(cart));

    displayCart();
}


// SİPARİŞİ İPTAL ET
function cancelOrder() {

    let answer = confirm(
        "Sepetinizdeki bütün ürünleri silmek istiyor musunuz?"
    );

    if (answer) {

        localStorage.removeItem("ocasoCart");

        displayCart();
    }
}


// SEPETİ ONAYLA
function confirmCart() {

    let cart = JSON.parse(
        localStorage.getItem("ocasoCart") || "[]"
    );

    if (cart.length === 0) {

        alert("Sepetiniz boş. Önce ürün eklemelisiniz.");
        return;
    }

    window.location.href = "odeme.html";
}


// SAYFA AÇILDIĞINDA SEPETİ GÖSTER
displayCart();
