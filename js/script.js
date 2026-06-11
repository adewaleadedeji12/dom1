document.addEventListener("DOMContentLoaded", function () {
  const totalEl = document.querySelector(".total");
  const productsContainer = document.querySelector(".list-products");

  function parseNumber(text) {
    return Number(text.replace(/[^0-9.]/g, "")) || 0;
  }

  function updateTotal() {
    const items = Array.from(document.querySelectorAll(".list-products > .card-body"));
    const total = items.reduce((sum, item) => {
      const quantityEl = item.querySelector(".quantity");
      const priceEl = item.querySelector(".unit-price");
      const quantity = parseNumber(quantityEl.textContent);
      const price = parseNumber(priceEl.textContent);
      return sum + quantity * price;
    }, 0);
    totalEl.textContent = `${total} $`;
  }

  productsContainer.addEventListener("click", function (event) {
    const target = event.target;
    const icon = target.closest("i");
    if (!icon) {
      return;
    }

    const cardBody = icon.closest(".card-body");
    if (!cardBody) {
      return;
    }

    const productWrapper = cardBody.parentElement.closest(".card-body");
    const quantityEl = productWrapper.querySelector(".quantity");

    if (icon.classList.contains("fa-plus-circle")) {
      const currentQuantity = parseNumber(quantityEl.textContent);
      quantityEl.textContent = currentQuantity + 1;
      updateTotal();
      return;
    }

    if (icon.classList.contains("fa-minus-circle")) {
      const currentQuantity = parseNumber(quantityEl.textContent);
      if (currentQuantity > 0) {
        quantityEl.textContent = currentQuantity - 1;
        updateTotal();
      }
      return;
    }

    if (icon.classList.contains("fa-trash-alt")) {
      productWrapper.remove();
      updateTotal();
      return;
    }

    if (icon.classList.contains("fa-heart")) {
      icon.classList.toggle("liked");
      return;
    }
  });

  updateTotal();
});
