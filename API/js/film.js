var cim = window.location.search;
var i = cim.split("=")[1];

async function kiir() {
    try {
        var response = await fetch("https://api.tvmaze.com/shows/" + i)
        var data = await response.json()
        if (data.name != "Not Found") {
            document.querySelector(".film").innerHTML += 
            `<div class="card my-3" style="width: 16rem;">
                <p><img src="${data.image.medium}" class="card-img-top" alt="${data.name}" title="${data.name}"></img> <span class="csillag"> ${data.rating.average} <i class="bi bi-star-fill"></i><span></p>
                
                <div class="card-body pt-0">  
                        <div>
                            <h3 class="filmCim">${data.name}</h3>
                            <h2 class="card-title">Megjelenés dátuma: ${data.premiered}</h2>
                        </div>
                    <div class="d-flex justify-content-between">
                            <button type="button" class="moreInfo">Több infó</button>
                            <form>
                                <div class="mb-3 form-check">
                                    <input type="checkbox" class="form-check-input mt-1 pipa" id="exampleCheck1">
                                </div>
                            </form>
                    </div>
                </div>
            </div>`
        }
    } catch (error) {
        alert("Hiba"+error)
    }
}
kiir()