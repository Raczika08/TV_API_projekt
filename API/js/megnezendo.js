var megnezendo = JSON.parse(localStorage.getItem("megnezendo")) || []

function mentes() {
    localStorage.setItem("megnezendo", JSON.stringify(megnezendo))
}

async function mentesApi(index) {
    try {
        var responseFilm = await fetch("https://api.tvmaze.com/shows/" + index)
        var dataFilm = await responseFilm.json()
        var response = await fetch("https://reeldev.hu/api/6b0fe0c0668e4613363933/GeZsoMegnezendo", {
            method: "POST",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                filmId: dataFilm.id,
                nev: dataFilm.name,
                tipus: dataFilm.type,
                nyelv: dataFilm.language,
                mufaj: dataFilm.genres,
                hossz: dataFilm.averageRuntime,
                premier: dataFilm.premiered,
                ertekeles: dataFilm.rating.average,
                kep: dataFilm.image.medium
            })
        })
        var data = await response.json()
        if (data["message"] == "Data created") {
            toastUzenet("Sikeresen hozzáadta a filmet a megnézendő listájához!", "Sikeres hozzáadás")
        }
    } catch (error) {
        console.log("Hiba " + error)
    }

}
document.addEventListener("click", function (elem) {
    if (elem.target.classList.contains("pipa")) {
        if (!bejelentkezve()) {
            elem.target.checked = false
            bejelentkezesMegnyitas()
        } else {
            var id = Number(elem.target.id.replace("exampleCheck", ""))
            elem.target.checked = true
            if (!megnezendo.includes(id)) {
                megnezendo.push(id)
                mentes()
                mentesApi(id)
            }
        }

    }
})

var gomb = document.querySelector(".megnezendoGomb")
if (gomb) {
    var filmId = Number(window.location.search.split("=")[1])
    var pipa = document.querySelector(".form-check-input")
    pipa.checked = megnezendo.includes(filmId)
    gomb.addEventListener('click', () => {
        if (!bejelentkezve()) {
            bejelentkezesMegnyitas()
        }else{
            pipa.checked = true
            if (!megnezendo.includes(filmId)) {
                megnezendo.push(filmId)
                mentes()
                mentesApi(filmId)
            }
        }
    })
}