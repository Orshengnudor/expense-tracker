let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function updateUI() {
  const list = document.getElementById("list");
  const balanceEl = document.getElementById("balance");

  list.innerHTML = "";

  let balance = 0;

  transactions.forEach((t, index) => {
    balance += Number(t.amount);

    const li = document.createElement("li");

    li.innerHTML = `
      ${t.text} 
      <span>${t.amount}</span>
      <button onclick="deleteTransaction(${index})">X</button>
    `;

    list.appendChild(li);
  });

  balanceEl.innerText = "Balance: " + balance;

  localStorage.setItem("transactions", JSON.stringify(transactions));
}

function addTransaction() {
  const text = document.getElementById("text").value;
  const amount = document.getElementById("amount").value;

  if (!text || !amount) return;

  transactions.push({ text, amount });

  document.getElementById("text").value = "";
  document.getElementById("amount").value = "";

  updateUI();
}

function deleteTransaction(index) {
  transactions.splice(index, 1);
  updateUI();
}

updateUI();
