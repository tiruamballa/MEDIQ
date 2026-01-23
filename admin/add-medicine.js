function saveMedicine() {

    let id = medId.value.trim();
    let name = medName.value.trim();
    let type = medType.value;

    let unit = "";
    if (type === "Tablet") unit = "tablet";
    else if (type === "Syrup") unit = "ml";
    else if (type === "Powder") unit = "packet";

    let purposeVal = purpose.value.trim();
    let dosageVal = dosage.value.trim();
    let costVal = cost.value;
    let warningVal = warnings.value.trim();
    let imageVal = image.value.trim();

    let timing = [];
    document
        .querySelectorAll(".checkbox-group input:checked")
        .forEach(cb => timing.push(cb.value));

    // 🔴 Validation
    if (!id || !name || !type || !unit || !purposeVal || !dosageVal || !costVal || timing.length === 0) {
        msg.innerText = "❌ Please fill all required fields";
        msg.style.color = "red";
        return;
    }

    let medicines = JSON.parse(localStorage.getItem("medicines")) || [];

    // 🔴 Prevent duplicate ID
    let exists = medicines.some(med => med.id === id);
    if (exists) {
        msg.innerText = "❌ Medicine ID already exists";
        msg.style.color = "red";
        return;
    }

    let medicine = {
        id: id,
        name: name,
        type: type,
        purpose: purposeVal,
        dosage: dosageVal,
        timing: timing,
        unit: unit,
        cost_per_unit: Number(costVal),
        warnings: warningVal,
        image: imageVal
    };

    medicines.push(medicine);
    localStorage.setItem("medicines", JSON.stringify(medicines));

    msg.innerText = "✅ Medicine saved.Add another medines below.";
    msg.style.color = "green";

    // Reset form
    document.querySelector("form")?.reset();

    // Reset image preview
    preview.style.display = "none";
}
