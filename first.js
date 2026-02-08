// Fill Days
const daySelect = document.getElementById("day");
for (let i = 1; i <= 31; i++) {
  let option = document.createElement("option");
  option.value = i;
  option.textContent = i;
  daySelect.appendChild(option);
}

// Fill Years
const yearSelect = document.getElementById("year");
for (let i = 1960; i <= 2024; i++) {
  let option = document.createElement("option");
  option.value = i;
  option.textContent = i;
  yearSelect.appendChild(option);
}

// Zodiac Finder
function getZodiacSign(day, month) {
  if ((month == 3 && day >= 21) || (month == 4 && day <= 19)) return "Aries ♈";
  if ((month == 4 && day >= 20) || (month == 5 && day <= 20)) return "Taurus ♉";
  if ((month == 5 && day >= 21) || (month == 6 && day <= 20)) return "Gemini ♊";
  if ((month == 6 && day >= 21) || (month == 7 && day <= 22)) return "Cancer ♋";
  if ((month == 7 && day >= 23) || (month == 8 && day <= 22)) return "Leo ♌";
  if ((month == 8 && day >= 23) || (month == 9 && day <= 22)) return "Virgo ♍";
  if ((month == 9 && day >= 23) || (month == 10 && day <= 22)) return "Libra ♎";
  if ((month == 10 && day >= 23) || (month == 11 && day <= 21)) return "Scorpio ♏";
  if ((month == 11 && day >= 22) || (month == 12 && day <= 21)) return "Sagittarius ♐";
  if ((month == 12 && day >= 22) || (month == 1 && day <= 19)) return "Capricorn ♑";
  if ((month == 1 && day >= 20) || (month == 2 && day <= 18)) return "Aquarius ♒";
  return "Pisces ♓";
}

// Traits
const traits = {
  "Aries ♈": "Bold, energetic, and natural leaders.",
  "Taurus ♉": "Reliable, patient, and grounded.",
  "Gemini ♊": "Curious, expressive, and quick thinkers.",
  "Cancer ♋": "Emotional, caring, and intuitive.",
  "Leo ♌": "Confident, creative, and charismatic.",
  "Virgo ♍": "Practical, analytical, and kind.",
  "Libra ♎": "Balanced, charming, and diplomatic.",
  "Scorpio ♏": "Passionate, brave, and mysterious.",
  "Sagittarius ♐": "Adventurous, optimistic, and free-spirited.",
  "Capricorn ♑": "Disciplined, ambitious, and wise.",
  "Aquarius ♒": "Innovative, independent, and visionary.",
  "Pisces ♓": "Dreamy, compassionate, and artistic."
};

const compliments = ["You have an amazing smile that brightens everything around you.","Your kindness makes a bigger difference than you know.","Your positivity is contagious.","You inspire people without even trying.","You are more talented than you realize."];

const lifeRecommendations = ["Take a short walk in nature.","Drink enough water today.","Call someone you care about.","Spend time doing something you love.","Believe in yourself more."];

const futurePredictions = ["A big opportunity is coming your way.","Happiness will soon surround you.","Success is closer than you think.","Good news will surprise you.","You will achieve something great soon."];

function revealAstro() {
  const name = document.getElementById("name").value.trim();
  const surname = document.getElementById("surname").value.trim();
  const day = Number(document.getElementById("day").value);
  const month = Number(document.getElementById("month").value);
  const year = Number(document.getElementById("year").value);
  const resultBox = document.getElementById("resultBox");

  if (!name || !surname || !day || !month || !year) {
    resultBox.innerHTML = "⚠️ Please fill all details!";
    resultBox.classList.add("show");
    return;
  }

  const zodiac = getZodiacSign(day, month);

  resultBox.innerHTML = `
    <h3>🌟 Hello ${name} ${surname}!</h3>
    <p><strong>Zodiac Sign:</strong> ${zodiac}</p>
    <p><strong>Traits:</strong> ${traits[zodiac]}</p>
    <p>💖 ${compliments[day % compliments.length]}</p>
    <p>🌱 ${lifeRecommendations[name.length % lifeRecommendations.length]}</p>
    <p>🔮 ${futurePredictions[(day * month) % futurePredictions.length]}</p>
  `;

  resultBox.classList.add("show");
}
