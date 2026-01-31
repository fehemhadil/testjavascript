// Sélection du prix total
const totalPriceElement = document.querySelector(".total");

// Fonction pour calculer le prix total
function updateTotal() {
  let total = 0;

  const products = document.querySelectorAll(".cart-item");

  products.forEach(product => {
    const price = parseFloat(
      product.querySelector(".unit-price").textContent
    );
    const quantity = parseInt(
      product.querySelector(".quantity").textContent
    );

    total += price * quantity;
  });

  totalPriceElement.textContent = total + " €";
}

// Boutons +
const plusButtons = document.querySelectorAll(".btn-plus");

plusButtons.forEach(button => {
  button.addEventListener("click", function () {
    const quantityElement =
      this.parentElement.querySelector(".quantity");
    quantityElement.textContent =
      parseInt(quantityElement.textContent) + 1;
    updateTotal();
  });
});

// Boutons -
const minusButtons = document.querySelectorAll(".btn-minus");

minusButtons.forEach(button => {
  button.addEventListener("click", function () {
    const quantityElement =
      this.parentElement.querySelector(".quantity");
    let quantity = parseInt(quantityElement.textContent);

    if (quantity > 0) {
      quantityElement.textContent = quantity - 1;
      updateTotal();
    }
  });
});

// Boutons supprimer
const deleteButtons = document.querySelectorAll(".btn-delete");

deleteButtons.forEach(button => {
  button.addEventListener("click", function () {
    const product = this.closest(".cart-item");
    product.remove();
    updateTotal();
  });
});

// Boutons like (coeur)
const likeButtons = document.querySelectorAll(".btn-like");

likeButtons.forEach(button => {
  button.addEventListener("click", function () {
    this.classList.toggle("liked");
  });
});

// Calcul initial
updateTotal();
