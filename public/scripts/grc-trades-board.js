// An array of fields for the error messages
const fields = [
    { id: 'jobTitle', message: 'Please enter a job title.' },
    { id: 'companyName', message: 'Please enter a company name.' },
    { id: 'tradeArea', message: 'Please choose a trade area.' },
    { id: 'location', message: 'Please enter a location.' },
    { id: 'listingType', message: 'Please choose job or internship.' },
    { id: 'expirationDate', message: 'Please choose an expiration date.' },
    { id: 'applicationUrl', message: 'Please enter an application URL.' }
];

// An array that holds all elements of all filter buttons
let filterButtons = Array.from(document.querySelectorAll('.filter-button'));
let activeFilter = document.querySelector('.filter-button.active');

// When a filter button is clicked, search for current active button and remove active, then set new filter to active
// Also collects data-trade attribute from current button and applies the filter directly to datatable
const handleClick = (e) => {

    // Grabs initialized data table
    const table = $('.jobs-table').DataTable();

    // Stores value of the trade associated with current active filter
    const trade = e.currentTarget.dataset.trade;

    // Adds active to current filter
    e.currentTarget.classList.add('active');

    // Checks whether the active filter is not empty and is not the current filter
    if (activeFilter != null && activeFilter != e.currentTarget) {
        // If the active filter is not the current filter, remove active from it
        activeFilter.classList.remove('active');
    }

    // Sets the active filter to the current filter if different
    activeFilter = e.currentTarget;

    // Searches for records on data table that match current data-trade value
    // The fourth column is checked since it's the one holding the data for a given record's trade
    // .draw() redraws the table dynamically based on this search
    table.column(3).search(trade).draw();
}

// Loops through all filter buttons with a listener and calls handleClick
filterButtons.forEach(node => {
    node.addEventListener('click', handleClick)
});

// Animations each row of the DataTable in a cascading, sequential manner, staggered 50 ms between each other.
function animateTableRows(rows) {
    rows.forEach((row, index) => {
        const childRow = row.nextElementSibling;
        row.style.animationDelay = `${Math.min(index * 50, 500)}ms`; // Caps animation delay for long lists
        row.classList.add('row-enter'); // Points to a class name used in CSS that contains visual logic of animation
        if (childRow && childRow.classList.contains('child')) {
            childRow.style.animationDelay = row.style.animationDelay; // Caps animation delay for long lists
            console.log(index, childRow, childRow.style.animationDelay);
        }
        row.addEventListener('animationend', () => {
            row.classList.remove('row-enter'); // When animation ends, removes the class name from table row to prevent animation looping
            row.style.animationDelay = '';
            if (childRow && childRow.classList.contains('child')) {
                childRow.style.animationDelay = 'row.style.animationDelay';
            }
        },
            { once: true });
    });
}

// Validates the form data submitted
function validateForm() {

    // Stores boolean to check for validity. True by default.
    let isValid = true;

    // Loops through each element of the fields array and grabs id and error messages
    fields.forEach(function (field) {
        const input = document.getElementById(field.id);
        const error = document.getElementById(field.id + 'Error');
        const value = input.value.trim();

        // Sets error content to an empty string if it was populated beforehand
        error.textContent = '';

        // Checks if required fields are empty or not
        // If they are, populate error with the current field's error message and set isValid to false
        // If checks pass, the URL has an additional layer of validation to check for the correct protocol
        if (value === '') {
            error.textContent = field.message;
            isValid = false;
        } else if (field.id === 'applicationUrl') {
            if (!value.startsWith('http://') && !value.startsWith('https://')) {
                error.textContent = 'URL must start with http:// or https://';
                isValid = false;
            }
        } else if (field.id === 'expirationDate') {
            // Builds today's date as YYYY-MM-DD in the user's local time
            const now = new Date();
            const today = now.getFullYear() + '-' +
                String(now.getMonth() + 1).padStart(2, '0') + '-' +
                String(now.getDate()).padStart(2, '0');

            // Date inputs return YYYY-MM-DD, so strings compare correctly
            if (value < today) {
                error.textContent = 'Expiration date cannot be before today.';
                isValid = false;
            }
        }
    });

    // If valid, form submits. If not, form does not submit
    return isValid;
}

// Loops through each field and removes error messages if input data is modified
// If the data is still incorrect, the error message is diaplyed again on submit, handled by the validateForm function once again
fields.forEach(function (field) {

    // Stores the id of the current element
    const input = document.getElementById(field.id);

    // Checks to see if HTML element exists to prevent exceptions
    if (input) {
        // When user modifies input, removes error message
        input.addEventListener('input', function () {
            document.getElementById(field.id + 'Error').textContent = '';
        });
    }
});