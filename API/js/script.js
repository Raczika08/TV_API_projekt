async function felkapott() {
    var db = 0
    var i = 0
    try {
        while (db <= 5) {
        i++
        var response = await fetch("https://api.tvmaze.com/shows/" + i)
        var data = await response.json()
        if (data.name != "Not Found") {
                db++
                if (db == 1) {
                    document.querySelector(".carousel-inner").innerHTML +=`
                    <div class="carousel-item active">
                        <div class="card my-3 mx-auto" style="width: 16rem;">
                            <p><img src="${data.image.medium}" class="card-img-top" alt="${data.name}" title="${data.name}"></img> <span class="csillag"> ${data.rating.average} <i class="bi bi-star-fill"></i><span></p>
                            <h5 class="filmCim">${data.name}</h5>
                            <div class="card-body pt-0">  
                                <div class="w-50">
                                    <h2 class="card-title w-100">Megjelenés dátuma: ${data.premiered}</h2>
                                </div>
                                <div class="d-flex justify-content-between">
                                    <button type="button" class="btn btn-info">Több infó</button>
                                    <form>
                                        <div class="mb-3 form-check">
                                            <input type="checkbox" class="form-check-input mt-1" id="exampleCheck1">
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                    `
                } else{
                    document.querySelector(".carousel-inner").innerHTML += `
                    <div class="carousel-item">
                        <div class="card my-3 mx-auto" style="width: 16rem;">
                            <p><img src="${data.image.medium}" class="card-img-top" alt="${data.name}" title="${data.name}"></img> <span class="csillag"> ${data.rating.average} <i class="bi bi-star-fill"></i><span></p>
                            <h5 class="filmCim">${data.name}</h5>
                            <div class="card-body pt-0">  
                                <div class="w-50">
                                    <h2 class="card-title w-100">Megjelenés dátuma: ${data.premiered}</h2>
                                </div>
                                <div class="d-flex justify-content-between">
                                    <button type="button" class="btn btn-info">Több infó</button>
                                    <form>
                                        <div class="mb-3 form-check">
                                            <input type="checkbox" class="form-check-input mt-1" id="exampleCheck1">
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                    `
                }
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
                <h5 class="filmCim">${data.name}</h5>
                <div class="card-body pt-0">  
                        <div class="w-50">
                            <h2 class="card-title w-100">Megjelenés dátuma: ${data.premiered}</h2>
                        </div>
                    <div class="d-flex justify-content-between">
                            <button type="button" class="btn btn-info">Több infó</button>
                            <form>
                                <div class="mb-3 form-check">
                                    <input type="checkbox" class="form-check-input mt-1" id="exampleCheck1">
                                </div>
                            </form>
                    </div>
                </div>
            </div>`
        }
        document.querySelector(".osszesFilmDb").innerHTML=db
    }
    } catch (error) {
        alert(error)
    }
}
kiirfilm()


felkapott()

