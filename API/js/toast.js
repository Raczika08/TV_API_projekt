var toastElem = document.querySelector("#liveToast")

var toast = new bootstrap.Toast(toastElem, {
    delay: 10000
})
function toastUzenet(uzenet, tipus) {
    document.querySelector(".toast-body").innerHTML = uzenet
    document.querySelector(".toast-header strong").innerHTML = tipus
    toast.show()
}