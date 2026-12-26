
function welcome() {
    alert("Welcome to Campus Canteen!");
}

// Module 1: Variables

function showVariables() {

    var name = "Campus Canteen";
    let price = 80;
    const gst = 5;

    document.getElementById("varResult").innerHTML =
        name + "<br>Price: " + price + "<br>GST: " + gst + "%";

    console.log(name, price, gst);
}

// Module 2: Functions

function showFunction() {

    function add(a, b) {
        return a + b;
    }

    document.getElementById("funResult").innerHTML =
        "Addition: " + add(10, 20);
}

// Module 3: Events

document.getElementById("eventBtn").onclick = function() {

    document.getElementById("eventResult").innerHTML =
        "Button Click Event Worked!";

};

// Module 4: Event Triggers

function triggerEvent() {

    document.getElementById("eventBtn").click();

    document.getElementById("triggerResult").innerHTML =
        "Event Triggered Successfully!";

}

// Module 5: Popup Boxes

function showAlert() {
    alert("Order Successful!");
}

function showConfirm() {

    let answer = confirm("Do you want to continue?");

    document.getElementById("popupResult").innerHTML =
        answer ? "Confirmed!" : "Cancelled!";
}

function showPrompt() {

    let name = prompt("Enter your name");

    document.getElementById("popupResult").innerHTML =
        "Welcome " + name;
}

// Shopping Cart

let items = 0;
let amount = 0;

function addCart(price) {

    items++;
    amount = amount + price;

    document.getElementById("items").innerHTML = items;
    document.getElementById("amount").innerHTML = amount;

}

// Place Order

function placeOrder() {

    if (items == 0) {
        alert("Please add food items!");
    } else {

        let answer = confirm("Confirm your order?");

        if (answer) {
            let name = prompt("Enter your name");

            if (name != null && name.trim() != "") {
                alert("Thank you " + name + "! Order Placed.");
                items = 0;
                amount = 0;

                document.getElementById("items").innerHTML = items;
                document.getElementById("amount").innerHTML = amount;
            }
        }
    }
}
