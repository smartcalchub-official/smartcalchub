
function calculateAge() {
    const dob = document.getElementById("dob").value;

    if (!dob) {
        document.getElementById("ageResult").innerText =
        "Please select your date of birth";
        return;
    }

    const birthDate = new Date(dob);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();

    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (
        monthDiff < 0 ||
        (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
        age--;
    }

    document.getElementById("ageResult").innerText =
    "Your Age: " + age + " years";
}



function calculateBMI() {
    let weight = document.getElementById("weight").value;
    let height = document.getElementById("height").value / 100;

    let bmi = weight / (height * height);

    document.getElementById("bmiResult").innerText =
        "BMI: " + bmi.toFixed(2);
}

function calculatePercentage() {
    let obtained = document.getElementById("obtainedMarks").value;
    let total = document.getElementById("totalMarks").value;

    let percentage = (obtained / total) * 100;

    document.getElementById("percentageResult").innerText =
        "Percentage: " + percentage.toFixed(2) + "%";
}

function generatePassword() {
    let chars =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$";

    let password = "";

    for (let i = 0; i < 12; i++) {
        password += chars.charAt(
            Math.floor(Math.random() * chars.length)
        );
    }

    document.getElementById("passwordResult").innerText = password;
}

function generateQR() {
    let text = document.getElementById("qrText").value;

    document.getElementById("qrResult").innerHTML =
        "<img src='https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" +
        text +
        "'>";
}

function toggleDarkMode() {
    

    document.body.classList.toggle("dark");

    const btn = document.getElementById("darkModeBtn");

    if (document.body.classList.contains("dark")) {
        btn.textContent = "Light Mode";
    } else {
        btn.textContent = "Dark Mode";
    }
}

function convertMeter() {
    let meter = document.getElementById("meterInput").value;

    let cm = meter * 100;

    document.getElementById("unitResult").innerText =
        meter + " Meter = " + cm + " Centimeters";
}

function calculateEMI() {
    let principal = parseFloat(document.getElementById("loanAmount").value);
    let annualRate = parseFloat(document.getElementById("interestRate").value);
    let years = parseInt(document.getElementById("loanYears").value);

    let monthlyRate = annualRate / 12 / 100;
    let months = years * 12;

    let emi =
        (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
        (Math.pow(1 + monthlyRate, months) - 1);

    document.getElementById("emiResult").innerText =
        "Monthly EMI: ₹" + emi.toFixed(2);
}

function calculateDiscount() {
    let price = parseFloat(document.getElementById("originalPrice").value);
    let discount = parseFloat(document.getElementById("discountPercent").value);

    let finalPrice = price - (price * discount / 100);

    document.getElementById("discountResult").innerText =
        "Final Price: ₹" + finalPrice.toFixed(2);
}

function convertCurrency() {
    let usd = parseFloat(document.getElementById("usdAmount").value);

    let inr = usd * 85;

    document.getElementById("currencyResult").innerText =
        usd + " USD = ₹" + inr.toFixed(2);
}

function calculateGST() {
    let amount = parseFloat(document.getElementById("gstAmount").value);
    let rate = parseFloat(document.getElementById("gstRate").value);

    let gst = (amount * rate) / 100;
    let total = amount + gst;

    document.getElementById("gstResult").innerText =
        "GST: ₹" + gst.toFixed(2) +
        " | Total: ₹" + total.toFixed(2);
}
function calculateSIP() {
    let P = parseFloat(document.getElementById("sipAmount").value);
    let annualRate = parseFloat(document.getElementById("sipRate").value);
    let years = parseFloat(document.getElementById("sipYears").value);

    if (!P || !annualRate || !years) {
        document.getElementById("sipResult").innerHTML =
            "Please enter all values";
        return;
    }

    let r = annualRate / 12 / 100;
    let n = years * 12;

    let maturity = P * (((Math.pow(1 + r, n)) - 1) / r) * (1 + r);

    document.getElementById("sipResult").innerHTML =
        "Estimated Maturity Value: ₹" + maturity.toFixed(2);
}
function calculateCI() {
    let P = parseFloat(document.getElementById("principal").value);
    let R = parseFloat(document.getElementById("rate").value);
    let T = parseFloat(document.getElementById("time").value);

    if (!P || !R || !T) {
        document.getElementById("ciResult").innerHTML =
            "Please enter all values";
        return;
    }

    let amount = P * Math.pow((1 + R / 100), T);
    let ci = amount - P;

    document.getElementById("ciResult").innerHTML =
        "Compound Interest: ₹" + ci.toFixed(2) +
        "<br>Total Amount: ₹" + amount.toFixed(2);
}
function calculateSI() {
    let P = parseFloat(document.getElementById("siPrincipal").value);
    let R = parseFloat(document.getElementById("siRate").value);
    let T = parseFloat(document.getElementById("siTime").value);

    if (!P || !R || !T) {
        document.getElementById("siResult").innerHTML =
            "Please enter all values";
        return;
    }

    let SI = (P * R * T) / 100;
    let total = P + SI;

    document.getElementById("siResult").innerHTML =
        "Simple Interest: ₹" + SI.toFixed(2) +
        "<br>Total Amount: ₹" + total.toFixed(2);
}
const searchBox = document.getElementById("searchBox");

searchBox.addEventListener("keyup", function () {
    let searchText = searchBox.value.toLowerCase();

    let calculators = document.querySelectorAll(".calculator");

    calculators.forEach(function (calc) {
        let text = calc.innerText.toLowerCase();

        if (text.includes(searchText)) {
            calc.style.display = "block";
        } else {
            calc.style.display = "none";
        }
    });

