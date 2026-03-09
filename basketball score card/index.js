let homeScore = document.getElementById("score")
let guestScore = document.getElementById("score-2")
let count = 0

function addonehome(){
    count +=1
    homeScore.textContent = count
}
function addtwohome(){
    count +=2
    homeScore.textContent = count
}
function addthreehome(){
    count +=3
    homeScore.textContent = count
}


function addoneguest(){
    count += 1
    guestScore.textContent = count
}
function addtwoguest(){
    count += 2
    guestScore.textContent = count
}
function addthreeguest(){
    count += 3
    guestScore.textContent = count
}


function reset(){
    count = 0
    guestScore.textContent = count
    homeScore.textContent = count
}