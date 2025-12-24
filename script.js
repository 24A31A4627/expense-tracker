// ================= GLOBAL =================
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let editId = null;

// ================= DOM ELEMENTS =================
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");

const historyList = document.getElementById("historyList");

const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");
const balanceEl = document.getElementById("balance");

const filterCategory = document.getElementById("filterCategory");
const monthSelect = document.getElementById("monthSelect");

const monthIncome = document.getElementById("monthIncome");
const monthExpense = document.getElementById("monthExpense");
const monthBalance = document.getElementById("monthBalance");

// category-wise elements
const foodTotalEl = document.getElementById("foodTotal");
const shoppingTotalEl = document.getElementById("shoppingTotal");
const travelTotalEl = document.getElementById("travelTotal");

// ================= ADD / UPDATE EXPENSE =================
function addExpense() {
  const amount = Number(amountInput.value);
  const category = categoryInput.value;
  const date = dateInput.value;

  if (!amount || !category || !date) {
    alert("Please fill all fields");
    return;
  }

  if (editId) {
    expenses = expenses.map(e =>
      e.id === editId ? { ...e, amount, category, date } : e
    );
    editId = null;
    document.querySelector(".left button").textContent = "Add Expense";
  } else {
    expenses.push({
      id: Date.now(),
      amount,
      category,
      date
    });
  }

  localStorage.setItem("expenses", JSON.stringify(expenses));

  amountInput.value = "";
  categoryInput.value = "";
  dateInput.value = "";

  renderExpenses();
  updateTotals();
}

// ================= RENDER HISTORY =================
function renderExpenses(list = expenses) {
  historyList.innerHTML = "";

  list.forEach(e => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span>${e.category} - ₹${e.amount}</span>
      <div>
        <button class="edit-btn" onclick="editExpense(${e.id})">✏</button>
        <button class="delete-btn" onclick="deleteExpense(${e.id})">✕</button>
      </div>
    `;

    historyList.appendChild(li);
  });
}

// ================= DELETE =================
function deleteExpense(id) {
  expenses = expenses.filter(e => e.id !== id);
  localStorage.setItem("expenses", JSON.stringify(expenses));
  renderExpenses();
  updateTotals();
}

// ================= EDIT =================
function editExpense(id) {
  const e = expenses.find(x => x.id === id);

  amountInput.value = e.amount;
  categoryInput.value = e.category;
  dateInput.value = e.date;

  editId = id;
  document.querySelector(".left button").textContent = "Update Expense";
}

// ================= TOTALS + CATEGORY WISE =================
function updateTotals() {
  let income = 0;
  let expense = 0;

  let food = 0;
  let shopping = 0;
  let travel = 0;

  expenses.forEach(e => {
    if (e.category === "Income") {
      income += e.amount;
    } else {
      expense += e.amount;

      if (e.category === "Food") food += e.amount;
      if (e.category === "Shopping") shopping += e.amount;
      if (e.category === "Travel") travel += e.amount;
    }
  });

  incomeEl.textContent = income;
  expenseEl.textContent = expense;
  balanceEl.textContent = income - expense;

  // category-wise update
  if (foodTotalEl) foodTotalEl.textContent = food;
  if (shoppingTotalEl) shoppingTotalEl.textContent = shopping;
  if (travelTotalEl) travelTotalEl.textContent = travel;
}

// ================= FILTER =================
function filterExpenses() {
  const f = filterCategory.value;
  const filtered =
    f === "All" ? expenses : expenses.filter(e => e.category === f);
  renderExpenses(filtered);
}

// ================= MONTHLY SUMMARY =================
function calculateMonthlySummary() {
  const m = monthSelect.value;
  if (!m) return;

  let i = 0;
  let e = 0;

  expenses.forEach(x => {
    if (x.date.startsWith(m)) {
      if (x.category === "Income") i += x.amount;
      else e += x.amount;
    }
  });

  monthIncome.textContent = i;
  monthExpense.textContent = e;
  monthBalance.textContent = i - e;
}

// ================= THEME =================
function toggleTheme() {
  document.body.classList.toggle("dark");
  localStorage.setItem(
    "theme",
    document.body.classList.contains("dark") ? "dark" : "light"
  );

  document.getElementById("themeToggle").textContent =
    document.body.classList.contains("dark") ? "☀" : "🌙";
}

// ================= ON LOAD =================
window.onload = () => {
  renderExpenses();
  updateTotals();

  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark");
    document.getElementById("themeToggle").textContent = "☀";
  }
};