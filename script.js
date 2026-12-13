
const form = document.getElementById("converter-form");

const amountInput = document.getElementById("amount");
const fromCurrency = document.getElementById("from-currency");
const toCurrency = document.getElementById("to-currency");

const result = document.getElementById("result");
const convertedValue = document.getElementById("converted-value");
const message = document.getElementById("message");

// Enter your own API key here
const API_KEY = "use your api key";

form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const amount = Number(amountInput.value);
    const from = fromCurrency.value;
    const to = toCurrency.value;

    if (!Number.isFinite(amount) || amount <= 0) {
        message.textContent = "Please enter a valid amount.";
        result.style.display = "none";
        return;
    }

    if (from === to) {
        convertedValue.textContent =
            `${amount} ${from} = ${amount} ${to}`;

        result.style.display = "block";
        message.textContent = "";
        return;
    }

    message.textContent = "Converting...";
    result.style.display = "none";

    try {

        const url =
            `https://api.currencyapi.com/v3/latest?apikey=${API_KEY}&base_currency=${from}`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Unable to fetch exchange rates.");
        }

        const data = await response.json();

        if (!data.data || !data.data[to]) {
            throw new Error("Currency data not available.");
        }

        const rate = data.data[to].value;

        const convertedAmount = amount * rate;

        convertedValue.textContent =
            `${amount} ${from} = ${convertedAmount.toFixed(2)} ${to}`;

        result.style.display = "block";
        message.textContent = "";

    } catch (error) {

        message.textContent =
            "Error: " + error.message;

    }

});
