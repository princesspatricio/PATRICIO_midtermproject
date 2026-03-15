let currentUser = null
let currentQuestion = 0
let score = 0
let timerInterval
let timeLeft = 15

const correctSound = new Audio("correct.mp3")
const wrongSound = new Audio("wrong.mp3")

const questions = [

{
question:"What does HTML stand for?",
answers:["Hyper Text Markup Language","Home Tool Markup","Hyperlinks Text"],
correct:0
},

{
question:"Which language styles web pages?",
answers:["HTML","CSS","Python"],
correct:1
},

{
question:"Which language adds interactivity?",
answers:["JavaScript","C++","Java"],
correct:0
},

{
question:"Which tag creates a hyperlink?",
answers:["<link>","<a>","<href>"],
correct:1
},

{
question:"Which CSS property changes text color?",
answers:["font-style","text-color","color"],
correct:2
},

{
question:"Inside which HTML tag do we put JavaScript?",
answers:["<script>","<js>","<javascript>"],
correct:0
},

{
question:"Which symbol is used for comments in JavaScript?",
answers:["//","<!-- -->","##"],
correct:0
},

{
question:"Which HTML element is used for the largest heading?",
answers:["<h1>","<h6>","<heading>"],
correct:0
},

{
question:"Which company developed JavaScript?",
answers:["Microsoft","Netscape","Google"],
correct:1
},

{
question:"Which HTML tag is used for images?",
answers:["<img>","<image>","<pic>"],
correct:0
}

]

function showPage(id){

document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"))

document.getElementById(id).classList.add("active")

}

function signup(){

let user = username.value
let pass = password.value

let users = JSON.parse(localStorage.getItem("users")) || {}

users[user] = pass

localStorage.setItem("users",JSON.stringify(users))

alert("Account created!")

}

function login(){

let user = username.value
let pass = password.value

let users = JSON.parse(localStorage.getItem("users")) || {}

if(users[user] === pass){

currentUser = user
showPage("menuPage")

}else{

alert("Invalid login")

}

}

function logout(){

currentUser = null
showPage("loginPage")

}

function openReview(){
showPage("reviewPage")
}

function openGameMenu(){
showPage("gameMenu")
}

function goMenu(){

clearInterval(timerInterval)
showPage("menuPage")

}

function startQuiz(){

currentQuestion = 0
score = 0

showPage("quizPage")

loadQuestion()

}

function loadQuestion(){

clearInterval(timerInterval)

timeLeft = 15

updateTimer()

timerInterval = setInterval(countdown,1000)

let q = questions[currentQuestion]

document.getElementById("progress").innerText =
"Question " + (currentQuestion+1) + " of " + questions.length

document.getElementById("question").innerText = q.question

const answersDiv = document.getElementById("answers")

answersDiv.innerHTML=""

q.answers.forEach((a,i)=>{

let btn = document.createElement("button")

btn.innerText = a

btn.onclick = ()=>checkAnswer(i,btn)

answersDiv.appendChild(btn)

})

}

function countdown(){

timeLeft--

updateTimer()

if(timeLeft <= 0){

clearInterval(timerInterval)

nextQuestion()

}

}

function updateTimer(){

document.getElementById("timer").innerText = "⏱ " + timeLeft

}

function checkAnswer(i,btn){

clearInterval(timerInterval)

let q = questions[currentQuestion]

if(i === q.correct){

btn.classList.add("correct")
correctSound.play()
score++

}else{

btn.classList.add("wrong")
wrongSound.play()

}

setTimeout(nextQuestion,800)

}

function nextQuestion(){

currentQuestion++

if(currentQuestion < questions.length){

loadQuestion()

}else{

finishQuiz()

}

}

function finishQuiz(){

clearInterval(timerInterval)

document.getElementById("question").innerText = "Quiz Finished!"

document.getElementById("answers").innerHTML = ""

document.getElementById("scoreText").innerText =
"Score: " + score + "/" + questions.length

saveScore()

}

function restartQuiz(){
startQuiz()
}

function saveScore(){

let leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || []

leaderboard.push({
user:currentUser,
score:score
})

leaderboard.sort((a,b)=>b.score-a.score)

leaderboard = leaderboard.slice(0,10)

localStorage.setItem("leaderboard",JSON.stringify(leaderboard))

}

function showLeaderboard(){

showPage("leaderboardPage")

let board = JSON.parse(localStorage.getItem("leaderboard")) || []

leaderboardList.innerHTML=""

board.forEach(p=>{

let li=document.createElement("li")

li.innerText=p.user+" - "+p.score

leaderboardList.appendChild(li)

})

}

function resumeGame(){

showPage("quizPage")
loadQuestion()

}

function recentGame(){

alert("Recent game feature coming soon!")

}