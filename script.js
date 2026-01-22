

var btn = document.querySelector('button')
var main = document.querySelector('main')

btn.addEventListener('click',function(){

    var arr = [
  "Keep going, you’re doing better than you think.",
  "Small steps every day lead to big results.",
  "Discipline will take you where motivation can’t.",
  "Don’t stop until you’re proud.",
  "Your future self will thank you.",
  "Consistency beats talent.",
  "Hard work always pays off.",
  "You didn’t come this far to quit.",
  "Focus. Grind. Repeat.",
  "Dream big, start small, act now.",
  "No excuses, just results.",
  "Progress over perfection.",
  "Believe in yourself even on bad days.",
  "Pain today, strength tomorrow.",
  "Stay hungry. Stay focused.",
  "One day or day one — you decide.",
  "Make yourself proud.",
  "Success is built in silence.",
  "Do it even when you don’t feel like it.",
  "Your only limit is your mindset."
];

    var h1 = document.createElement('h1')

    var randomtext = (Math.floor(Math.random()*arr.length))

    h1.innerHTML = arr[randomtext]
    // h1.innerHTML='hello'
    
    var c1 = Math.floor(Math.random()*256)
    var c2 = Math.floor(Math.random()*256)
    var c3 = Math.floor(Math.random()*256)

    var x = Math.random()*100
    var y = Math.random()*100

    h1.style.top = y+'%'
    h1.style.left = x+'%'
    h1.style.fontSize = '30px'
    h1.style.position = 'absolute'
    h1.style.color = `rgb(${c1},${c2},${c3})`  

    main.appendChild(h1)

    // console.log(arr[randomtext])


})