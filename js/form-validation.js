document.getElementById("orderForm").addEventListener("submit", function(e) {

    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let quantity = document.getElementById("quantity").value;
    let message = document.getElementById("message");

    if (name.length < 3) {
        message.innerHTML = "Please enter a valid name.";
        return;
    }

    if (!/^[0-9]{10,15}$/.test(phone)) {
        message.innerHTML = "Enter a valid phone number.";
        return;
    }

    if (quantity < 1) {
        message.innerHTML = "Quantity must be at least 1.";
        return;
    }

    message.style.color = "green";
    message.innerHTML = "Your order has been submitted successfully!";

    document.getElementById("orderForm").reset();

});