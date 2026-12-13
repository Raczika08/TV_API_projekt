var megnezendo = JSON.parse(localStorage.getItem("megnezendo")) || []

function mentes() {
    localStorage.setItem("megnezendo", JSON.stringify(megnezendo))
}
async function mentesApi(index) {
    try {
        var responseFilm = await fetch("https://api.tvmaze.com/shows/" + index)
        var dataFilm = await responseFilm.json()
        var response = await fetch("https://reeldev.hu/api/6b0fe144c6cc7578489662/teszt.json", {
            method: "POST",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                id: dataFilm.id,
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
            alert("Sikeres hozzáadás!")
        }
    } catch (error) {
        alert("Hiba " + error)
    }

}
document.addEventListener("click", function (elem) {
    if (elem.target.classList.contains("pipa")) {
        var id = Number(elem.target.id.replace("exampleCheck", ""))
        elem.target.checked = true
        if (!megnezendo.includes(id)) {
            megnezendo.push(id)
            mentes()
            mentesApi(id)
        }

    }
})

var gomb = document.querySelector(".megnezendo")
if (gomb) {
    var filmId = Number(window.location.search.split("=")[1])
    var pipa = document.querySelector(".form-check-input")
    pipa.checked = megnezendo.includes(filmId)
    gomb.addEventListener('click', () => {
        pipa.checked = true
        if (!megnezendo.includes(filmId)) {
            megnezendo.push(filmId)
            mentes()
            mentesApi(filmId)
        }
    })
}