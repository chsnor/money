//get form and inout element
console.log("awe");
const budgetform = document.querySelector("#budgetform");
const income = document.querySelector("#incomelist");
const outcome = document.querySelector("#outcomelist");
const total = document.querySelector("#totalIncome");
income.innerHTML = "";
outcome.innerHTML = "";
total.innerHTML = "";
budgetform.addEventListener("submit", function (submit) {
  event.preventDefault();

  const name = document.querySelector("#item").value;
  const amount = document.querySelector("#amount").value;
  const date = document.querySelector("#date").value;
  const time = document.querySelector("#time").value;
  const type = document.querySelector("#type").value;
  console.log("amount", type);
  if (type == "income") income.innerHTML += `<li>${amount} บาท</li>`;
  else outcome.innerHTML += `<li>${amount} บาท</li>`;
});
