var szineszek = []
async function kiireloado() {
    var db = 0
    var i = 0
    try {
        while (db <= 119) {
            i++
            var response = await fetch("https://api.tvmaze.com/people/" + i)
            var data = await response.json()
            if (data.name != "Not Found" && data.country != null && data.image != null) {
                db++
                szineszek.push(data)
                document.querySelector(".szineszek").innerHTML +=
                    `<div class="card my-3" style="width: 16rem;">
                <img src="${data.image.medium}" class="card-img-top" alt="${data.name}" title="${data.name}">
                <div class="card-body">
                    <div>
                        <h3 class="szineszNev">${data.name}</h3>
                        <h2 class="card-title">${data.country.name}</2>
                    </div>
                    <div>
                        <button type="button" class="moreInfo"  onclick="megnyitas(${data.id})">További szerepei</button>
                    </div>
                </div>
            </div>`
            }
        }
        kereses()
    } catch (error) {
        console.log(error + data.id)
    }
}
function kereses() {
    var szoveg = document.querySelector(".filmKereso").value.toLowerCase().trim()
    var van=false
    document.querySelector(".szineszek").innerHTML = " "
    for (let i = 0; i < szineszek.length; i++) {
        if (szineszek[i].name.trim().toLowerCase().includes(szoveg)) {
            van=true
            document.querySelector(".szineszek").innerHTML += `<div class="card my-3" style="width: 16rem;">
                <img src="${szineszek[i].image.medium}" class="card-img-top" alt="${szineszek[i].name}" title="${szineszek[i].name}">
                <div class="card-body">
                    <div>
                        <h3 class="szineszNev">${szineszek[i].name}</h3>
                        <h2 class="card-title">${szineszek[i].country.name}</h2>
                    </div>
                    <div>
                        <button type="button" class="moreInfo mt-auto bottom-0"  onclick="megnyitas(${szineszek[i].id})">További szerepei</button>
                    </div>
                </div>
            </div>`
        }
    }
    if (!van) {
        document.querySelector(".szineszek").innerHTML = `<p class="fs-2"><strong>Nincs</strong> a szűrésnek megfelelő adat!</p>`
    }
}
kiireloado()
document.querySelector(".filmKereso").addEventListener('input', () => {
    kereses()
})
function megnyitas(i) {
    window.location.href = "szinesz.html?id=" + i;
};