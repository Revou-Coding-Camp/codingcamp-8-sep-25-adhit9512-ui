// Welcome message
let userName = prompt("Enter your name:");
document.getElementById("welcome").textContent = "Hi " + userName + ", Welcome to Our Website!";

// Form validation & show result
document.getElementById("messageForm").addEventListener("submit", function(event) {
  event.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let phone = document.getElementById("phone").value;
  let message = document.getElementById("message").value;

  document.getElementById("formResult").innerHTML = `
    <h3>Form Submitted:</h3>
    <p><b>Name:</b> ${name}</p>
    <p><b>Email:</b> ${email}</p>
    <p><b>Phone:</b> ${phone}</p>
    <p><b>Message:</b> ${message}</p>
  `;
});