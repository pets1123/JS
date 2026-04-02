function tugma1() {
    alert("Salom, Tugma1 bosildi")
}
function tugma2() {
    alert("Salom, Tugma2 bosildi")
}
function tugma3() {
    alert("Salom, Tugma3 bosildi")
}



function qizil() {
    document.body.style.backgroundColor = "red"
}
function yashil() {
    document.body.style.backgroundColor = "green"
}
function kuk() {
    document.body.style.backgroundColor = "blue"
}




function malumot() {
    let ism = prompt("Isming nima?: ")
    let yiling = prompt("Nechinchi yil tugilgansan?: ")
    let yosh = prompt("Yoshing nechida?: ")
    let familiya = prompt("Familyang nima?: ")
    let xabar = `Demak, sening isming ${ism}  familyang ${familiya} ${yiling} yilda tugilgansan va sen ${yosh} yoshga kirgansan!`
    document.querySelector("h4").textContent = xabar;
}



function box() {
    let width = prompt("Eni necha px: ")
    let height = prompt("Bo`yi necha px: ")
    let color = prompt("Rangi qanaqa: ")
    let border = prompt("Atrofi qirralari silliqligi necha px: ")

    let quti = document.querySelector(".box")

    quti.style.width = `${width}px`
    quti.style.height = `${height}px`
    quti.style.backgroundColor = `${color}`
    quti.style.borderRadius = `${border}px`
}