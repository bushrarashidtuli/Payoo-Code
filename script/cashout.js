document.getElementById("cashout-btn").addEventListener("click", function () {
  // 1. get the agent number & validate
  const cashoutNumber = getValueFromInput("cashout-number");
  if (cashoutNumber.length != 11) {
    alert("Invalid Agent Number");
    return;
  }
  // 2. get the amount
  const cashoutAmount = getValueFromInput("cashout-amount");
  // 3. get current balance
  const currentBalance = getBalance();
  // 4. calculate new balance
  const newBalance = currentBalance - Number(cashoutAmount);
  console.log(newBalance);
  if (newBalance < 0) {
    alert("Invalid Amount");
    return;
  }
  const pin = getValueFromInput("cashout-pin");
  if (pin === "1234") {
    // 5-1. true:: show an alert > set balance
    alert("Cashout Successful");
    console.log("new balance", newBalance);
    setBalance(newBalance);

    // Copied from chatGPT
    saveTransaction({
      type: "Cashout",
      details: `Cashout ${cashoutAmount} TAKA from ${cashoutNumber}`,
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
    Cashout ${cashoutAmount} TAKA Success From ${cashoutNumber} at ${new Date()}
    </div>`;

    // 4. history container e newDiv append korbo
    history.append(newHistory);
  } else {
    // 5-2. false:: show an error alert > return
    alert("Invalid Pin");
    return;
  }
});

// document.getElementById("cashout-btn").addEventListener("click", function () {
//   // 1. get the agent number & validate
//   const cashoutNumberInput = document.getElementById("cashout-number");
//   const cashoutNumber = cashoutNumberInput.value;
//   console.log(cashoutNumber);
//   if(cashoutNumber.length !=11){
//     alert("Invalid Agent Number")
//     return
//   }

//   // 2. get the amount
//   const cashoutAmountInput = document.getElementById("cashout-amount");
//   const cashoutAmount = cashoutAmountInput.value;
//   console.log(cashoutAmount);

//   // 3. get current balance
//   const balanceInput = document.getElementById("balance");
//   const balance = balanceInput.innerText;
//   console.log(balance);

//   // 4. calculate new balance
//   const newBalance = Number(balance) - Number(cashoutAmount);
//   if (newBalance < 0) {
//     alert("Invalid Amount");
//     return;
//   }

//   // 5. get the pin and verify
//   const cashoutPinInput = document.getElementById("cashout-pin");
//   const pin = cashoutPinInput.value;
//   if (pin === "1234") {
//     // 5-1. true:: show an alert > set balance
//     alert("Cashout Successful");
//     console.log("new balance", newBalance);
//     balanceInput.innerText = newBalance;
//   } else {
//     // 5-2. false:: show an error alert > return
//     alert("Invalid Pin");
//     return;
//   }
// });
