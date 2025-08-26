const validPin = 1234;
const validPhoneNumber = 12345678910;
const transactionsData = []
// function to get input values
function getInputValueNumber(id) {
  const inputField = document.getElementById(id);
  const inputFieldValue = inputField.value;
  const inputFieldValueNumber = parseInt(inputFieldValue);
  return inputFieldValueNumber;
}

function getInputValue(id) {
  const inputField = document.getElementById(id);
  const inputFieldValue = inputField.value;
  return inputFieldValue;
}

// function to get InnerText
function getInnerText(id) {
  const element = document.getElementById(id);
  const elementValue = element.innerText;
  const elementValueNumber = parseInt(elementValue);
  return elementValueNumber;
}

// function to set inner text
function setInnerText(value) {
  const availableBalanceElement = document.getElementById("available-balance");
  availableBalanceElement.innerText = value;
}

// function to toggle
function handleToggle(id) {
  const forms = document.getElementsByClassName("form");
  for (const form of forms) {
    form.style.display = "none";
  }
  document.getElementById(id).style.display = "block";
}

// function to toggle buttons
function handleButtonToggle(id) {
  const formBtns = document.getElementsByClassName("form-btn");
  for (const btn of formBtns) {
    btn.classList.remove("border-[#0874f2]", "bg-[#0874f20d]");
    btn.classList.add("border-gray-300");
  }
  document.getElementById(id).classList.remove("border-gray-300");
  document
    .getElementById(id)
    .classList.add("border-[#0874f2]", "bg-[#0874f20d]");
}

// add money feature
document
  .getElementById("add-money-btn")
  .addEventListener("click", function (e) {
    e.preventDefault();
    const bank = getInputValue("bank");
    const accountNumber = parseInt(
      document.getElementById("account-number").value
    );
    const pinNumber = getInputValueNumber("add-pin");
    const addAmount = getInputValueNumber("add-amount");
    if(addAmount<= 0){
      alert('invalid amount')
      return
    }
    const addAmountValueConverted = parseInt(addAmount);

    const availableBalance = getInnerText("available-balance");

    if (accountNumber !== validPhoneNumber) {
      alert("fone number valo koy ra deo");
      return;
    }
    if (pinNumber !== validPin) {
      alert("pin number");
      return;
    }

    const addTheElement = availableBalance + addAmountValueConverted;
    setInnerText(addTheElement);
    const data = {
      name: "Add Money",
      date: new Date().toLocaleTimeString(),
    }
    transactionsData.push(data)
    console.log(transactionsData)

  });





// cashout money feature
document.getElementById("withdraw-btn").addEventListener("click", function (e) {
  e.preventDefault();
  const accountNumber = getInputValueNumber("Account-number");
  const pinNumber = getInputValueNumber("pin-number");
  const amount = parseInt(document.getElementById("Amount-number").value);
  const availableBalance = getInnerText("available-balance");

  if(amount <= 0 || amount>availableBalance ){
    alert('invalid amount')
    return 
  }transactionsContainer.innerText = ''

  if(amount  )

  if (accountNumber.length <= 11) {
    alert("11 dijit fone number");
    return;
  }
  if (pinNumber !== validPin) {
    alert("valid pin");
    return;
  }
  const mynas = availableBalance - amount;
  setInnerText(mynas);

     const data = {
      name: "Cash Out",
      date: new Date().toLocaleTimeString(),
    }
    transactionsData.push(data)
    console.log(transactionsData)
});

// Transfer money
document.getElementById("send-now").addEventListener("click", function (e) {
  e.preventDefault();
  const amount = getInputValueNumber("amount");
  const availableBalance = document.getElementById("available-balance").innerText;
  const pin = getInputValueNumber("pin-number");

  // if(pin !== validPin){
  //     alert('valid pin den ')
  //     return
  // }

  const myNas = availableBalance - amount;
  setInnerText(myNas);
});

// Get Bonus
// document.getElementById();


document.getElementById('transactions-button').addEventListener('click', function(e){
  console.log('transactions-button click')
  const transactionsContainer = document.getElementById('transaction-container')
  transactionsContainer.innerText = ''

  for(const data of transactionsData){
    const div = document.createElement ('div')
    div.innerHTML = `
    <div class=" bg-white flex justify-between items-center  p-3 rounded-xl">
                        <div class="flex  items-center">
                            <div class=" bg-[#0808080d] p-3 rounded-full">
                                <img class="mx-auto" src="./assets/purse1.png" alt="">
                            </div>
                            <div class="ml-3">
                                <h1>${data.name}</h1>
                                <p>${data.date}</p>
                            </div>
                        </div>
                        <i class="fa-solid fa-ellipsis-vertical"></i>
                    </div>
    `

    transactionsContainer.appendChild(div)
  }
})




// toggling feature
// btn 1 > add-button
document.getElementById("add-button").addEventListener("click", function () {
  handleToggle("add-money-parent");
  handleButtonToggle("add-button");
});

// btn 2 > cash out
document
  .getElementById("cash-out-button")
  .addEventListener("click", function () {
    handleToggle("CashOut-button-parent");
    handleButtonToggle("cash-out-button");
  });

// btn 3 > transfer
document.getElementById("Transfer").addEventListener("click", function () {
  handleToggle("Transfer-money-parent");
  handleButtonToggle("Transfer");
});

// btn 4 > get-bonus
document.getElementById("get-bonus").addEventListener("click", function () {
  handleToggle("get-bonus-parent");
  handleButtonToggle("get-bonus");
});

// btn 5 bill-button
document.getElementById("bill-button").addEventListener("click", function () {
  handleToggle("pay-bill-parent");
  handleButtonToggle("bill-button");
});

// btn 6 transactions-parent
document.getElementById("transactions-button").addEventListener("click", function () {
  handleToggle("transactions-parent");
  handleButtonToggle("transactions-button");
});

