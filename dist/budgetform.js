const budgetform = document.querySelector("#budgetform");
const transactionlist = document.querySelector("#transactionlist");
const totalIncome = document.querySelector("#totalIncome");
let budgetarray = [];
function renderbudget() {
    transactionlist.innerHTML = "";
    let total = 0;
    budgetarray.forEach(function (item) {
        if (item.type === "income") {
            total += item.amount;
        }
        else {
            total -= item.amount;
        }
        const listitem = document.createElement("ul");
        listitem.textContent = `${item.name} - ${item.amount} บาท (${item.type}) [${item.data} ${item.time}]`;
        transactionlist.appendChild(listitem);
    });
    if (totalIncome) {
        totalIncome.textContent = total;
    }
}
budgetform.addEventListener("submit", function (submit) {
    submit.preventDefault();
    const name = document.querySelector("#item").value;
    const amount = Number(document.querySelector("#amount").value);
    const date = document.querySelector("#date").value;
    const time = document.querySelector("#time").value;
    const type = document.querySelector("#type").value;
    const budgetdata = {
        name: name,
        amount: amount,
        data: date,
        time: time,
        type: type,
    };
    budgetarray.push(budgetdata);
    console.log(budgetarray);
    renderbudget();
    budgetform.reset();
});
export {};
//# sourceMappingURL=budgetform.js.map