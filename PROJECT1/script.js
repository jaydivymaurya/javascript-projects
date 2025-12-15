const quotes = [
  "Believe you can and you're halfway there.",
  "Success is not final, failure is not fatal.",
  "Dream big and dare to fail.",
  "Hard work beats talent when talent doesn't work hard.",
  "Do something today that your future self will thank you for.",
  "Don’t watch the clock; do what it does. Keep going.",
  "The best way to predict the future is to create it.",
  "Your limitation—it's only your imagination.",
  "Push yourself, because no one else is going to do it for you.",
  "Great things never come from comfort zones.",
  "Success doesn’t just find you. You have to go out and get it.",
  "It always seems impossible until it’s done.",
  "Start where you are. Use what you have. Do what you can.",
  "Don’t stop until you’re proud.",
  "Small steps every day lead to big results.",
  "Learn from yesterday, live for today, hope for tomorrow.",
  "If you can dream it, you can do it.",
  "Make each day your masterpiece.",
  "Believe in yourself and all that you are.",
  "Everything you can imagine is real."
];

const button = document.querySelector('#myButton');
const quote = document.querySelector('h1');

button.addEventListener('click',()=>{
    const idx = Math.floor(Math.random()*20);
    quote.innerText = quotes[idx];
})