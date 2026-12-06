async function felkapott() {
    var db = 0
    var i = 0
    try {
        while (db <= 4) {
        i++
        var response = await fetch("https://api.tvmaze.com/shows/" + i)
        var data = await response.json()
        if (data.name != "Not Found") {
                db++
                var kartya = `
                <div class="felkapottFilm film${i}" style="background-image: url('${data.image.medium}');">
                    <p>${data.name}</p>
                    <p>${data.rating.average}</p>
                    <p>${data.language}</p>
                </div>`
                document.querySelector(".felkapott").innerHTML += kartya
        }
    }
    } catch (error) {
        alert(error)
    }
}


async function kiirfilm() {
    var db = 0
    var i = 0
    try {
        while (db <= 49) {
        i++
        var response = await fetch("https://api.tvmaze.com/shows/" + i)
        var data = await response.json()
        if (data.name != "Not Found") {
            db++
            document.querySelector(".tesztfilm").innerHTML += `
                <p>
                id = ${data.id}, ${db} <br>
                cím = ${data.name} <br>
                rating =  ${data.rating.average} <br>
                <img src="${data.image.medium}" alt="">
                </p>`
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
        while (db <= 49) {
        i++
        var response = await fetch("https://api.tvmaze.com/people/" + i)
        var data = await response.json()
        if (data.name != "Not Found" && data.country != null ) {
            db++
            document.querySelector(".teszteloado").innerHTML += `
                <p>
                id = ${data.id}, ${db}<br>
                név = ${data.name} <br>
                orszag =  ${data.country.name} <br>
                <img src="${data.image.medium}" alt="">
                </p>`
        }
    }
    } catch (error) {
        alert(error + data.id)
    }
}
felkapott()
kiirfilm()
kiireloado()