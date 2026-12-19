document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("orderForm");
    if (!form) return;

    const nameInput = document.getElementById("name");
    const phoneInput = document.getElementById("phone");
    const quantityInput = document.getElementById("quantity");
    const productInput = document.getElementById("product");
    const categoryInput = document.getElementById("category");
    const message = document.getElementById("message");

    const params = new URLSearchParams(window.location.search);
    const product = params.get("product");
    const category = params.get("category");
    const allowedCategories = ["men", "women", "winter"];

    if (product && productInput) {
        productInput.value = product.trim().slice(0, 80);
    }
    if (category && categoryInput && allowedCategories.includes(category)) {
        categoryInput.value = category;
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = nameInput.value.trim();
        const phone = phoneInput.value.trim().replace(/[\s().-]/g, "");
        const quantity = Number(quantityInput.value);

        message.className = "form-message";

        if (name.length < 2) {
            message.textContent = "Please enter your name (at least two characters).";
            nameInput.focus();
            return;
        }

        if (!/^\+?\d{7,15}$/.test(phone)) {
            message.textContent = "Enter a phone number with 7 to 15 digits. You may include a country code.";
            phoneInput.focus();
            return;
        }

        if (!Number.isInteger(quantity) || quantity < 1) {
            message.textContent = "Quantity must be a whole number of at least 1.";
            quantityInput.focus();
            return;
        }

        message.classList.add("success");
        message.textContent = "Thanks, " + name + ". Your details passed this demo check. No order was sent or stored.";
    });
});
