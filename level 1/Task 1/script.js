function changeColor() {
  document.body.style.backgroundColor = "lightblue";
}

function addNumbers() {
  let n1 = document.getElementById("num1").value;
  let n2 = document.getElementById("num2").value;

  let sum = Number(n1) + Number(n2);

  document.getElementById("result").innerText = "Result: " + sum;
}

function showName() {
  let name = document.querySelector('input[type="text"]').value;
  let email = document.querySelector('input[type="email"]').value;
  alert("Hello, " + name + " (" + email + ")!");

  document.getElementById("result").innerText = "Hello, " + name + " (" + email + ")!"; 
}