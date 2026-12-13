const myModal = new bootstrap.Modal('.bejelentkezesModal', {
    keyboard: false
})

async function kiirfilm() {
    var db = 0
    var i = 0
    try {
        while (db <= 11) {
            i++
            var response = await fetch("https://api.tvmaze.com/shows/" + i)
            var data = await response.json()
            if (data.name != "Not Found") {
                db++
                document.querySelector(".film").innerHTML +=
                    `<div class="card my-3" style="width: 16rem;">
                <p><img src="${data.image.medium}" class="card-img-top" alt="${data.name}" title="${data.name}"></img> <span class="csillag"> ${data.rating.average} <i class="bi bi-star-fill"></i><span></p>
                
                <div class="card-body pt-0">  
                        <div>
                            <h3 class="filmCim">${data.name}</h3>
                            <h2 class="card-title">Megjelenés dátuma: ${data.premiered}</h2>
                        </div>
                    <div class="d-flex justify-content-between">
                            <button type="button" class="moreInfo" onclick="megnyitasFilm(${data.id})">Több infó</button>
                            <form>
                                <div class="mb-3 form-check">
                                    <input type="checkbox" class="form-check-input mt-1 pipa" id="exampleCheck${data.id}" ${megnezendo.includes(data.id) ? "checked" : ""}>
                                </div>
                            </form>
                    </div>
                </div>
            </div>`
            }
        }
    } catch (error) {
        alert(error)
    }
}
async function kiireloado() {
    var db = 0
    var i = 0
    try {
        while (db <= 11) {
            i++
            var response = await fetch("https://api.tvmaze.com/people/" + i)
            var data = await response.json()
            if (data.name != "Not Found" && data.country != null) {
                db++
                document.querySelector(".eloado").innerHTML +=
                    `<div class="card my-3" style="width: 16rem;">
                <img src="${data.image.medium}" class="card-img-top" alt="${data.name}" title="${data.name}">
                <div class="card-body">
                    <h5 class="card-title">${data.name}</h5>
                    <p class="card-text">${data.country.name}</p>
                    <button type="button" class="moreInfo mx-auto" onclick="megnyitasSzinesz(${data.id})">További szerepei</button>
                </div>
            </div>`
            }
        }
    } catch (error) {
        alert(error + data.id)
    }
}
async function kiirFilmDb() {

    try {
        var response = await fetch("https://api.tvmaze.com/shows")
        var data = await response.json()
        if (data.name != "Not Found") {
            var i = 0
            var db = setInterval(() => {
                if (i <= data.length) {
                    document.querySelector(".osszesFilmDb").innerHTML = i++
                }
            }, 2)
        }
    } catch (error) {
        alert(error)
    }
}
function kiIrEvek() {
    var i = 0
    var db = setInterval(() => {
        if (i <= 13) {
            document.querySelector(".tagok").innerHTML = i++
        }
        if (i <= 11) {
            document.querySelector(".evek").innerHTML = i++
        }
    }, 500)
}
async function kiirEloadoDb() {
    try {
        var response = await fetch("https://api.tvmaze.com/people")
        var data = await response.json()
        if (data.name != "Not Found") {
            var i = 0
            var db = setInterval(() => {
                if (i <= data.length) {
                    document.querySelector(".eloadoDb").innerHTML = i++
                }
            }, 1)

        }

    } catch (error) {
        alert(error)
    }
}

kiirEloadoDb()
kiirFilmDb()
kiireloado()
kiirfilm()
kiIrEvek()

document.querySelector("input .pipa").addEventListener("click", ()=> {
    var profil = document.querySelector(".profil").innerHTML
    if (checkbox.checked && profil == "Bejelentkezés") {
        myModal.show()
    } else {
        console.log("Nincs bejelölve");
    }
});

function megnyitasFilm(i) {
    window.location.href = "film.html?id=" + i;
};

function megnyitasSzinesz(i) {
    window.location.href = "szinesz.html?id=" + i;
};