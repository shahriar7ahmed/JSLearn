const nameInput = document.getElementById("expense-name");
const amountInput = document.getElementById("expense-amount");
const addBtn = document.getElementById("add-expense");
const expenseList = document.getElementById("expense-list");
const totalAmount = document.getElementById("total-amount");

let total = 0;

// Add expense
addBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  const amount = parseFloat(amountInput.value);

  if(name && !isNaN(amount) && amount > 0) {
    const li = document.createElement("li");
    li.className = "expense-item";
    li.innerHTML = `
      <span>${name}: $${amount.toFixed(2)}</span>
      <button class="delete-btn">Delete</button>
    `;
    expenseList.appendChild(li);

    total += amount;
    totalAmount.textContent = total.toFixed(2);

    nameInput.value = "";
    amountInput.value = "";

    // Delete functionality
    li.querySelector(".delete-btn").addEventListener("click", () => {
      total -= amount;
      totalAmount.textContent = total.toFixed(2);
      li.remove();
    });
  }
});

// Enter key support
nameInput.addEventListener("keypress", (e) => { if(e.key==="Enter") addBtn.click(); });
amountInput.addEventListener("keypress", (e) => { if(e.key==="Enter") addBtn.click(); });
