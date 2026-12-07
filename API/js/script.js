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
            document.querySelector(".tesztfilm").innerHTML +=  
            `<div class="card my-3" style="width: 16rem;">
            <p><img src="${data.image.medium}" class="card-img-top" alt="${data.name}" title="${data.name}"></img> <span class="csillag"> ${data.rating.average} <i class="bi bi-star-fill"></i><span></p>
  <div class="card-body">
  <div class="d-flex justify-content-between">
                <div>
<h5 class="card-title">${data.name}</h5>
    <p class="card-text"> ${data.rating.average} <i class="bi bi-star-fill"></i></p>
    <a href="#" class="btn btn-primary">Több infó</a>
                </div>
                <div>
<form>  <div class="mb-3 form-check">
    <input type="checkbox" class="form-check-input" id="exampleCheck1">
   
  </div></form>
                </div>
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
        while (db <= 49) {
        i++
        var response = await fetch("https://api.tvmaze.com/people/" + i)
        var data = await response.json()
        if (data.name != "Not Found" && data.country != null ) {
            db++
            document.querySelector(".teszteloado").innerHTML += 
             `<div class="card my-3" style="width: 16rem;">
  <img src="${data.image.medium}" class="card-img-top" alt="${data.name}" title="${data.name}">
  <div class="card-body">
    <h5 class="card-title">${data.name}</h5>
    <p class="card-text">${data.country.name} <br>  ${data.id}, ${db}</p>
    <a href="#" class="btn btn-primary">További szerepei</a>
  </div>
</div>`

        }
    }
    } catch (error) {
        alert(error + data.id)
    }
}
felkapott()
kiirfilm()
kiireloado()