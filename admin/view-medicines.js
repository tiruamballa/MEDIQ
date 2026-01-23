const medicines = JSON.parse(localStorage.getItem("medicines")) || [];
const stocks = JSON.parse(localStorage.getItem("medicine_stock")) || [];
const list = document.getElementById("list");

const today = new Date().toISOString().split("T")[0];

// combine medicine + stock
let rows = stocks.map(stock => {
    let med = medicines.find(m => m.id === stock.medicine_id);
    if (!med) return null;

    let status = "";
    let color = "";

    if (stock.expiry < today) {
        status = "Expired";
        color = "red";
    } else if (stock.quantity === 0) {
        status = "Stock Finished";
        color = "blue";
    } else {
        status = "Available";
        color = "green";
    }

    return {
        ...stock,
        medicine: med,
        status,
        color
    };
}).filter(Boolean);

// ORDER: red → blue → green
const order = { red: 1, blue: 2, green: 3 };
rows.sort((a, b) => order[a.color] - order[b.color]);

// render
rows.forEach(item => {
    const div = document.createElement("div");
    div.className = `card ${item.color}`;

    div.innerHTML = `
        <div class="info">
            <strong>${item.medicine.name}</strong> (${item.medicine.type})<br>
            Cost: ₹${item.medicine.cost_per_unit} / ${item.medicine.unit}<br>
            Expiry: ${item.expiry}<br>
            Quantity: ${item.quantity}<br>
            <span class="status">${item.status}</span>
        </div>
        <button class="delete-btn" onclick="deleteStock('${item.stock_id}')">
            Delete
        </button>
    `;

    list.appendChild(div);
});

function deleteStock(stockId) {
    let updated = stocks.filter(s => s.stock_id !== stockId);
    localStorage.setItem("medicine_stock", JSON.stringify(updated));
    location.reload();
}

