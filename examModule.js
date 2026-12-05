let timer = document.querySelector("#timer");
let question = document.querySelector("#question");

let username = localStorage.getItem("username");
let examtype = localStorage.getItem("type");
let currQuesNo = localStorage.getItem("currQuesNo");
let questionAnswers = JSON.parse(localStorage.getItem("answers")) || {};

let questions;

var xhr = new XMLHttpRequest();
xhr.open("GET", "./questions.json");
xhr.send("");

let createAnswer = (text) => {
  let answer = document.createElement("div");
  answer.className = "answer";
  let option = document.createElement("input");
  option.type = "radio";
  option.name = "option";
  option.value = text;

  if (questionAnswers[currQuesNo.toString()] == text) option.checked = true;

  let span = document.createElement("span");
  span.innerText = text;

  answer.appendChild(option);
  answer.appendChild(span);

  option.addEventListener("change", () => {
    questionAnswers[currQuesNo.toString()] = text;
    localStorage.setItem("answers", JSON.stringify(questionAnswers));
  });
  return answer;
};

let getQuestion = () => {
  let currentQuestion;
  if (examtype == "Multiple Choice")
    currentQuestion = questions.multipleChoiceQuestions[currQuesNo - 1];
  else currentQuestion = questions.trueFalseQuestions[currQuesNo - 1];
  return currentQuestion;
};

let finishExam = () => {
  let totalDegrees = 0,
    userDegrees = 0;
  let currentQuestions;
  if (examtype == "Multiple Choice")
    currentQuestions = questions.multipleChoiceQuestions;
  else currentQuestions = questions.trueFalseQuestions;

  for (let q of currentQuestions) {
    totalDegrees += q.difficulty;
    userDegrees += questionAnswers[q.id] == q.answer ? q.difficulty : 0;
  }
  console.log(userDegrees, totalDegrees);
  let score = ((userDegrees / totalDegrees) * 100).toPrecision(2);
  localStorage.setItem("score", score);
  window.open("http://127.0.0.1:5500/finish-page.html", "_self");
};

let displayQuestion = (currentQuestion) => {
  question.replaceChildren();
  let questionText = document.createElement("h4");
  questionText.innerHTML = `${currentQuestion.id}. ${currentQuestion.question}`;

  question.appendChild(questionText);
  let answers = document.createElement("div");
  answers.className = "answers";
  if (examtype == "Multiple Choice") {
    for (let i = 0; i < currentQuestion.options.length; i++) {
      let answer = createAnswer(currentQuestion.options[i]);
      answers.appendChild(answer);
    }
  } else {
    let answerT = createAnswer("true");
    let answerF = createAnswer("false");
    answers.appendChild(answerT);
    answers.appendChild(answerF);
  }
  question.appendChild(answers);
  let div = document.createElement("div");
  div.className = "buttons";
  let nextBtn = document.createElement("Button");
  nextBtn.className = "next";
  nextBtn.innerText = currQuesNo != 20 ? "Next" : "Finish";

  let prevBtn = document.createElement("Button");
  prevBtn.className = "prev";
  prevBtn.innerText = "Previous";

  div.appendChild(prevBtn);
  div.appendChild(nextBtn);
  question.appendChild(div);

  prevBtn.addEventListener("click", () => {
    if (currQuesNo == 1) return;
    currQuesNo--;
    localStorage.setItem("currQuesNo", currQuesNo);
    let currentQuestion = getQuestion();
    displayQuestion(currentQuestion);
  });

  nextBtn.addEventListener("click", () => {
    if (currQuesNo == 20) {
      finishExam();
      console.log("hh");
    }
    currQuesNo++;
    localStorage.setItem("currQuesNo", currQuesNo);
    let currentQuestion = getQuestion();
    displayQuestion(currentQuestion);
  });
};

xhr.onreadystatechange = function () {
  if (xhr.readyState == 4 && xhr.status == 200) {
    questions = JSON.parse(xhr.responseText);
    // let username=localStorage.getItem("username");
    if (!username || !examtype) {
      alert("You need to register with your name first!");
      window.open("http://127.0.0.1:5500/start.html", "_self");
      return;
    }
    let score = localStorage.getItem("score");
    let remTime = localStorage.getItem("remTime");
    if (score != 0 || remTime <= 0) {
      window.open("http://127.0.0.1:5500/finish-page.html", "_self");
      return;
    }
    //Update Timer
    timer.innerHTML = `<h5>Remaining Time : ${Math.floor(remTime / 60)} : ${Math.floor(remTime % 60) == 0 ? "00" : Math.floor(remTime % 60)}</h5>`;

    let user = setInterval(() => {
      remTime--;
      localStorage.setItem("remTime", remTime);
      if (remTime == 0) {
        finishExam();
      }
      timer.innerHTML = `<h5>Remaining Time : ${Math.floor(remTime / 60)} : ${Math.floor(remTime % 60) == 0 ? "00" : Math.floor(remTime % 60)}</h5>`;
    }, 1000);

    let currentQuestion = getQuestion();
    displayQuestion(currentQuestion);
  }
};
