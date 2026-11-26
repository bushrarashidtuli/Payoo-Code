document.getElementById("add-money-btn").addEventListener("click", function () {
  // 1. get bank account
  const bankAccount = getValueFromInput("add-money-bank");
  if (bankAccount == "Select Bank") {
    alert("Please Select A Bank.");
    return;
  }
  // 2. get bank account number
  const accno = getValueFromInput("add-money-number");
  if (accno.length != 11) {
    alert("Invalid Account No");
    return;
  }
  // 3. get amount
  const amount = getValueFromInput("add-money-amount");
  const currentBalance = getBalance();
  const newBalance = currentBalance + Number(amount);
  const pin = getValueFromInput("add-money-pin");
  if (pin == "1234") {
    alert(`Add Money Success From ${bankAccount} at ${new Date()}`);
    setBalance(newBalance);

    // Copied from ChatGPT
    saveTransaction({
      type: "Add Money",
      details: `Added ${amount} TAKA from ${bankAccount}, account: ${accno}`,
      date: new Date().toLocaleString(),
    });

    showTransactionHistory();

    
    // 1. history-container k dhore niye ashbo
    const history = document.getElementById("history-container");

    // 2. new div create korbo
    const newHistory = document.createElement("div");

    // 3. new div innerHTML e add korbo
    newHistory.innerHTML = `
    <div class="transection-card p-5 bg-base-100">
    Add Money Success From ${bankAccount}, acc-no ${accno} at ${new Date()}
    </div>`;

    // 4. history container e newDiv append korbo
    history.append(newHistory);
  } else {
    alert("Invalid Pin");
    return;
  }
});
