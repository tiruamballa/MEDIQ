// Load medicines into dropdown
let medicineSelect = document.getElementById("medicineSelect");
let medicines = JSON.parse(localStorage.getItem("medicines")) || [];

medicines.forEach(med => {
    let option = document.createElement("option");
    option.value = med.id;
    option.textContent = `${med.name} (${med.unit})`;
    medicineSelect.appendChild(option);
});

function saveStock() {

    let medicineId = medicineSelect.value;
    let expiryVal = expiry.value;
    let quantityVal = quantity.value;

    if (!medicineId || !expiryVal || !quantityVal) {
        msg.innerText = "❌ Please fill all fields";
        msg.style.color = "red";
        return;
    }

    let stock = {
        stock_id: "stock_" + Date.now(),
        medicine_id: medicineId,
        expiry: expiryVal,
        quantity: Number(quantityVal)
    };

    let stocks = JSON.parse(localStorage.getItem("medicine_stock")) || [];
    stocks.push(stock);
    localStorage.setItem("medicine_stock", JSON.stringify(stocks));

    msg.innerText = "✅ Stock added successfully";
    msg.style.color = "green";

    document.querySelector("stockform")?.reset();
}
