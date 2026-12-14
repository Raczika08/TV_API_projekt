var bejelentkezesModal = new bootstrap.Modal('.bejelentkezesModal', {
    keyboard: false
})

function bejelentkezve() {
    if (localStorage.getItem("felhasznalo") != null) {
        return true
    } else {
        return false
    }
}

function fejlecFrissit() {
    var profil = document.querySelector(".profil")
    if (bejelentkezve()) {
        profil.innerHTML = localStorage.getItem("felhasznalo")
    } else {
        profil.innerHTML = "Bejelentkezés"
    }
}

function bejelentkezesMegnyitas() {
    bejelentkezesModal.show()
}

function bejelentkezes() {
    var mezok = document.querySelectorAll(".bejelentkezesModal input")
    var nev = mezok[0].value.trim()
    var email = mezok[1].value.trim()
    var jelszo = mezok[2].value
    
    if (nev == "" || email == "" || jelszo == "") {
        toastUzenet("Minden mezőt ki kell tölteni!", "Hibaüzenet")
    } else if (!email.includes("@"))  {
        toastUzenet("Az email címnek tartalmaznia kell @ karaktert!", "Hibaüzenet")
    } else if (!email.endsWith(".hu") )  {
        toastUzenet("Az emial címnek '.hu'-ra kell végződnie!", "Hibaüzenet")
    } else {
        localStorage.setItem("felhasznalo", nev)
        bejelentkezesModal.hide()
        fejlecFrissit()
        toastUzenet("Sikeresen bejelentkezett a GeZsoMozi oldalára!", "Sikeres bejelentkezés")
    }
}

document.querySelector(".bejelentkezesModal .btn-success").addEventListener("click", () => {
    bejelentkezes()
})

function kijelentkezes() {
    localStorage.removeItem("felhasznalo")
    fejlecFrissit()
}

document.querySelector(".profil").addEventListener("click", () => {
    if (bejelentkezve()) {
        toastUzenet("Sikeresen kijelentkezett a GeZsoMozi oldaláról!", "Sikeres kijelentkezés")
    } else {
        bejelentkezesMegnyitas()
    }
})

fejlecFrissit()