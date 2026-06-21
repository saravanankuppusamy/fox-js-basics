// Fox Insurance JavaScript Training Examples
// Keep this file open while presenting. Each function maps to one dashboard example.

let selectedInsuranceProduct = "None";
let totalPolicyCount = 0;
let totalMonthlyPremium = 0;

const policies = [
  { customer: "Avery Lee", product: "Auto", premium: 125 },
  { customer: "Sam Rivera", product: "Home", premium: 180 },
  { customer: "Mina Patel", product: "Health", premium: 240 },
  { customer: "Jordan Fox", product: "Travel", premium: 65 }
];

function updateCodeAction(message) {
  document.getElementById("codeAction").textContent = message;
}

function updateDashboard() {
  document.getElementById("totalPolicies").textContent = totalPolicyCount;
  document.getElementById("monthlyPremium").textContent = `$${totalMonthlyPremium}`;
  document.getElementById("selectedProduct").textContent = selectedInsuranceProduct;
}

function showVariableExample() {
  const productName = "Auto Insurance";
  const basePremium = 125;

  document.getElementById("variableOutput").textContent =
    `${productName} starts at $${basePremium} per month.`;

  updateCodeAction(`Variable example ran:
const productName = "${productName}";
const basePremium = ${basePremium};
The page used those values to display the product message.`);
}

function calculateQuote(base, multiplier) {
  return Math.round(base * multiplier);
}

function calculateQuoteExample() {
  const base = Number(document.getElementById("basePremium").value);
  const multiplier = Number(document.getElementById("riskMultiplier").value);
  const quote = calculateQuote(base, multiplier);

  totalMonthlyPremium = quote;
  totalPolicyCount = 1;
  updateDashboard();

  document.getElementById("quoteOutput").textContent =
    `Estimated monthly premium: $${quote}`;

  updateCodeAction(`Function example ran:
calculateQuote(${base}, ${multiplier}) returned ${quote}.
The dashboard premium metric was updated.`);
}

function selectProduct(productName) {
  selectedInsuranceProduct = productName;
  updateDashboard();

  document.getElementById("eventOutput").textContent =
    `You selected ${productName} Insurance.`;

  updateCodeAction(`Event example ran:
A button click called selectProduct("${productName}").
JavaScript changed the selected product on the dashboard.`);
}

function showObjectExample() {
  const policy = {
    customer: "Avery Lee",
    product: "Home",
    premium: 180
  };

  document.getElementById("objectOutput").textContent =
    `${policy.customer} has ${policy.product} Insurance at $${policy.premium}/month.`;

  updateCodeAction(`Object example ran:
The policy object grouped customer, product, and premium.
JavaScript read policy.customer, policy.product, and policy.premium.`);
}

function summarizePoliciesExample() {
  let total = 0;

  policies.forEach(function(policy) {
    total = total + policy.premium;
  });

  totalPolicyCount = policies.length;
  totalMonthlyPremium = total;
  updateDashboard();

  document.getElementById("arrayOutput").textContent =
    `${policies.length} policies total $${total} in monthly premium.`;

  updateCodeAction(`Array and loop example ran:
policies.forEach(...) visited every policy record.
The loop added each premium and produced a total of $${total}.`);
}

function checkRiskExample() {
  const age = Number(document.getElementById("driverAge").value);
  let message;

  if (age < 25) {
    message = "Higher risk review needed";
  } else if (age > 75) {
    message = "Senior driver review needed";
  } else {
    message = "Standard risk";
  }

  document.getElementById("riskMessage").textContent = message;
  document.getElementById("riskOutput").textContent = message;

  updateCodeAction(`Conditional example ran:
Driver age was ${age}.
JavaScript used if / else if / else to choose: "${message}".`);
}

function validateQuoteForm(event) {
  event.preventDefault();

  const customerName = document.getElementById("customerName").value.trim();
  const insuranceType = document.getElementById("insuranceType").value;
  const customerEmail = document.getElementById("customerEmail").value.trim();
  const coverageAmount = Number(document.getElementById("coverageAmount").value);
  const output = document.getElementById("validationOutput");

  output.classList.remove("success", "error");

  if (!customerName) {
    showValidationError(output, "Customer name is required.");
    return;
  }

  if (!insuranceType) {
    showValidationError(output, "Please choose an insurance type.");
    return;
  }

  if (!customerEmail.includes("@")) {
    showValidationError(output, "Please enter a valid email address.");
    return;
  }

  if (coverageAmount < 10000) {
    showValidationError(output, "Coverage amount must be at least $10,000.");
    return;
  }

  output.classList.add("success");
  output.textContent = `Quote request accepted for ${customerName}: ${insuranceType}, $${coverageAmount} coverage.`;

  selectedInsuranceProduct = insuranceType;
  totalPolicyCount = totalPolicyCount + 1;
  updateDashboard();

  updateCodeAction(`Data validation example passed:
The form checked name, insurance type, email, and minimum coverage.
Because all values were valid, JavaScript accepted the quote request.`);
}

function showValidationError(output, message) {
  output.classList.add("error");
  output.textContent = message;

  updateCodeAction(`Data validation example stopped submission:
${message}
JavaScript used return to stop the function after finding invalid data.`);
}

updateDashboard();
