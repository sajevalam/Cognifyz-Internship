
// 1. Change Background Color
function changeColor() {
  document.body.style.backgroundColor = "lightyellow";
}

// 2. Greeting based on time
function showGreeting() {
  let hour = new Date().getHours();

  if (hour < 12) {
    alert("Good Morning 🌅");
  } else if (hour < 18) {
    alert("Good Afternoon ☀️");
  } else {
    alert("Good Evening 🌙");
  }
}

// 3. Calculator
function addNumbers() {
  let n1 = document.getElementById("num1").value;
  let n2 = document.getElementById("num2").value;

  let sum = Number(n1) + Number(n2);

  document.getElementById("result").innerText = "Result: " + sum;
}