const nav = document.querySelector(".nav");
const toggle = document.querySelector(".menu-toggle");
if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
}

const amount = document.querySelector("#amount");
const amountLabel = document.querySelector("#amount-label");
const locationSelect = document.querySelector("#project");
const yieldOut = document.querySelector("#yield-out");
const shareOut = document.querySelector("#share-out");
const incomeOut = document.querySelector("#income-out");

const projects = {
  goa: { price: 48000000, yield: 0.09, name: "Palmeira, Assagao" },
  karjat: { price: 32000000, yield: 0.11, name: "Neev Residences, Karjat" },
};

function inr(n) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);
}

function updateCalc() {
  if (!amount || !locationSelect) return;
  const rupees = Number(amount.value);
  const project = projects[locationSelect.value];
  const share = rupees / project.price;
  const income = rupees * project.yield;
  if (amountLabel) amountLabel.textContent = inr(rupees);
  if (shareOut) shareOut.textContent = `${(share * 100).toFixed(2)}% of ${project.name}`;
  if (yieldOut) yieldOut.textContent = `${Math.round(project.yield * 100)}% target rental yield`;
  if (incomeOut) incomeOut.textContent = inr(income);
}

[amount, locationSelect].forEach((el) => el && el.addEventListener("input", updateCalc));
updateCalc();

const form = document.querySelector("#interest-form");
const note = document.querySelector("#form-note");
if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (note) note.classList.add("show");
    form.reset();
  });
}
