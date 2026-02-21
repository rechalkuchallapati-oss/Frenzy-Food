document.addEventListener("DOMContentLoaded", () => {

    /* =========================
       1. SEARCH FUNCTION
    ========================= */

    const searchBox = document.getElementById("searchBox");
    const menuCards = document.querySelectorAll(".menu_card");

    if (searchBox) {
        searchBox.addEventListener("keyup", () => {
            const searchValue = searchBox.value.toLowerCase();

            menuCards.forEach(card => {
                const foodName = card.querySelector("h2").innerText.toLowerCase();
                card.style.display = foodName.includes(searchValue) ? "block" : "none";
            });
        });
    }

    /* =========================
       2. ADD TO CART
    ========================= */

    let cart = [];
    const cartCount = document.getElementById("cartCount");

    document.querySelectorAll(".menu_btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();

            const card = btn.closest(".menu_card");
            const foodName = card.querySelector("h2").innerText;
            const price = card.querySelector("h3").innerText;

            cart.push({ foodName, price });

            if (cartCount) {
                cartCount.innerText = cart.length;
            }

            alert(foodName + " added to cart");
        });
    });

    /* =========================
       3. LIKE (HEART)
    ========================= */

    document.querySelectorAll(".small_card i").forEach(heart => {
        heart.addEventListener("click", () => {
            heart.classList.toggle("active");
        });
    });

    /* =========================
       4. ORDER FORM SUBMIT
    ========================= */

    const orderForm = document.getElementById("orderForm");
    const receiptSection = document.getElementById("receiptSection");

    if (orderForm) {
        orderForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const orderData = {
                name: document.getElementById("name").value,
                email: document.getElementById("email").value,
                phone: document.getElementById("phone").value,
                quantity: document.getElementById("quantity").value,
                food: document.getElementById("food").value,
                address: document.getElementById("address").value,
                cart: cart
            };

            fetch("/order", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(orderData)
            })
            .then(res => res.json())
            .then(data => {

                /* ===== Fill Receipt ===== */
                document.getElementById("bill-name").innerText = orderData.name;
                document.getElementById("bill-phone").innerText = orderData.phone;
                document.getElementById("bill-food").innerText = orderData.food;
                document.getElementById("bill-quantity").innerText = orderData.quantity;
                document.getElementById("bill-total").innerText =
                    "₹" + (orderData.quantity * 120);

                /* ===== UI Changes ===== */
                orderForm.style.display = "none";
                receiptSection.style.display = "block";
                receiptSection.scrollIntoView({ behavior: "smooth" });

                /* ===== Reset ===== */
                cart = [];
                if (cartCount) cartCount.innerText = 0;

            })
            .catch(() => {
                alert("Server error. Please try again.");
            });
        });
    }

});
