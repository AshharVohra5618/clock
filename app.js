
setTimeout(function hello(){
    console.log(2)
},1000)
console.log(1)


var divDay = document.getElementById('div1')
var divHour = document.getElementById('div2')
var divMin = document.getElementById('div3')
var divSec = document.getElementById('div4')

var sec = 0
var min = 0
var hour = 0
var day = 0


var countdownFunction = setInterval(function foo() {
    sec++
    
    if (sec == 60){
        sec = 0
        min++
    }

    if (min == 60){
 min = 0
    hour++
    }

    if (hour == 24){
        hour = 0
        day++
    }
       divSec.innerHTML = sec < 10 ? "0" + sec : sec
    divMin.innerHTML = min < 10 ? "0" + min : min
    divHour.innerHTML = hour < 10 ? "0" + hour : hour
    divDay.innerHTML = day
},1000 )