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
        alert("Minden mezőt ki kell tölteni!")
    } else if (!email.includes("@"))  {
        alert("Az email címben kell legyen @ jel!")
    } else if (!email.endsWith(".hu") )  {
        alert("Az email címben kell legyen .hu jel!")
    } else {
        localStorage.setItem("felhasznalo", nev)
        bejelentkezesModal.hide()
        fejlecFrissit()
    }
}

document.querySelector(".bejelentkezesModal .btn-success").addEventListener("click", () => {
    bejelentkezes()
})

function kijelentkezes() {
    localStorage.removeItem("felhasznalo")
    fejlecFrissit()
}

document.querySelector(".profil").addEventListener("click", (e) => {
    e.preventDefault()
    if (bejelentkezve()) {
        if (confirm("Szeretnél kijelentkezni?")) {
            kijelentkezes()
        }
    } else {
        bejelentkezesMegnyitas()
    }
})

fejlecFrissit()