function discountCalculator() {
    let purchaseAmount = Number(document.getElementById("purchaseAmount").value);
    let hasCoupon = document.getElementById("hasCoupon").value === "true";

    let discount = 0;

    if (purchaseAmount > 100) {
        discount = 0.20;
    } else if (purchaseAmount > 50) {
        discount = 0.10;
    }
    if (hasCoupon) {
        discount += 0.05;
    }
    let finalPrice = purchaseAmount - (purchaseAmount * discount);

    document.getElementById("result").textContent =
        "Final price: $" + finalPrice.toFixed(2);
}