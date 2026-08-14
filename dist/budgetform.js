const budgetform = document.querySelector("#budgetform");
const income = document.querySelector("#incomelist");
const outcome = document.querySelector("#outcomelist");
const transactionlist = document.querySelector("#transactionlist")
const total = document.querySelector("#totalIncome");
income.innerHTML = '';
outcome.innerHTML = '';
let budgetarray = [];
function renderbudget(){
    transactionlist.innerHTML = ""
    budgetarray.forEach(function (transaction){
       const listitem = document.createElement('li');
       listitem.textcontent = `${transaction.amount}`
       console.log(transaction.amount);
       
    })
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
    renderbudget()
});








export {};
//# sourceMappingURL=budgetform.js.map