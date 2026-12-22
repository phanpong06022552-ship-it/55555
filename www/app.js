const weeklyInput = document.getElementById("weeklyAmount");
const weeksInput = document.getElementById("weeksCount");
const calcBtn = document.getElementById("calcBtn");
const totalOutput = document.getElementById("totalSavings");

function calculateSavings() {
  const weekly = parseFloat(weeklyInput.value) || 0;
  const weeks = parseFloat(weeksInput.value) || 0;

  const safeWeekly = weekly < 0 ? 0 : weekly;
  const safeWeeks = weeks < 0 ? 0 : weeks;
  const total = safeWeekly * safeWeeks;

  totalOutput.textContent = `${total.toLocaleString("th-TH", {
    maximumFractionDigits: 2
  })} บาท`;
}

calcBtn.addEventListener("click", calculateSavings);
weeklyInput.addEventListener("input", calculateSavings);
weeksInput.addEventListener("input", calculateSavings);
