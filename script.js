
const calculateBtn = document.getElementById('calculate-btn');
const calculateAgainBtn = document.getElementById('calculate-again-btn');
const loveCalculator = document.querySelector(".love-calculator");
const resultContainer = document.querySelector(".result-container");
const resultName = document.querySelector(".result-name");
const resultMassage = document.querySelector(".result-message");
const resultPercentageBox = document.querySelector(".result-p-box");
const resultPboxWrapper = document.querySelector(".result-p-box-wrapper");

const loveQuotesByPercentage = [ 

{
  range: [0, 10],
  quote: "গুগল ম্যাপেও তোমাদের কানেকশন খুঁজে পাওয়া যায়নি!'",
},
{
  range: [11, 20],
  quote: "ভালোবাসার ট্রেন ছেড়ে গেছে, আর তোমরা এখনো স্টেশনে টিকিট কাটছো!!",
},
{
  range: [21, 30],
  quote: "প্রেম আছে, কিন্তু এতটাই পাতলা যে এক গ্লাস পানিতে ভেসে যাবে।",
},
{
  range: [31, 40],
  quote: "তোমাদের ভালোবাসা ফ্রি ট্রায়ালের মতো – কবে শেষ হবে কেউ জানে না।",
},
{
  range: [41, 50],
  quote: "ভালোবাসা লোড হচ্ছে… প্লিজ ওয়েট করুন ⏳।",
},
{
  range: [51, 60],
  quote: "কমপক্ষে দু’জনেই একে অপরের ওয়াইফাই পাসওয়ার্ড জানে।",
},
{
  range: [61, 70],
  quote: "সতর্কতা: বেশি কিউটনেস ধরা পড়েছে এই কানেকশনে 💕",
},
{
  range: [71, 80],
  quote: "তোমাদের প্রেমের কম্বিনেশনটা আমার ওয়াইফাই সিগনাল থেকে বেশি।",
},
{
  range: [81, 90],
  quote: "এই কানেকশন এত শক্তিশালী যে, চার্জার ছাড়াই মোবাইল ফুল ব্যাটারি হয়ে যাবে।",
},
{
  range: [91, 100],
  quote: "তোমাদের প্রেম হলো সেই রূপকথা, যেটা পড়লে মানুষ বলে – আহা, এরা তো একে অপরের জন্যই জন্মেছে।",
},

];

calculateBtn.addEventListener('click', (e)=> {
  e.preventDefault();
  const inp1 = document.getElementById('name1');
  const inp2 = document.getElementById('name2');
  if (inp1.value && inp2.value) {
    const loveScore = Math.floor(Math.random() * 100) + 1;
    loveCalculator.style.display = 'none';
    resultContainer.classList.remove("hidden");
    resultContainer.classList.add("flex");

    resultPboxWrapper.style.background = `conic-gradient(purple 30% ${loveScore}%, pink ${loveScore}% 60%)`
    resultName.innerText = `${inp1.value} & ${inp2.value}`;
    resultPercentageBox.innerText = `${loveScore}%`;
    const expectedQuote = loveQuotesByPercentage.find((elem) =>loveScore >= elem.range[0] && loveScore <= elem.range[1]
  );
  resultMassage.innerText = expectedQuote.quote;
  
  } else {
    alert("Name not found!😐")
  }
})

// calculateAgainBtn.addEventListener('click', ()=> {
//   window.location.reload();
// });

calculateAgainBtn.addEventListener('click', ()=> {
  resultContainer.classList.add("hidden");
  loveCalculator.style.display = "flex"; 
  document.getElementById("name1").value = "";
  document.getElementById("name2").value = "";
});
