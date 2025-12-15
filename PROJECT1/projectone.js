const quotes = [
  "Believe you can and you’re halfway there.",
  "Success is not final, failure is not fatal.",
  "Dream big. Work hard. Stay focused.",
  "Every moment is a fresh beginning.",
  "Do something today that your future self will thank you for.",
  "The best way to predict the future is to create it.",
  "Doubt kills more dreams than failure ever will.",
  "Push yourself, because no one else is going to do it for you.",
  "The harder you work for something, the greater you’ll feel when you achieve it.",
  "Great things never come from comfort zones.",
  "Stay positive, work hard, make it happen.",
  "If you can dream it, you can do it.",
  "Don’t stop until you’re proud.",
  "Discipline is choosing what you want most over what you want now.",
  "Your only limit is you.",
  "It always seems impossible until it’s done.",
  "Small steps every day lead to big results.",
  "Hustle in silence and let success make the noise.",
  "You don’t need to be perfect, just better than yesterday.",
  "Believe in yourself and everything becomes possible."
];
const quote=document.querySelector("h1");
const  button=document.querySelector("button");

button.addEventListener('click',()=>{
 const index=Math.floor(Math.random()*20);
   quote.textContent=quotes[index];
})