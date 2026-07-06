const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");
});


let items = [];

const input = document.getElementById("itemInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("itemList");

addBtn.addEventListener("click", () => {

    let li = document.createElement("li");

    li.textContent = input.value;

    list.appendChild(li);

    input.value = "";

});


const quoteBtn = document.getElementById("quoteBtn");
const quote = document.getElementById("quote");
const author = document.getElementById("author");

quoteBtn.addEventListener("click", () => {

    fetch("https://dummyjson.com/quotes/random")
        .then(response => response.json())
        .then(data => {
            quote.textContent = data.quote;
            author.textContent = data.author;
        })
        .catch(error => {
        quote.textContent = "Failed to load quote";
        author.textContent = "";
        console.log(error);
         })
});