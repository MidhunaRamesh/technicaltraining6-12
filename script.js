const tabs = document.querySelectorAll(".method-tab");
const panels = {
  upi: document.getElementById("upiPanel"),
  card: document.getElementById("cardPanel"),
  netbanking: document.getElementById("netbankingPanel"),
  wallet: document.getElementById("walletPanel")
};
const form = document.getElementById("paymentForm");
const errorMessage = document.getElementById("errorMessage");
const modal = document.getElementById("resultModal");
let selectedMethod = "upi";

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    selectedMethod = tab.dataset.method;
    tabs.forEach((item) => {
      const active = item === tab;
      item.classList.toggle("active", active);
      item.setAttribute("aria-selected", String(active));
    });
    Object.entries(panels).forEach(([method, panel]) => {
      panel.classList.toggle("active", method === selectedMethod);
    });
    errorMessage.textContent = "";
  });
});

function showError(message) {
  errorMessage.textContent = message;
}

function validatePayment() {
  if (selectedMethod === "upi") {
    const upi = document.getElementById("upiId").value.trim();
    if (!/^[\w.-]{2,}@[a-zA-Z]{2,}$/.test(upi)) return "Enter a valid sample UPI ID, such as demo@upi.";
  }

  if (selectedMethod === "card") {
    const name = document.getElementById("cardName").value.trim();
    const number = document.getElementById("cardNumber").value.replace(/\s/g, "");
    const expiry = document.getElementById("expiry").value.trim();
    const cvv = document.getElementById("cvv").value.trim();
    if (name.length < 2) return "Enter the cardholder name.";
    if (!/^\d{16}$/.test(number)) return "Enter a 16-digit demo card number.";
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) return "Enter expiry in MM/YY format.";
    if (!/^\d{3,4}$/.test(cvv)) return "Enter a 3 or 4 digit demo CVV.";
  }

  if (selectedMethod === "netbanking" && !document.getElementById("bank").value) {
    return "Please select a bank.";
  }

  if (selectedMethod === "wallet" && !document.querySelector('input[name="wallet"]:checked')) {
    return "Please select a wallet.";
  }

  return "";
}

function paymentLabel() {
  if (selectedMethod === "upi") return "UPI";
  if (selectedMethod === "card") return "Credit / Debit Card";
  if (selectedMethod === "netbanking") return document.getElementById("bank").value;
  return document.querySelector('input[name="wallet"]:checked').value;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const error = validatePayment();
  if (error) {
    showError(error);
    return;
  }

  // This is deliberately a local simulation. No network request or payment is made.
  showError("");
  document.getElementById("receiptMethod").textContent = paymentLabel();
  document.getElementById("referenceNumber").textContent =
    "PE-DEMO-" + Math.floor(100000 + Math.random() * 900000);
  document.getElementById("resultTitle").textContent = "Demo payment successful!";
  document.getElementById("resultText").textContent =
    "Your sample checkout flow is complete. No money was charged and no payment was processed.";
  document.getElementById("receiptStatus").textContent = "SIMULATED";
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
});

document.getElementById("doneButton").addEventListener("click", () => {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
});

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
  }
});

document.getElementById("cardNumber").addEventListener("input", (event) => {
  const digits = event.target.value.replace(/\D/g, "").slice(0, 16);
  event.target.value = digits.replace(/(\d{4})(?=\d)/g, "$1 ");
});

document.getElementById("expiry").addEventListener("input", (event) => {
  const digits = event.target.value.replace(/\D/g, "").slice(0, 4);
  event.target.value = digits.length > 2 ? digits.slice(0, 2) + "/" + digits.slice(2) : digits;
});
