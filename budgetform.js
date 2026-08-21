const budgetform = document.querySelector("#budgetform");
const income = document.querySelector("#incomelist");
const outcome = document.querySelector("#outcomelist");
const totalIncome = document.querySelector("#totalIncome");
const totalOutcome = document.querySelector("#totalOutcome");
const totalBalance = document.querySelector("#totalBalance");

let budgetarray = [];

function updateSummary() {
  const incomeAmount = budgetarray
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const outcomAmount = budgetarray
    .filter((t) => t.type === "outcome")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const balance = incomeAmount - outcomAmount;

  totalIncome.textContent = incomeAmount;
  totalOutcome.textContent = outcomAmount;
  totalBalance.textContent = balance;

  const warningMessage = document.querySelector("#warningMessage");
  const balanceContainer = document.querySelector("#balanceContainer");

  if (balance < 0) {
    balanceContainer.className = "stat-value text-error text-2xl";
    warningMessage.classList.remove("hidden");
  } else {
    balanceContainer.className = "stat-value text-primary text-2xl";
    warningMessage.classList.add("hidden");
  }
}

function renderTransactions() {
  income.innerHTML = "";
  outcome.innerHTML = "";
  budgetarray.forEach(function (transaction) {
    const listItem = document.createElement("li");
    listItem.className =
      "flex justify-between items-center bg-base-200/60 p-3 rounded-lg border border-base-300 shadow-sm text-sm";

    const isIncome = transaction.type === "income";
    const amountColor = isIncome
      ? "text-emerald-600 font-bold"
      : "text-rose-600 font-bold";
    const amountSign = isIncome ? "+" : "-";

    listItem.innerHTML = `
      <div class="flex flex-col">
        <span class="font-bold text-base-content">${transaction.name}</span>
        <span class="text-xs text-base-content/60">${transaction.data} | ${transaction.time}</span>
      </div>
      <div class="flex items-center gap-2">
        <span class="${amountColor}">${amountSign}${Number(transaction.amount).toLocaleString()} ฿</span>
      </div>
    `;

    const deleteBtn = document.createElement("button");
    deleteBtn.className =
      "btn btn-ghost btn-xs text-rose-500 hover:bg-rose-100 hover:text-rose-700";
    deleteBtn.textContent = "ลบ";
    deleteBtn.addEventListener("click", function () {
      deleteBudget(transaction.id);
    });

    listItem.querySelector(".flex.items-center").appendChild(deleteBtn);

    isIncome ? income.appendChild(listItem) : outcome.appendChild(listItem);
  });
}
function deleteBudget(id) {
  if (confirm("ต้องการลบข้อมูลนี้หรือไม่")) {
    budgetarray = budgetarray.filter((t) => t.id !== id);
    renderTransactions();
    updateSummary();
  }
}
budgetform.addEventListener("submit", function (submit) {
  submit.preventDefault();
  const name = document.querySelector("#item").value;
  const amount = document.querySelector("#amount").value;
  const date = document.querySelector("#date").value;
  const time = document.querySelector("#time").value;
  const type = document.querySelector("#type").value;

  console.log("amount:", amount, "type:", type);

  const budgetdata = {
    id: crypto.randomUUID(),
    name: name,
    amount: amount,
    data: date,
    time: time,
    type: type,
  };

  budgetarray.push(budgetdata);
  renderTransactions();
  updateSummary();
  budgetform.reset();
});
