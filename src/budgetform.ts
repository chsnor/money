const budgetform = document.querySelector("#budgetform");
const income = document.querySelector("#incomelist");
const outcome = document.querySelector("#outcomelist");
const total = document.querySelector("#totalIncome");
if (income) {
  income.innerHTML = "";
}
if (outcome) {
  outcome.innerHTML = "";
}
let budgetarray = [];
budgetform.addEventListener("submit", function (submit) {
  event.preventDefault();
  const name = document.querySelector("#item").value;
  const amount = document.querySelector("#amount").value;
  const date = document.querySelector("#date").value;
  const time = document.querySelector("#time").value;
  const type = document.querySelector("#type").value;
  console.log("amount", type);
  const budgetdata = {
    name: name,
    amount: amount,
    data: date,
    time: time,
    type: type,
  };
  budgetarray.push(budgetdata);
  console.log(budgetarray);
  
  if (type == "income") income.innerHTML += `<li>${amount} บาท</li>`;
  else outcome.innerHTML += `<li>${amount} บาท</li>`;
});
