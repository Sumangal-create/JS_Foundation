//example 1
document
  .getElementById("CongratsButton")
  .addEventListener("click", function () {
    let hold = document.getElementById("mypara");
    hold.textContent = "The Paragraph is changed!";
  });

//Example 2

document
  .getElementById("highlightFirstCity")
  .addEventListener("click", function () {
    let City = document.getElementById("Cities");
    City.firstElementChild.classList.toggle("highlight");
  });

//Example 3
document.getElementById("ChangeType").addEventListener("click", function () {
  let ct = document.getElementById("CoffeeType");
  ct.textContent = "Espresso";
  ct.style.backgroundColor = "Brown";
  ct.style.padding = "5px";
});

//Example 4
document.getElementById("AddItem").addEventListener("click", function () {
  let Newitem = document.createElement("li");
  Newitem.textContent = "Cheese";
  document.getElementById("Shoppinglist").appendChild(Newitem);
});

//Example 5
document.getElementById("Remove").addEventListener("click", function () {
  let task = document.getElementById("taskList");
  task.lastElementChild.remove();
});

//Example 6
document.getElementById("ClickMe").addEventListener("click", function () {
  alert("Bomb!");
});

//Example 7
document.getElementById("TeaList").addEventListener("click", function (event) {
  if (event.target && event.target.matches("#teaItem")) {
    alert("You selected:" + event.target.textContent);
  }
});

//Example 8
document
  .getElementById("FeedbackForm")
  .addEventListener("submit", function (event) {
    // alert("Submitted");
    let feedback = document.getElementById("FeedbackInput").value;
    console.log(feedback);
    document.getElementById("FeedbackDisplay").textContent =
      `Feedback is:${feedback}`;
  });

//Example 9
document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("DomStatus").textContent = "DOM Fully Loaded";
});

//example 10
document
  .getElementById("ToggleHighlight")
  .addEventListener("click", function () {
    let DescriptionTest = document.getElementById("DescriptionText");
    DescriptionTest.classList.toggle("highlight");
  });
