var cim = window.location.search;
var i = cim.split("=")[1];

async function kiir() {
    try {
        var response = await fetch("https://api.tvmaze.com/people/" + i)
        var data = await response.json()
        if (data.name != "Not Found") {
            document.querySelector(".szinesz").innerHTML = data.name
            document.querySelector(".kep").src = data.image.medium
            document.querySelector(".kep").alt = data.name
            document.querySelector(".kep").title = data.name
            document.querySelector(".gender").innerHTML = data.gender
            document.querySelector(".szulEv").innerHTML = data.birthday
            document.querySelector(".szulHely").innerHTML = data.country.name
            if (data.deathday == null) {
                var d = new Date()
                var szulEv = data.birthday.split("-")
                var kor = d.getFullYear() - szulEv[0]
                if (d.getMonth() + 1 < szulEv[1] || (d.getMonth() + 1 == szulEv[1])&& d.getDate() < szulEv[2]) {
                    kor--
                }
                document.querySelector(".halal").innerHTML = "<strong>Kor: <strong> <span>"+ kor +" éves<span>"
            } else {
                document.querySelector(".halal span").innerHTML = data.deathday
            }
        }
    } catch (error) {
        console.log("Hiba" + error)
    }
}
async function kiIrFilmek() {
    try {
        var response = await fetch("https://api.tvmaze.com/people/" + i + "?embed=castcredits")
        var data = await response.json()
        var filmek = data._embedded.castcredits
        for (let j = 0; j < filmek.length; j++) {
            if (filmek[j]._links.show.href != null && filmek[j]._links.show.name != null && filmek[j]._links.character.href != null && filmek[j]._links.character.name != null) {
                var linkfilm = filmek[j]._links.show.href
                try {
                    var responseShow = await fetch(linkfilm)
                    var dataShow = await responseShow.json()
                    document.querySelector(".filmek").innerHTML += `
                        <div class="card my-3 d-flex flex-column" style="width: 16rem; height: 558px;">
                            <p><img src="${dataShow.image.medium}" class="card-img-top" alt="${dataShow.name}" title="${dataShow.name}"></img> <span class="csillag"> ${((dataShow.rating.average!=null)?(dataShow.rating.average):0)} <i class="bi bi-star-fill"></i><span></p>
                            <div class="card-body pt-0 d-flex flex-column">  
                                <div>
                                    <h3 class="filmCim">${dataShow.name}</h3>
                                    <h2 class="card-title">Megjelenés dátuma: ${dataShow.premiered}</h2>
                                </div>
                                <div class="d-flex justify-content-between mt-auto bottom-0">
                                        <button type="button" class="moreInfo" onclick="megnyitas(${dataShow.id})">Több infó</button>
                                        <form>
                                            <div class="mb-3 form-check">
                                                <input type="checkbox" class="form-check-input mt-1 pipa" id="exampleCheck${dataShow.id}" ${megnezendo.includes(dataShow.id) ? "checked" : ""}>
                                            </div>
                                        </form>
                                </div>
                            </div>
                        </div>`
                } catch (error) {
                    console.log(error)
                }
            }
        }
    } catch (error) {
        console.log(error)
    }
}
kiIrFilmek()
kiir()

function megnyitas(i) {
    window.location.href = "film.html?id=" + i;
};