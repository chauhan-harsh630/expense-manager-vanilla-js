const titleinput = document.getElementById("title");
const amountinput = document.getElementById("amount");
const typeSelecat = document.getElementById("type");
const addBtn = document.getElementById("addBtn");
const transactionList = document.getElementById("transactionList");
const displaybalance = document.getElementById("total");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

//save data
function saveToLocalaStorage() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

//calculate total

function calculate() {
    let total = 0;
    transactions.forEach(txn => {
        if (txn.type === "income") {
            total += txn.amount;
        } else {
            total -= txn.amount;
        }
    });
    displaybalance.textContent = `₹${total}`;
}

//Rander transcation

function randerTransaction() {
    transactionList.innerHTML = "";

    transactions.forEach((txn, index) => {

        const row = document.createElement("tr");

        row.innerHTML = `<td>${index + 1}</td>
        <td>${txn.title}</td>
        <td>${txn.amount}</td>
        <td>${txn.type}</td>
        <td>
        <button onclick = "deletebtn(${txn.id})">Delete</button>
        </td>`;

        transactionList.appendChild(row);
    });
    calculate();
}

//Add transaction

function addTransaction() {
    const title = titleinput.value.trim();
    const amount = Number(amountinput.value);
    const type = typeSelecat.value;
    if (title === "" || amount <= 0) {
        alert("Please enter valid data");
        return;
    }
    const transaction = {
        id: Date.now(),
        title,
        amount,
        type
    };
    transactions.push(transaction);
    saveToLocalaStorage();
    randerTransaction();

    //clear input
    titleinput.value = "";
    amountinput.value = ""
}

//delete button

function deletebtn(id) {
    transactions = transactions.filter(tex => tex.id !== id);
    saveToLocalaStorage();
    randerTransaction();
}

addBtn.addEventListener("click", addTransaction);

randerTransaction();

