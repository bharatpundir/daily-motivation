const quotes = [
  "खुद पर विश्वास रखो, सब कुछ संभव है।",
  "हर दिन एक नया मौका है।",
  "सपने काम करने वालों के पूरे होते हैं।",
  "हार मत मानो, शुरुआत हमेशा कठिन होती है।",
  "आज का संघर्ष कल की ताकत बनेगा।",
  // 👉 इसी तरह 365 quotes डाल सकते हो
];

// आज का दिन (0 - 364)
const today = new Date();
const start = new Date(today.getFullYear(), 0, 1);
const dayNumber = Math.floor((today - start) / (1000 * 60 * 60 * 24));

const quoteIndex = dayNumber % quotes.length;

document.getElementById("quote").innerText = quotes[quoteIndex];
document.getElementById("day").innerText =
  "Day " + (quoteIndex + 1) + " of 365";

