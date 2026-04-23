
let homecount = 0
let guestcount = 0

let homeEl = document.getElementById("homescore")
let guestEl = document.getElementById("guestscore")

function add1home() {
    homecount += 1
    homeEl.textContent = homecount
}
function add2home() {
    homecount += 2
    homeEl.textContent = homecount
}
function add3home() {
    homecount += 3
    homeEl.textContent = homecount
}

function add1guest() {
    guestcount += 1
    guestEl.textContent = guestcount
}
function add2guest() {
    guestcount += 2
    guestEl.textContent = guestcount
}
function add3guest() {
    guestcount += 3
    guestEl.textContent = guestcount
}