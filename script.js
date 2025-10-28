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


// 1️⃣ Dynamic Element Creation
const boxContainer = document.querySelector("#boxContainer");
const createBoxBtn = document.querySelector("#createBox");
let boxCount = 0;

createBoxBtn.addEventListener("click", () => {
  const box = document.createElement("div");
  box.className = "box";
  box.textContent = ++boxCount;
  box.setAttribute("title", `Box ${boxCount}`);
  boxContainer.append(box);
});

// 2️⃣ Event Delegation
document.querySelector("#menu").addEventListener("click", (e) => {
  if (e.target.matches("li")) {
    alert(`You clicked: ${e.target.dataset.page.toUpperCase()}`);
  }
});

// 3️⃣ Custom Event
document.querySelector("#loginBtn").addEventListener("click", () => {
  const loginEvent = new CustomEvent("userLogin", {
    detail: { username: "Ahmed", time: new Date().toLocaleTimeString() },
  });
  document.dispatchEvent(loginEvent);
});

document.addEventListener("userLogin", (e) => {
  document.querySelector("#loginMessage").textContent =
    `Welcome ${e.detail.username}! Logged in at ${e.detail.time}`;
});

// 4️⃣ Debounce / Throttle
function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

function throttle(fn, limit) {
  let waiting = false;
  return (...args) => {
    if (!waiting) {
      fn(...args);
      waiting = true;
      setTimeout(() => waiting = false, limit);
    }
  };
}

window.addEventListener("resize", debounce(() => {
  console.log("Debounced resize event at:", new Date().toLocaleTimeString());
}, 500));

window.addEventListener("scroll", throttle(() => {
  console.log("Throttled scroll:", new Date().toLocaleTimeString());
}, 300));

// 5️⃣ MutationObserver
const observeList = document.querySelector("#observeList");
const observer = new MutationObserver((mutations) => {
  mutations.forEach(m => console.log("DOM Change Detected:", m));
});
observer.observe(observeList, { childList: true });

document.querySelector("#addItem").addEventListener("click", () => {
  const li = document.createElement("li");
  li.textContent = `Item ${observeList.children.length + 1}`;
  observeList.appendChild(li);
});

// 6️⃣ Class & Attribute Manipulation
const toggleBtn = document.querySelector("#toggleTheme");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

document.querySelector("#copyTheme").addEventListener("click", async () => {
  const theme = document.body.classList.contains("dark-mode") ? "Dark" : "Light";
  await navigator.clipboard.writeText(`Current Theme: ${theme}`);
  alert(`Copied: ${theme} Mode`);
});

// 7️⃣ DOM Traversal
const child = document.querySelector(".child");
console.log("Parent Node:", child.parentNode);
console.log("First Child:", child.parentNode.firstElementChild);

// 8️⃣ Form Events
const form = document.querySelector("#feedbackForm");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.querySelector("#name").value;
  const msg = document.querySelector("#feedback").value;
  document.querySelector("#formMsg").textContent = `Thanks, ${name}! Feedback saved.`;
  localStorage.setItem("feedback", JSON.stringify({ name, msg }));
  form.reset();
});

// 9️⃣ Keyboard Events
document.querySelector("#keyInput").addEventListener("keydown", (e) => {
  console.log(`Key pressed: ${e.key}`);
});

// 🔟 Intersection Observer
const target = document.querySelector("#scrollTarget");
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("active-box");
  });
});
io.observe(target);

// 1️⃣1️⃣ LocalStorage Example
document.querySelector("#saveData").addEventListener("click", () => {
  localStorage.setItem("theme", document.body.className);
  document.querySelector("#storageMsg").textContent = "Theme saved to localStorage!";
});

document.querySelector("#loadData").addEventListener("click", () => {
  const theme = localStorage.getItem("theme");
  document.body.className = theme || "";
  document.querySelector("#storageMsg").textContent = `Loaded theme: ${theme || "Default"}`;
});

// 1️⃣2️⃣ Async Event Simulation
document.querySelector("#loadUsers").addEventListener("click", async () => {
  const userList = document.querySelector("#userList");
  userList.innerHTML = "<li>Loading...</li>";

  // Simulate API delay
  await new Promise(r => setTimeout(r, 1000));

  const users = ["Alice", "Bob", "Charlie"];
  userList.innerHTML = "";
  users.forEach(user => {
    const li = document.createElement("li");
    li.textContent = user;
    userList.appendChild(li);
  });
});
