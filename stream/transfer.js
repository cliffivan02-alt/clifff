let balance = 1250;

function updateBalance(){
    document.getElementById("balance").innerText =
        "$" + balance.toLocaleString(undefined,{minimumFractionDigits:2});
}

function addTransaction(type, details, amount, isPositive){
    const table = document.getElementById("transactionTable");
    const row = table.insertRow(0);
    const date = new Date().toISOString().split("T")[0];

    row.insertCell(0).innerText = date;
    row.insertCell(1).innerText = type;
    row.insertCell(2).innerText = details;

    const amountCell = row.insertCell(3);
    amountCell.innerText = (isPositive?"+ $":"- $") + amount.toFixed(2);
    amountCell.className = isPositive ? "positive":"negative";
}

function depositMoney(){
    const method = document.getElementById("depositMethod").value;
    const amount = parseFloat(document.getElementById("depositAmount").value);

    if(!method){
        alert("Please select payment method!");
        return;
    }

    if(amount>0){
        balance+=amount;
        updateBalance();
        addTransaction("Deposit",method,amount,true);
        alert("Deposit successful via " + method);
    }else alert("Enter valid amount!");
}

function withdrawMoney(){
    const method = document.getElementById("withdrawMethod").value;
    const amount = parseFloat(document.getElementById("withdrawAmount").value);

    if(!method){
        alert("Please select payment method!");
        return;
    }

    if(amount>0 && amount<=balance){
        balance-=amount;
        updateBalance();
        addTransaction("Withdraw",method,amount,false);
        alert("Withdrawal successful via " + method);
    }else alert("Invalid amount or insufficient balance!");
}

function sendMoney(){
    const method = document.getElementById("sendMethod").value;
    const recipient=document.getElementById("recipient").value;
    const amount=parseFloat(document.getElementById("sendAmount").value);

    if(!method){
        alert("Please select payment method!");
        return;
    }

    if(recipient && amount>0 && amount<=balance){
        balance-=amount;
        updateBalance();
        addTransaction("Sent","To: "+recipient+" via "+method,amount,false);
        alert("Money sent successfully via " + method);
    }else alert("Check details or insufficient balance!");
}

function toggleDarkMode(){
    document.body.classList.toggle("dark-mode");
    const icon = document.getElementById("darkIcon");

    if(document.body.classList.contains("dark-mode")){
        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");
    }else{
        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");
    }
}

updateBalance();

function generateTransactionID(){
    return "TXN" + Math.floor(Math.random() * 1000000000);
}

function processPayment(type){

    const method = document.getElementById("paymentMethod").value;
    const code = document.getElementById("countryCode").value;
    const phone = document.getElementById("phoneNumber").value;
    const amount = document.getElementById("amount").value;
    const message = document.getElementById("message");
    const loader = document.getElementById("loader");

    if(method === ""){
        message.innerHTML = "Select payment method!";
        message.style.color = "red";
        return;
    }

    if(phone.length !== 9){
        message.innerHTML = "Enter valid 9 digit phone number!";
        message.style.color = "red";
        return;
    }

    if(amount === "" || amount <= 0){
        message.innerHTML = "Enter valid amount!";
        message.style.color = "red";
        return;
    }

    message.innerHTML = "";
    loader.style.display = "block";

    setTimeout(() => {
        loader.style.display = "none";

        const txn = generateTransactionID();

        message.innerHTML = 
        type.toUpperCase() + " Successful! <br>" +
        "Transaction ID: " + txn + "<br>" +
        "Phone: " + code + phone;

        message.style.color = "lime";

    }, 2000);
}
