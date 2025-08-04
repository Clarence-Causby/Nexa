const userInput = document.getElementById('userInput');
const responseBox = document.getElementById('response');
const submitBtn = document.getElementById('submitBtn');

submitBtn.addEventListener('click', handleUserInput);
userInput.addEventListener("keypress", function(e) {
  if (e.key === "Enter") handleUserInput();
});

function handleUserInput() {
  const input = userInput.value.trim();
  if (!input) return;

  let reply = getResponse(input);
  typeWriter(reply);
}

function getResponse(input) {
  const lower = input.toLowerCase();

  if (lower.includes("hello") || lower.includes("hi")) {
    return "Hello, I’m Nexa. How can I help you today?";
  }
  if (lower.includes("who are you")) {
    return "I am Nexa, your digital assistant — built for speed, simplicity, and style.";
  }
  if (lower.includes("clear")) {
    responseBox.innerText = '';
    return '';
  }
  if (lower.includes("/help")) {
    return "Try asking me who I am, say hello, or type `/clear` to reset the chat.";
  }

  return "I’m still learning. Type `/help` to see what I can do!";
}

function typeWriter(text) {
  responseBox.innerText = "";
  let i = 0;
  let temp = "";

  function type() {
    if (i < text.length) {
      temp += text.charAt(i++);
      responseBox.innerText = temp;
      setTimeout(type, 30);
    }
  }

  type();
}
