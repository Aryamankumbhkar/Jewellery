tailwind.config = {
  theme: {
    extend: {
      colors: {
        kalyanRed: "#D11226",
        kalyanGold: "#B89047",
        luxuryDark: "#1A1A1A",
        luxuryCream: "#FDFBF7",
      },
    },
  },
};
const slider = document.getElementById("goldRateSlider");
const sliderVal = document.getElementById("sliderVal");
const display22k = document.getElementById("rate22k");
const display24k = document.getElementById("rate24k");

slider.addEventListener("input", (e) => {
  const current22k = parseInt(e.target.value);
  // Calculating standard gap coefficient for 24K pure gold markup
  const current24k = Math.round(current22k * 1.0606);

  sliderVal.textContent = `₹${current22k.toLocaleString("en-IN")}`;
  display22k.textContent = `₹${current22k.toLocaleString("en-IN")}`;
  display24k.textContent = `₹${current24k.toLocaleString("en-IN")}`;
});

// Inventory Component Filter Logic
function filterStock(type) {
  const items = document.querySelectorAll("#inventoryGrid > div");

  // Toggle active styles on buttons
  ["all", "low", "high"].forEach((btnType) => {
    const btn = document.getElementById(`btn-${btnType}`);
    if (btnType === type) {
      btn.classList.add("bg-white", "text-luxuryDark", "shadow-xs");
      btn.classList.remove("text-gray-600");
    } else {
      btn.classList.remove("bg-white", "text-luxuryDark", "shadow-xs");
      btn.classList.add("text-gray-600");
    }
  });

  // Filter item components visually
  items.forEach((item) => {
    const itemStock = item.getAttribute("data-stock");
    if (type === "all") {
      item.style.display = "flex";
    } else if (type === "low" && itemStock === "low") {
      item.style.display = "flex";
    } else if (type === "high" && itemStock === "high") {
      item.style.display = "flex";
    } else {
      item.style.display = "none";
    }
  });
}
// Slider Active Dot Indicator Toggler Simulation
const dots = document.querySelectorAll('section flex.space-x-2 span, section div.flex.space-x-2 span');
if (dots.length > 0) {
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            dots.forEach(d => d.classList.replace('bg-kalyanGold', 'bg-gray-600'));
            dot.classList.replace('bg-gray-600', 'bg-kalyanGold');
            // Yahan par aap futures sliders ka slide animation logic hook kar sakte hain
        });
    });
}