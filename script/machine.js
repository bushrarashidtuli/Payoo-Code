console.log("machine added");

// machine id -> input value
function getValueFromInput(id) {
  const input = document.getElementById(id);
  const value = input.value;
  console.log(id, value);
  return value;
}

// machine --> balance
function getBalance() {
  const balanceElement = document.getElementById("balance");
  const balance = balanceElement.innerText;
  console.log("current balance", Number(balance));
  return Number(balance);
}

// machine value --> set Balance
function setBalance(value) {
  const balanceElement = document.getElementById("balance");
  balanceElement.innerText = value;
}

// machine id > hide all > show id
function showOnly(id) {
  const addMoney = document.getElementById("add-money");
  const cashout = document.getElementById("casout");
  const history = document.getElementById("history");
  // console.log(`add-money- ${addMoney}, Cashout- ${cashout}`);
  // shobai k hide kore dao
  addMoney.classList.add("hidden");
  cashout.classList.add("hidden");
  history.classList.add("hidden");

  // Id wala element ta k tumi show kore dao
  const selected = document.getElementById(id);
  selected.classList.remove("hidden");
}


// Save transaction to localStorage (Copied from ChatGPT)
function saveTransaction(transaction) {
  const transactions = JSON.parse(localStorage.getItem("transactions")) || [];

  transactions.push(transaction);

  localStorage.setItem("transactions", JSON.stringify(transactions));
}

// Display transaction history
function showTransactionHistory() {
  const transactions = JSON.parse(localStorage.getItem("transactions")) || [];

  const history = document.getElementById("history-container");

  history.innerHTML = "";

  for (const transaction of transactions) {
    const newHistory = document.createElement("div");

    newHistory.innerHTML = `
      <div class="transaction-card p-5 bg-base-100 rounded-xl shadow">
        <h3 class="font-bold">${transaction.type}</h3>
        <p>${transaction.details}</p>
        <p class="text-sm text-gray-500">${transaction.date}</p>
      </div>
    `;

    history.append(newHistory);
  }
}

// Load transactions when page loads
showTransactionHistory();
