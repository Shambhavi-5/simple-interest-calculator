function calculateInterest() {
    // Get input values
    const principal = parseFloat(document.getElementById("principal").value);
    const rate = parseFloat(document.getElementById("rate").value);
    const years = parseFloat(document.getElementById("years").value);
    
    // Validate inputs
    if (isNaN(principal) || isNaN(rate) || isNaN(years)) {
        alert("Please enter valid numbers for all fields");
        return;
    }
    
    if (principal < 0 || rate < 0 || years < 0) {
        alert("Please enter non-negative values");
        return;
    }
    
    // Calculate simple interest: SI = P * R * T / 100
    const simpleInterest = (principal * rate * years) / 100;
    
    // Calculate total amount: A = P + SI
    const totalAmount = principal + simpleInterest;
    
    // Display results
    document.getElementById("result").textContent = "$" + simpleInterest.toFixed(2);
    document.getElementById("total").textContent = "$" + totalAmount.toFixed(2);
}