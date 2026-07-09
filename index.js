const dropList = document.querySelectorAll(".drop-list select");
dropList.forEach((select, index) => {

    for (let currency in country_list) {

        let selected = "";

        if (index === 0 && currency === "INR") {
            selected = "selected";
        }

        if (index === 1 && currency === "USD") {
            selected = "selected";
        }

        let option = `<option value="${currency}" ${selected}>${currency}</option>`;

        select.insertAdjacentHTML("beforeend", option);
    }

    loadFlag(select);

    select.addEventListener("change", (e) => {
        loadFlag(e.target);
    });

});


function loadFlag(element) {

    let currencyCode = element.value;
    let countryCode = country_list[currencyCode];

    let imgTag = element.parentElement.querySelector("img");

    imgTag.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
}


const amount = document.getElementById("ch1");

const btn = document.getElementById("convertBtn");

const result = document.getElementById("ExchangeRate");


btn.addEventListener("click", getExchangeRate);


async function getExchangeRate() {

    let money = amount.value.trim();

    if (money === "" || money <= 0) {
        alert("Please Enter Amount");
        amount.focus();
        return;
    }

    let fromCurrency = dropList[0].value;
    let toCurrency = dropList[1].value;

    let url = `https://open.er-api.com/v6/latest/${fromCurrency}`;

    try {

        let response = await fetch(url);
        let data = await response.json();

        let rate = data.rates[toCurrency];

        let convertedAmount = (money * rate).toFixed(2);

        result.innerHTML = `${money} ${fromCurrency} = ${convertedAmount} ${toCurrency}`;

        
        amount.value = "";

       
        amount.focus();

    } catch (error) {

        result.innerHTML = "Error fetching exchange rate.";
        console.log(error);

    }
}
amount.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        event.preventDefault();
        btn.click();
    }

});