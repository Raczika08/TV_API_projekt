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
    } catch (error) {
        alert(error + data.id)
    }
}
kiireloado()

function megnyitas(i) {
    window.location.href = "szinesz.html?id=" + i;
};