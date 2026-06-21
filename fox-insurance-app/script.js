// Fox Insurance Web App
// Teaching goal: demonstrate JavaScript fundamentals for managers.

// Variables and data types
const companyName = "Fox Insurance"; // string
let activePolicyCount = 4; // number
let isPortfolioHealthy = true; // boolean

// Array of objects: each object represents one insurance policy
const policies = [
  { customer: "Priya Shah", type: "Auto", coverage: 150000, risk: 2, premium: 120 },
  { customer: "Marcus Lee", type: "Home", coverage: 400000, risk: 3, premium: 260 },
  { customer: "Amara Jones", type: "Life", coverage: 750000, risk: 2, premium: 310 },
  { customer: "Northwind Cafe", type: "Business", coverage: 1000000, risk: 4, premium: 720 }
];

// Operators and basic calculations
function calculateMonthlyPremiumTotal() {
  let total = 0;

  for (let i = 0; i < policies.length; i++) {
    total = total + policies[i].premium;
  }

  return total;
}

function calculateAverageRisk() {
  let totalRisk = 0;

  for (let i = 0; i < policies.length; i++) {
    totalRisk = totalRisk + policies[i].risk;
  }

  return totalRisk / policies.length;
}

function getRiskLabel(score) {
  if (score <= 2) {
    return "Low";
  } else if (score <= 3) {
    return "Medium";
  } else {
    return "High";
  }
}

function renderDashboard() {
  document.getElementById("activePolicies").textContent = activePolicyCount;
  document.getElementById("monthlyPremium").textContent = "$" + calculateMonthlyPremiumTotal();
  document.getElementById("riskLevel").textContent = getRiskLabel(calculateAverageRisk());
}

function renderPolicyTable() {
  const tableBody = document.getElementById("policyTable");
  tableBody.innerHTML = "";

  for (let i = 0; i < policies.length; i++) {
    const policy = policies[i];
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${policy.customer}</td>
      <td>${policy.type}</td>
      <td>$${policy.coverage.toLocaleString()}</td>
      <td>${getRiskLabel(policy.risk)}</td>
      <td>$${policy.premium}</td>
    `;

    tableBody.appendChild(row);
  }
}

function calculateQuote() {
  const customerName = document.getElementById("customerName").value || "New Customer";
  const policyType = document.getElementById("policyType").value;
  const coverageAmount = Number(document.getElementById("coverageAmount").value);
  const riskScore = Number(document.getElementById("riskScore").value);

  // Operators: multiplication, division, addition
  const baseRate = coverageAmount / 1000;
  const riskMultiplier = 1 + riskScore * 0.15;
  const policyFee = policyType === "Business" ? 80 : 35;
  const monthlyQuote = Math.round(baseRate * riskMultiplier + policyFee);

  const approvalStatus = riskScore >= 5 ? "Executive review recommended" : "Standard approval path";

  document.getElementById("quoteResult").innerHTML = `
    <strong>${companyName} Quote</strong><br />
    Customer: ${customerName}<br />
    Policy type: ${policyType}<br />
    Coverage: $${coverageAmount.toLocaleString()}<br />
    Risk score: ${riskScore} (${getRiskLabel(riskScore)})<br />
    Estimated monthly premium: <strong>$${monthlyQuote}</strong><br />
    Manager note: ${approvalStatus}
  `;
}

function updateRiskScoreLabel() {
  document.getElementById("riskScoreLabel").textContent = document.getElementById("riskScore").value;
}

function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("show");
}

// Event listeners
window.addEventListener("load", function () {
  renderDashboard();
  renderPolicyTable();
  updateRiskScoreLabel();
});

document.getElementById("calculateButton").addEventListener("click", calculateQuote);
document.getElementById("riskScore").addEventListener("input", updateRiskScoreLabel);
document.getElementById("menuButton").addEventListener("click", toggleMenu);
