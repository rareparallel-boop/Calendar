"use strict";
//Shortcut for selecting elements from the page
const getElement = selector => document.querySelector(selector);

//Get h1 element that will display the month and year
const monthYear = getElement("#month_year");

//Get the calendar table
const calendar = getElement("#calendar");

//Create a Date object for today's date
const today = new Date();

//Get the current month 
const currentMonth = today.getMonth();

//Get the current year
const currentYear = today.getFullYear();

//Array containing names of all the months
const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
];

//Display the current month and year in the h1 element
monthYear.textContent =
monthNames[currentMonth] + " " +
currentYear;

//Create Date object for the first day of the current month
const firstDayOfMonth = new Date(currentYear, currentMonth, 1);

//Get the day of the week for the first day (0=Sunday, 1=Monday, etc)
const startingDay = firstDayOfMonth.getDay();

//Get number of days in current month
const daysInMonth = new Date(currentYear, 
currentMonth + 1, 0).getDate();

//Create first table row for the calendar dates
let row = document.createElement("tr");

//Add blank cells before first day of the month
for (let i = 0; i < startingDay; i++) {
    let cell = document.createElement("td");
    row.appendChild(cell);

}

//Loop through the days of the month
for (let day = 1; day <= daysInMonth; day++) {

    //Create a table cell for the day
    let cell = document.createElement("td");

    //Display the day number inside the cell
    cell.textContent = day;

    //Highlight today's date
    if (day === today.getDate()) {
        cell.className = "today";
    }

    //Add the cell to the current row
    row.appendChild(cell);

    //If it's Saturday, add row to the table
    if ((startingDay + day) % 7 === 0) {
        calendar.appendChild(row);

        //Start new row
        row = document.createElement("tr");
    }

}

//Add final row if it contains any cells
if (row.children.length > 0) {
    calendar.appendChild(row);
}

