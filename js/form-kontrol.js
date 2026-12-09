
// OCASO FORM KONTROL İŞLEMLERİ


// GİRİŞ FORMUNU GÖSTER
function showLogin() {

    document.getElementById("loginForm").style.display = "block";
    document.getElementById("registerForm").style.display = "none";

    document.getElementById("loginTab").classList.add("active");
    document.getElementById("registerTab").classList.remove("active");
}


// ÜYELİK FORMUNU GÖSTER
function showRegister() {

    document.getElementById("loginForm").style.display = "none";
    document.getElementById("registerForm").style.display = "block";

    document.getElementById("registerTab").classList.add("active");
    document.getElementById("loginTab").classList.remove("active");
}


// YENİ ÜYE KAYDI
document.getElementById("registerForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim().toLowerCase();
    const password = document.getElementById("registerPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    const message = document.getElementById("registerMessage");

    // Boş alan kontrolü
    if (name === "" || email === "") {
        message.innerText = "Lütfen ad soyad ve e-posta alanlarını doldurun.";
        return;
    }

    // E-posta biçim kontrolü (ornek@site.com)
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        message.innerText = "Lütfen geçerli bir e-posta adresi girin.";
        return;
    }

    if (password.length < 6) {
        message.innerText = "Şifreniz en az 6 karakter olmalıdır.";
        return;
    }

    if (password !== confirmPassword) {
        message.innerText = "Şifreler birbiriyle eşleşmiyor.";
        return;
    }

    let users = JSON.parse(localStorage.getItem("ocasoUsers") || "[]");

    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
        message.innerText = "Bu e-posta adresi zaten kayıtlı.";
        return;
    }

    users.push({
        name: name,
        email: email,
        password: password
    });

    localStorage.setItem("ocasoUsers", JSON.stringify(users));

    message.innerText = "Üyeliğiniz başarıyla oluşturuldu! Giriş yapabilirsiniz.";

    document.getElementById("registerForm").reset();
});


// ÜYE GİRİŞİ
document.getElementById("loginForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;

    const message = document.getElementById("loginMessage");

    let users = JSON.parse(localStorage.getItem("ocasoUsers") || "[]");

    const user = users.find(
        item => item.email === email && item.password === password
    );

    if (user) {

        localStorage.setItem("ocasoLoggedIn", JSON.stringify({
            name: user.name,
            email: user.email
        }));

        message.innerText = "Giriş başarılı! Ana sayfaya yönlendiriliyorsunuz.";

        setTimeout(function() {
            window.location.href = "index.html";
        }, 1000);

    } else {

        message.innerText = "E-posta adresi veya şifre hatalı.";
    }
});
