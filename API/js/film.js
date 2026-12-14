var cim = window.location.search;
var i = cim.split("=")[1];

async function kiir() {
    try {
        var response = await fetch("https://api.tvmaze.com/shows/" + i)
        var data = await response.json()
        if (data.name != "Not Found") {
            document.querySelector(".filmCim").innerHTML = data.name
            document.querySelector(".kep").src = data.image.medium
            document.querySelector(".kep").alt = data.name
            document.querySelector(".kep").title = data.name
            document.querySelector(".tipus").innerHTML = data.type
            document.querySelector(".nyelv").innerHTML = data.language
            document.querySelector(".mufaj").innerHTML = ((data.genres="Not found")?"Nincs":data.genres)
            document.querySelector(".time .min").innerHTML = perc + " perc"
            if (data.averageRuntime % 60 >=0) {
                var ora = Math.floor(data.averageRuntime / 60)
                var perc = data.averageRuntime % 60
                document.querySelector(".time .hour").innerHTML = ora + " óra"
                document.querySelector(".time .min").innerHTML = ((perc>0)?(perc+" perc"):"") 
            }else{
                document.querySelector(".time .hour").innerHTML = ""
                document.querySelector(".time .min").innerHTML = data.averageRuntime + " perc"
            }
            document.querySelector(".megjelenes").innerHTML = data.premiered
            document.querySelector(".leiras").innerHTML = data.summary
            document.querySelector("form").innerHTML = `<input type="checkbox" class="form-check-input ms-5 mt-1 pipa" id="exampleCheck${data.id}" ${megnezendo.includes(data.id) ? "checked" : ""}>`

        }
    } catch (error) {
        console.log(error)
    }
}
async function kiireloado() {
    try {
        var response = await fetch("https://api.tvmaze.com/shows/" + i + "/cast")
        var data = await response.json()
        for (let j = 0; j <= data.length; j++) {
            if (data[j].person.name != "Not Found" && data[j].person.country != null && data[j].person.image != null) {

                document.querySelector(".szineszek").innerHTML +=
                    `<div class="card my-3" style="width: 16rem;">
                <img src="${data[j].person.image.medium}" class="card-img-top" alt="${data[j].person.name}" title="${data[j].person.name}">
                <div class="card-body d-flex flex-column">
                    <div>
                        <h3 class="szineszNev">${data[j].person.name}</h3>
                        <h2 class="card-title fs-4">${data[j].character.name}</2>
                    </div>
                    <div class="mt-auto">
                        <button type="button" class="moreInfo gombAlul mt-auto bottom-0" onclick="megnyitas(${data[j].person.id})">További szerepei</button>
                    </div>
                </div>
            </div>`
            }

        }

    } catch (error) {
        console.log(error)
    }
}
kiireloado()
kiir()

function megnyitas(i) {
    window.location.href = "szinesz.html?id=" + i;
};