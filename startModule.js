let startBtn = document.querySelector("#startBtn");

let username = document.querySelector("#username");
let examType = document.querySelector("#examType");

startBtn.addEventListener("click", () => {
  var valid = false;
  var str = username.value;

  if (str != null && str != undefined && str.trim() != "") {
    str = str.trim();
    var devided = str.split(" ");
    var valid2 = true;
    for (let el of devided) {
      if (el.length == 0) continue;
      if (
        el.match(/[a-zA-Z]/g) == null ||
        el.match(/[a-zA-Z]/g).length != el.length
      ) {
        valid2 = false;
        break;
      }
    }
    if (valid2) valid = true;
  }
  if (valid == false) {
    alert("Please enter a valid name!!");
    return;
  }

  if (
    localStorage.getItem("username") &&
    localStorage.getItem("username") == str
  ) {
    window.open("http://127.0.0.1:5500/exam.html", "_self");
    console.log("xx");
    return;
  }
  console.log("kk");
  localStorage.setItem("username", str);
  localStorage.setItem("type", examType.value);
  localStorage.setItem("currQuesNo", 1);
  localStorage.setItem("score", 0);
  localStorage.setItem("remTime", 5 * 60);
  localStorage.setItem("answers", JSON.stringify({}));

  window.open("http://127.0.0.1:5500/exam.html", "_self");

  //   window.open("D:\\ITI\\ES6\\Exam sys\\exam.html", "_self");
});
