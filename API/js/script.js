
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
                <h5 class="filmCim">${data.name}</h5>
                <div class="card-body pt-0">  
                        <div>
                            <h2 class="card-title">Megjelenés dátuma: ${data.premiered}</h2>
                        </div>
                    <div class="d-flex justify-content-between">
                            <button type="button" class="moreInfo">Több infó</button>
                            <form>
                                <div class="mb-3 form-check">
                                    <input type="checkbox" class="form-check-input mt-1" id="exampleCheck1">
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
        if (data.name != "Not Found" && data.country != null ) {
            db++
            document.querySelector(".eloado").innerHTML += 
             `<div class="card my-3" style="width: 16rem;">
                <img src="${data.image.medium}" class="card-img-top" alt="${data.name}" title="${data.name}">
                <div class="card-body">
                    <h5 class="card-title">${data.name}</h5>
                    <p class="card-text">${data.country.name}</p>
                    <button type="button" class="moreInfo mx-auto">További szerepei</button>
                </div>
            </div>`
        }
    }
    } catch (error) {
        alert(error + data.id)
    }
}



async function kiirFilmDb() {
    var db = 0
    var i = 0
    try {
        while (db <= 3812) {
            i++
            var response = await fetch("https://api.tvmaze.com/shows/" + i)
            var data = await response.json()
            if (data.name != "Not Found") {
                db++
                document.querySelector(".osszesFilmDb").innerHTML=db
            }
        }
    } catch (error) {
        alert(error)
    }
}
async function kiirEloadoDb() {
    var db = 0
    var i = 0
    try {
        while (db <= 1278) {
            i++
            var response = await fetch("https://api.tvmaze.com/people/" + i)
            var data = await response.json()
            if (data.name != "Not Found") {
                db++
                document.querySelector(".eloadoDb").innerHTML=db
            }
        }
    } catch (error) {
        alert(error)
    }
}

kiirEloadoDb()
kiirFilmDb()
kiireloado()
kiirfilm()