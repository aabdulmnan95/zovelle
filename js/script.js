//Zovelle JavaScript
document.addEventListener("DOMContentLoaded", function () {
    const searchInput = document.getElementById("product-search");
    const products = document.querySelectorAll(".product-card");
    const status = document.getElementById("search-status");

    if (!searchInput || !status) {
        return;
    }

    searchInput.addEventListener("input", function () {
        const query = searchInput.value.trim().toLowerCase();
        let matches = 0;

        products.forEach(function (product) {
            const name = product.querySelector("h5").textContent.toLowerCase();
            const isMatch = name.includes(query);

            product.parentElement.hidden = !isMatch;

            if (isMatch) {
                matches += 1;
            }
        });

        status.textContent = matches === 0
            ? "No products found."
            : matches + " products found.";
    });
});
