const textInput = document.querySelector("#text-input");
const checkBtn = document.querySelector("#check-btn");
const result = document.querySelector("#result");

function isPalindrome(text) {
  if (text === "") {
    alert("Please input a value");
    return;
  }
  const regex = /[\W_]/g;
  const cleanTxt = text.replace(regex, "").toUpperCase();
  const reversedTxt = cleanTxt.split("").reverse().join("");
  
  const is_palindrome = cleanTxt === reversedTxt;
  
  result.textContent = `${text} is ${is_palindrome ? "a palindrome" : "not a palindrome"}`;
  
  textInput.value = "";
}

checkBtn.addEventListener("click", () => {
  isPalindrome(textInput.value);
});

textInput.addEventListener("focus", () => {
  result.textContent = "";
});

