
// Module 1: Variables

function showVariables() {
    var name = "Campus Canteen";
    let price = 80;
    const gst = 5;

    document.getElementById("varResult").innerHTML =
        name + "<br>Price: ₹" + price + "<br>GST: " + gst + "%";

    console.log(name, price, gst);
}




// Shopping Cart

let items = 0;
let amount = 0;

function addCart(price) {
    items = items + 1;
    amount = amount + price;

    updateCart();
}

function updateCart() {
    document.getElementById("items").innerHTML = items;
    document.getElementById("amount").innerHTML = "₹" + amount;
}


// Place Order

function placeOrder() {

    if (items === 0) {
        alert("Please add food items to your cart!");
        return;
    }

    let answer = confirm("Do you want to place your order?");

    if (answer) {
        let customerName = prompt("Enter your name:");

        if (customerName !== null && customerName.trim() !== "") {
            alert("Thank you " + customerName +
                "! Your order has been placed successfully.");

            items = 0;
            amount = 0;

            updateCart();
        }
    }
}


/* Typewriter.js - Header Animation */

let typing = document.getElementById("typing");

if (typing) {
    new Typewriter(typing, {
        loop: true,
        delay: 60
    })
    .typeString("Welcome to Campus Canteen!")
    .pauseFor(1500)
    .deleteAll()
    .typeString("Campus Canteen")
    .pauseFor(1500)
    .deleteAll()
    .start();
}



VanillaTilt.init(
    document.querySelectorAll(".food"),
    {
        max: 10,
        speed: 400,
        glare: true,
        "max-glare": 0.2
    }
);



/* Library 2: Particles.js */

if (document.getElementById("particles-js")) {

    particlesJS("particles-js", {

        particles: {
            number: {
                value: 40
            },

            color: {
                value: "#e7500a"
            },

            shape: {
                type: "circle"
            },

            opacity: {
                value: 0.5
            },

            size: {
                value: 4
            },

            move: {
                enable: true,
                speed: 2
            },

            line_linked: {
                enable: true,
                distance: 150,
                color: "#e65e10",
                opacity: 0.3,
                width: 1
            }
        },

        interactivity: {
            events: {
                onhover: {
                    enable: true,
                    mode: "grab"
                },

                onclick: {
                    enable: true,
                    mode: "push"
                }
            }
        }

    });

}
