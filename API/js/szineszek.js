async function felkapott() {
    var db = 0
    var i = 0
    try {
        while (db <= 4) {
        i++
        var response = await fetch("https://api.tvmaze.com/people/" + i)
        var data = await response.json()
        if (data.name != "Not Found") {
                db++
                var kartya = `
                <div class="felkapottFilm film${i}" style="background-image: url('${data.image.medium}');">
                    <p>${data.name}</p>
                    <p>${data.country.name}</p>
                </div>`
                document.querySelector(".felkapott").innerHTML += kartya
        }
    }
    } catch (error) {
        alert(error)
    }
}

felkapott()

async function kiireloado() {
    var db = 0
    var i = 0
    try {
        while (db <= 49) {
        i++
        var response = await fetch("https://api.tvmaze.com/people/" + i)
        var data = await response.json()
        if (data.name != "Not Found" && data.country != null ) {
            db++
            document.querySelector(".szineszek").innerHTML += 
             `<div class="card my-3" style="width: 16rem;">
                <img src="${data.image.medium}" class="card-img-top" alt="${data.name}" title="${data.name}">
                <div class="card-body">
                    <h5 class="card-title">${data.name}</h5>
                    <p class="card-text">${data.country.name}</p>
                    <button type="button" class="btn btn-info">További szerepei</button>
                
                </div>
            </div>`
        }
    }
    } catch (error) {
        alert(error + data.id)
    }
}
kiireloado()