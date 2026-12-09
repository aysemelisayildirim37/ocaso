
// OCASO GENEL İŞLEMLER


// GİRİŞ YAPAN KULLANIYI KONTROL ET
const loggedInUser = JSON.parse(
    localStorage.getItem("ocasoLoggedIn") || "null"
);


// HESAP MENÜSÜ ELEMANLARI
const accountLink = document.getElementById("accountLink");
const dropdown = document.getElementById("accountDropdown");


// KULLANICI GİRİŞ YAPMIŞSA ADINI GÖSTER
if (loggedInUser && accountLink) {

    accountLink.innerText = loggedInUser.name;
    accountLink.href = "#";

} else if (dropdown) {

    dropdown.style.display = "none";
}


// HESAP MENÜSÜNÜ AÇIP KAPAT
if (accountLink && dropdown) {

    accountLink.addEventListener("click", function(event) {

        if (localStorage.getItem("ocasoLoggedIn")) {

            event.preventDefault();

            dropdown.style.display =
                dropdown.style.display === "block" ? "none" : "block";

        }

    });

}


// ÇIKIŞ YAP
function logout() {

    localStorage.removeItem("ocasoLoggedIn");

    window.location.href = "index.html";
}
