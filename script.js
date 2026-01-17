function calculateTip () {
    const bill = parseFloat(document.getElementById("bill").value);
    const tipPercent = parseFloat(document.getElementById("tip-percentage").value);
    const people = parseInt(document.getElementById("people").value);

  if (isNaN(bill) || bill <= 0) {
    alert("Please enter a valid bill amount");
    return;
  }

  if (isNaN(tipPercent) || tipPercent < 0) {
    alert("Please enter a valid tip percentage");
    return;
  }
if(isNaN(people) || people <= 0) {
    alert("Please enter a valid value!")
    return;
}

let tipAmount = (bill * tipPercent) / 100;
let totalBill = bill + tipAmount;
let perPerson = totalBill / people;

document.getElementById("total-bill").textContent = totalBill.toFixed(2);
document.getElementById("tip-amount").textContent = tipAmount.toFixed(2);
document.getElementById("perPerson").textContent = perPerson.toFixed(2);
}



