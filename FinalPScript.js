// airport JSON //
// I only did a the top few most popular airports and just for airports in Oregon to save time //
const airportData = {
  "airports": [
    {
      "name": "Portland International Airport",
      "city": "Portland",
      "airportCode": "PDX"
    },
    {
      "name": "Eugene Airport (Mahlon Sweet Field)",
      "city": "Eugene",
      "airportCode": "EUG"
    },
    {
      "name": "Rogue Valley International-Medford Airport",
      "city": "Medford",
      "airportCode": "MFR"
    },
    {
      "name": "Roberts Field (Redmond Municipal Airport)",
      "city": "Redmond",
      "airportCode": "RDM"
    },
    {
      "name": "Southwest Oregon Regional Airport",
      "city": "North Bend",
      "airportCode": "OTH"
    },
    {
      "name": "Crater Lake-Klamath Regional Airport",
      "city": "Klamath Falls",
      "airportCode": "LMT"
    },
    {
      "name": "Eastern Oregon Regional Airport",
      "city": "Pendleton",
      "airportCode": "PDT"
    },
    {
      "name": "Salem-Willamette Valley Airport",
      "city": "Salem",
      "airportCode": "SLE"
    },
    {
      "name": "Astoria Regional Airport",
      "city": "Astoria",
      "airportCode": "AST"
    },
    {
      "name": "Aurora State Airport",
      "city": "Aurora",
      "airportCode": "UAO"
    },
    {
      "name": "Portland-Hillsboro Airport",
      "city": "Hillsboro",
      "airportCode": "HIO"
    },
    {
      "name": "Portland-Troutdale Airport",
      "city": "Troutdale",
      "airportCode": "TTD"
    },
    {
      "name": "Scappoose Industrial Airpark",
      "city": "Scappoose",
      "airportCode": "SPB"
    },
    {
      "name": "Corvallis Municipal Airport",
      "city": "Corvallis",
      "airportCode": "CVO"
    },
    {
      "name": "McMinnville Municipal Airport",
      "city": "McMinnville",
      "airportCode": "MMV"
    },
    {
      "name": "Newport Municipal Airport",
      "city": "Newport",
      "airportCode": "ONP"
    },
    {
      "name": "Baker City Municipal Airport",
      "city": "Baker City",
      "airportCode": "BKE"
    },
    {
      "name": "Roseburg Regional Airport",
      "city": "Roseburg",
      "airportCode": "RBG"
    }
  ]
}

// HISTORY ARRAY

let flights = [];

// ADD TO LOG

function addFlightToLog() {

    let date = document.getElementById("flightDate").value;

    let departure = document.getElementById("departure").value;

    let destination = document.getElementById("destination").value;

    let flightTime = document.getElementById("decimalTime").value;

    // Check that all fields are filled in
    if (date === "" || departure === "" || destination === "" || flightTime === "") {

        alert("Please complete all flight information.");

        return;
    }

    // flight object
    let flight = {
        date: date,
        departure: departure.toUpperCase().trim(),
        destination: destination.toUpperCase().trim(),
        hours: Number(flightTime)
    };

    // Add flight to the array
    flights.push(flight);

    displayHistory();

    calculateTotalHours();

}


// DISPLAY FLIGHT HISTORY

function displayHistory() {

    let historyList = document.getElementById("historyList");

    // Clear the current history
    historyList.innerHTML = "";

    // Display each flight
    flights.forEach(function(flight, index) {

        let entry = document.createElement("div");

        entry.className = "history-entry";

        let flightInfo = document.createElement("p");

        flightInfo.textContent =
            flight.date + " | " +
            flight.departure + " → " +
            flight.destination + " | " +
            flight.hours.toFixed(2) + " hours";

        // Create delete button
        let deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        // Delete the selected flight
        deleteButton.addEventListener("click", function() {

            deleteFlight(index);

        });

        // Add flight information and button to entry
        entry.appendChild(flightInfo);

        entry.appendChild(deleteButton);

        historyList.appendChild(entry);

    });

}
// DELETE FLIGHT BUTTON // 

function deleteFlight(index) {

    // Remove selected flight from array
    flights.splice(index, 1);

    // Update history display
    displayHistory();

    // Recalculate total hours
    calculateTotalHours();

}

// CALCULATE TOTAL HOURS

function calculateTotalHours() {

    let total = 0;

    flights.forEach(function(flight) {

        total = total + flight.hours;

    });

    document.getElementById("totalHours").textContent = total.toFixed(2);

}


// airport search // 
function searchAirports(searchTerm) {

    searchTerm = searchTerm.toLowerCase().trim();

    let results = airportData.airports.filter(function(airport) {

        return (
            airport.name.toLowerCase().includes(searchTerm) ||
            airport.city.toLowerCase().includes(searchTerm) ||
            airport.airportCode.toLowerCase().includes(searchTerm)
        );

    });

    return results;
}
// airport search button // 
document.getElementById("lookupButton").addEventListener("click", function() {

    let searchTerm = document.getElementById("airportSearch").value;

    let results = searchAirports(searchTerm);

    let resultDiv = document.getElementById("airportResult");

    resultDiv.innerHTML = "";

    if (results.length > 0) {

        results.forEach(function(airport) {

            let airportInfo = document.createElement("p");

            airportInfo.textContent =
                airport.name + " (" + airport.airportCode + ")";

            resultDiv.appendChild(airportInfo);

        });

    } else {

        resultDiv.textContent = "No airport found.";

    }

});

// FLIGHT TIME CONVERTER
// This converts the hours and minutes into a decimal format used for recording pilot flight hours//


function convertTime(flightTime) {

    // Separate hours and minutes
    let timeParts = flightTime.split(":");

    let hours = Number(timeParts[0]);
    let minutes = Number(timeParts[1]);

    // Convert minutes into decimal hours
    let decimalTime = hours + (minutes / 60);

    // round to two decimal places
    return decimalTime.toFixed(2);
}

// FLIGHT TIME INPUT EVENT
// I would love some feedback from this function because we did not cover it in class and had to look it up in W3 and asked AI, line 295 specifically //

document.getElementById("flightTime").addEventListener("input", function() {

    let flightTime = document.getElementById("flightTime").value;

    let decimalOutput = document.getElementById("decimalTime");

    // Check that the time has the correct format
    if (/^\d{1,2}:\d{2}$/.test(flightTime)) {

        let timeParts = flightTime.split(":");

        let hours = Number(timeParts[0]);
        let minutes = Number(timeParts[1]);

        // Check that the hours and minutes are valid
        if (hours >= 0 && minutes >= 0 && minutes < 60) {

            decimalOutput.value = convertTime(flightTime);

        } else {

            decimalOutput.value = "";

        }

    } else {

        decimalOutput.value = "";

    }

});

// Today button //

function setToday() {

    let today = new Date();

    let year = today.getFullYear();

    let month = String(today.getMonth() + 1).padStart(2, "0");

    let day = String(today.getDate()).padStart(2, "0");

    let currentDate = year + "-" + month + "-" + day;

    document.getElementById("flightDate").value = currentDate;

}
document.getElementById("todayButton").addEventListener("click", function() {

    setToday();

});
// ADD TO LOG BUTTON

document.getElementById("addToLogButton").addEventListener("click", function() {

    addFlightToLog();

});