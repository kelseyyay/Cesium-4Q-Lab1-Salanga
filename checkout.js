const QUERY = window.location.search;

const PARAMS = new URLSearchParams(QUERY);

function processData() {

    let name = PARAMS.get("name");
    let money = PARAMS.get("money");


    document.getElementById("greeting").innerText = `Hello, ${name}!`;

    let pen = Number(PARAMS.get("pen"));

    document.getElementById("pensDisplay").innerText =
        `You ordered: ${pen} pen/s`;


    let calculator = Number(PARAMS.get("calculator"));

    document.getElementById("calculatorDisplay").innerText =
        `You ordered: ${calculator} calculator/s`;

    var resultValue = ((pen * 10) + (calculator * 500));

    let total = Number(PARAMS.get("resultValue"));

    document.getElementById("total").innerText =
        `Your total is: ${resultValue}`;


    let change = money - resultValue;

    var result;

    if (change >= 0) {
        result = change;
    }

    else {
        result = "You don't have enough money :(";
    }

    document.getElementById("result").innerText =
        `Your change is: ${result}`;
}

