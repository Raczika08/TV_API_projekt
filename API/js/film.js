
document.querySelector(".moreInfo").addEventListener('click', async (index)=>{
    try {
         var response = await fetch("https://api.tvmaze.com/shows/" + index)
        var data = await response.json()
        if (data.name != "Not Found") {
            db++
            document.querySelector(".filmek").innerHTML += ``
        }
    } catch (error) {
        alert("Hiba"+error)
    }
})
