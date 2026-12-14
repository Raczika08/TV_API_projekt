
async function kiIr() {
    try {
        var response = await fetch("https://reeldev.hu/api/6b0fe0c0668e4613363933/GeZsoMegnezendo")
        var data = await response.json()
        document.querySelector(".filmek").innerHTML = ""
        if (data.length > 0) {
            for (let i = 0; i < data.length; i++) {
                document.querySelector(".filmek").innerHTML += `
                    <div class="card my-3 d-flex flex-column" style="width: 16rem; height: 560px;">
                        <p><img src="${data[i].kep}" class="card-img-top" alt="${data[i].nev}" title="${data[i].nev}"></img> <span class="csillag"> ${data[i].ertekeles} <i class="bi bi-star-fill"></i><span></p>
                        <div class="card-body pt-0 d-flex flex-column">  
                            <div>
                                <h3 class="filmCim">${data[i].nev}</h3>
                                <h2 class="card-title">Megjelenés dátuma: ${data[i].premier}</h2>
                            </div>
                            <div class="d-flex justify-content-between mt-auto bottom-0">
                                    <button type="button" class="moreInfo" onclick="megnyitas(${data[i].filmId})">Több infó</button>
                                    <form>
                                        <div class="mb-3 form-check">
                                            <input type="checkbox" class="form-check-input mt-1 pipa" id="exampleCheck${data[i].id}" checked>
                                        </div>
                                    </form>
                            </div>
                        </div>
                    </div>`
            }
        } else {
            document.querySelector(".filmek").innerHTML = `<p> <strong>Nincs </strong>mentett film!</p>`
        }

    } catch (error) {
        console.log("hiba" + error)
    }
}
kiIr()

function megnyitas(i) {
    window.location.href = "film.html?id=" + i;
};