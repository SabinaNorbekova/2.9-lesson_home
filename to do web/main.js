const addExpenseBtn = document.getElementById("addExpenseBtn");
const expenseForm = document.getElementById("expenseForm");
const cancelBtn = document.getElementById("cancelBtn");
const expensesList = document.getElementById("expensesList");
const totalEl = document.getElementById("total");

let expenses = []; 


addExpenseBtn.addEventListener("click", () => {
  expenseForm.style.display = "block";
});

cancelBtn.addEventListener("click", () => {
  expenseForm.reset();
  expenseForm.style.display = "none";
});

expenseForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const date = document.getElementById("date").value;
  const amount = parseFloat(document.getElementById("amount").value);
  const category = document.getElementById("category").value;
  const description = document.getElementById("description").value;

  if (!date || !amount || !category) {
    alert("Please fill all required fields!");
    return;
  }

  const expense = { date, amount, category, description };
  expenses.push(expense);

  renderExpenses();

  expenseForm.reset();
  expenseForm.style.display = "none";
});

function renderExpenses() {
  expensesList.innerHTML = "";
  let total = 0;

  expenses.forEach((exp, index) => {
    total += exp.amount;

    const div = document.createElement("div");
    div.classList.add("expense_item");
    div.innerHTML = `
      <p><strong>${exp.category}</strong> - $${exp.amount.toFixed(2)}</p>
      <p>${exp.date} | ${exp.description}</p>
    `;
    expensesList.appendChild(div);
  });

  totalEl.textContent = `$${total.toFixed(2)}`;
}
//to do navbar va footerdan tashqari qismlar yo'qolishi kk