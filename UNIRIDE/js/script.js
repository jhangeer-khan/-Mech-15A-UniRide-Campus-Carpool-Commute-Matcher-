
const sampleMatches = [
    {
        zone: "North Zone",
        destination: "Main Campus",
        time: "8:00 AM"
    },

    {
        zone: "East Zone",
        destination: "Main Campus",
        time: "9:00 AM"
    },

    {
        zone: "West Zone",
        destination: "Main Campus",
        time: "10:00 AM"
    }
];

const form = document.getElementById("matchForm");

const results = document.getElementById("results");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const zone = document.getElementById("zone").value;

    const destination =
        document.getElementById("destination").value;

    const time = document.getElementById("time").value;

    const matches = sampleMatches.filter(function(item) {

        return item.zone === zone &&
               item.destination === destination &&
               item.time === time;

    });

    if (matches.length > 0) {

        results.innerHTML = `
            <div class="card">
                <h3>Sample Match Found!</h3>
                <p>Starting Zone: ${matches[0].zone}</p>
                <p>Destination: ${matches[0].destination}</p>
                <p>Preferred Time: ${matches[0].time}</p>
            </div>
        `;

    } else {

        results.innerHTML = `
            <div class="card">
                <h3>No Sample Match Found</h3>
                <p>Try another combination.</p>
            </div>
        `;

    }

});
