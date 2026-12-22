// UniRide JavaScript

document.addEventListener("DOMContentLoaded", function () {

    console.log("Welcome to UniRide!");

    const buttons = document.querySelectorAll("button");

    buttons.forEach(function(button) {
        button.addEventListener("click", function() {
            alert("Welcome to UniRide - Find Your Ride!");
        });
    });

});
