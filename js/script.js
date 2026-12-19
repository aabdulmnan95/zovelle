document.addEventListener("DOMContentLoaded", function () {
    const searchInput = document.getElementById("product-search");
    const products = Array.from(document.querySelectorAll(".product-card"));
    const status = document.getElementById("search-status");

    if (searchInput && status) {
        const updateStatus = function (count) {
            if (count === 0) {
                status.textContent = "No matching products.";
            } else {
                status.textContent = count + (count === 1 ? " style shown." : " styles shown.");
            }
        };

        updateStatus(products.length);

        searchInput.addEventListener("input", function () {
            const query = searchInput.value.trim().toLocaleLowerCase();
            let matches = 0;

            products.forEach(function (product) {
                const title = product.querySelector("h5");
                const match = title && title.textContent.toLocaleLowerCase().includes(query);
                if (product.parentElement) product.parentElement.hidden = !match;
                if (match) matches += 1;
            });

            updateStatus(matches);
        });
    }

    const collection = document.querySelector("[data-category]");
    if (!collection) return;

    const category = collection.dataset.category;
    products.forEach(function (product) {
        const orderLink = product.querySelector('a[href="form.html"]');
        const title = product.querySelector("h5");
        if (!orderLink || !title) return;

        const params = new URLSearchParams({
            product: title.textContent.trim(),
            category: category
        });
        orderLink.href = "form.html?" + params.toString();
    });
});
