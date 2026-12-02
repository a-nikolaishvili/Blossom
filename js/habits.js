// By Paige Braney 261231409

// JavaScript for Habits page

// Show today's habits, let the user tick them off, and add new habits

// Store file paths
const HABITS_URL = "php/habits.php";

// Pictures for the checkbox
const BOX_EMPTY = "assets/icons/square.svg";
const BOX_CHECKED = "assets/icons/check-square.svg";

// Category currently shown ("All" shows every category)
let currentCategory = "All";

// Count the loads so an old, slow answer can't replace a newer one
let loadCount = 0;

// Whether list is in deletion mode or not
let deleting = false;

// Smallest and largest possible daily goal
const GOAL_MIN = 1;
const GOAL_MAX = 50;

// Clear the saved login and go back to the login page
function goToLogin() {
    localStorage.removeItem("ticket");
    localStorage.removeItem("username");
    window.location.href = "login.html";
}

// Show username in the header
function displayProfile() {
    const username = localStorage.getItem("username");
    document.getElementById("nickname").textContent = "@" + (username || "User");
}

// Show a message in the element with this id, in red (error) or green (success)
// An empty text clears the message
function setMessage(id, text, isSuccess) {
    const message = document.getElementById(id);
    message.textContent = text;

    if (text === "") {
        message.className = "form-message";
    } else {
        message.className = "form-message " + (isSuccess ? "success" : "error");
    }
}

// Send a request to habits.php and return the answer as an object
// fields holds the extra values for this request, for example { habit_id: 5 }
// Return null if the user was sent to the login page
async function callHabits(functionName, fields) {

    // Get ticket from local storage
    const ticket = localStorage.getItem("ticket");

    // If there was no ticket, user was never logged in, so send them to login page
    if (!ticket) {
        goToLogin();
        return null;
    }

    // Create form with the function name, the ticket and the extra fields
    const data = new FormData();
    data.append("functionName", functionName);
    data.append("ticket", ticket);

    for (const name of Object.keys(fields)) {
        data.append(name, fields[name]);
    }

    // Send request to habits.php
    const response = await fetch(HABITS_URL, {
        method: "POST",
        body: data
    });

    // Result of the request
    const result = await response.json();

    // habits.php answers "Invalid ticket" when the login has expired
    if (result.error === "Invalid ticket") {
        goToLogin();
        return null;
    }

    return result;
}

// Change one habit's checkbox between empty and ticked
function showTick(button, isDone) {
    button.querySelector(".habit-box").src = isDone ? BOX_CHECKED : BOX_EMPTY;
    button.setAttribute("aria-pressed", isDone ? "true" : "false");
    button.closest(".habit-item").classList.toggle("done", isDone);
}

// Add one habit to the list using the template in the HTML
function showHabit(habit) {
    const template = document.getElementById("habit-template");
    const row = template.content.cloneNode(true);

    const item = row.querySelector(".habit-item");
    const button = row.querySelector(".habit-check");

    // Fill in this habit's details
    item.dataset.habitId = habit.habit_id;
    row.querySelector(".habit-name").textContent = habit.habit_name;
    button.setAttribute("aria-label", "Mark " + habit.habit_name + " as done");

    // Show the box ticked if the habit was already done today
    showTick(button, Number(habit.is_done) === 1);

    // Tick the habit off when the box is clicked
    button.onclick = function() {
        markDone(habit.habit_id, button);
    };

    // Delete the habit when its delete button is clicked (only visible in deletion mode)
    const deleteButton = row.querySelector(".habit-delete");
    deleteButton.setAttribute("aria-label", "Delete " + habit.habit_name);

    deleteButton.onclick = function() {
        deleteHabit(habit.habit_id, habit.habit_name, deleteButton);
    };

    document.getElementById("habit-list").appendChild(row);
}

// Get today's habits for the chosen category and show them
async function loadHabits() {
    const list = document.getElementById("habit-list");
    const empty = document.getElementById("empty-message");

    // Remember which load this is
    loadCount++;
    const thisLoad = loadCount;

    try {
        const result = await callHabits("SHOW_HABITS", { habit_category: currentCategory });

        // Ignore the answer if the user was sent away or picked another category since
        if (!result || thisLoad !== loadCount) {
            return;
        }

        if (result.error) {
            console.log(result.error);
            setMessage("message", "Could not load your habits.", false);
            return;
        }

        // Replace the old list with the new one
        const habits = result.habits || [];
        list.innerHTML = "";

        for (const habit of habits) {
            showHabit(habit);
        }

        // Show a message when there is nothing for today
        empty.hidden = habits.length > 0;

        // If something goes wrong (for example, no connection), tell the user
    } catch (error) {
        console.log("Could not load habits: " + error.message);
        setMessage("message", "Could not reach the server. Please try again.", false);
    }
}

// Load the habits and make sure an unexpected error is written to the Console
function refreshHabits() {
    loadHabits().catch(function(error) {
        console.log("Loading habits failed: " + error.message);
    });
}

// Get user's daily goal and show it in the goal box
async function loadGoal() {
    const input = document.getElementById("goal-input");
    const button = document.getElementById("save-goal");

    try {
        const result = await callHabits("SHOW_GOAL", {});

        if (!result) {
            return;
        }

        if (result.error) {
            console.log(result.error);
            setMessage("goal-message", "Could not load your daily goal.", false);
            return;
        }

        // Show the goal and let the user change it
        input.value = result.goal;
        input.disabled = false;
        button.disabled = false;

        // If something goes wrong (for example, no connection), tell the user
    } catch (error) {
        console.log("Could not load the goal: " + error.message);
        setMessage("goal-message", "Could not reach the server. Please try again.", false);
    }
}

// Load daily goal and make sure an unexpected error is written to the Console
function refreshGoal() {
    loadGoal().catch(function(error) {
        console.log("Loading the goal failed: " + error.message);
    });
}

// Check the goal, then ask the server to save it
async function saveGoal(event) {

    // Stop the browser from reloading the page when the form is submitted
    event.preventDefault();

    const input = document.getElementById("goal-input");
    const button = document.getElementById("save-goal");
    const goal = Number(input.value);

    // Check done in the browser first (the server checks again)
    if (input.value.trim() === "" || !Number.isInteger(goal) || goal < GOAL_MIN || goal > GOAL_MAX) {
        setMessage("goal-message", "Please enter a whole number from " + GOAL_MIN + " to " + GOAL_MAX + ".", false);
        return;
    }

    // Turn off the button while saving, and clear old messages
    button.disabled = true;
    setMessage("goal-message", "", false);

    let saved = false;

    try {
        const result = await callHabits("STORE_GOAL", { new_goal: goal });

        if (!result) {
            return;
        }

        if (Number(result.status) === 1) {
            saved = true;
        } else {
            console.log(result.error);
        }

        // If something goes wrong (for example, no connection), write a note to the Console
    } catch (error) {
        console.log("Could not save the goal: " + error.message);
    }

    if (saved) {
        setMessage("goal-message", "Goal saved! Finish " + goal + (goal === 1 ? " habit" : " habits") + " a day to keep your streak.", true);
    } else {
        setMessage("goal-message", "Could not save your goal. Please try again.", false);
    }

    button.disabled = false;
}

// Tell the server a habit was done today, then tick the box
async function markDone(habitId, button) {

    // Already done: The server has no way to undo it, so there is nothing to do
    if (button.getAttribute("aria-pressed") === "true") {
        return;
    }

    // Turn off the button while saving so it can't be clicked twice
    button.disabled = true;
    setMessage("message", "", false);

    let saved = false;

    try {
        const result = await callHabits("HABIT_DONE", { habit_id: habitId });

        if (!result) {
            return;
        }

        if (result.error) {
            console.log(result.error);
        } else {
            saved = true;
            showTick(button, true);

            // need_to_update is 1 when this habit reached the daily goal
            if (Number(result.need_to_update) === 1) {
                setMessage("message", "Daily goal reached! Save your progress by selecting mood in Calendar!", true);
            }
        }

        // If something goes wrong (for example, no connection), write a note to the Console
    } catch (error) {
        console.log("Could not save the habit: " + error.message);
    }

    if (!saved) {
        setMessage("message", "Could not save that. Please try again.", false);
    }

    button.disabled = false;
}

// Turn deletion mode on or off
function setDeleteMode(on) {
    deleting = on;

    // The "deleting" class makes the CSS swap the checkboxes for delete buttons
    document.getElementById("habit-list").classList.toggle("deleting", on);

    // Update the delete button next to "New Habit"
    const button = document.getElementById("toggle-delete");
    button.setAttribute("aria-pressed", on ? "true" : "false");
    button.setAttribute("aria-label", on ? "Finish deleting habits" : "Delete habit");
    button.querySelector(".add-text").textContent = on ? "Done" : "Delete Habit";
    button.querySelector(".add-plus").textContent = on ? "\u2713" : "\u2212";
}

// Ask the server to delete a habit, then show the updated list
async function deleteHabit(habitId, habitName, button) {

    // Ask first, because the app has no way to undo a deletion
    if (!confirm('Delete "' + habitName + '"?')) {
        return;
    }

    // Turn off the button while deleting so it can't be clicked twice
    button.disabled = true;
    setMessage("message", "", false);

    let deleted = false;

    try {
        const result = await callHabits("HABIT_DELETE", { habit_id: habitId });

        if (!result) {
            return;
        }

        if (Number(result.status) === 1) {
            deleted = true;
        } else {
            console.log(result.error);
        }

        // If something goes wrong (for example, no connection), write a note to the Console
    } catch (error) {
        console.log("Could not delete the habit: " + error.message);
    }

    if (deleted) {
        // Reload the list, the deleted habit is now gone
        refreshHabits();
    } else {
        setMessage("message", "Could not delete that. Please try again.", false);
        button.disabled = false;
    }
}

// Open the pop-up for a new habit
function openAddDialog() {

    // reset() puts back the empty name and the ticked days from the HTML
    document.getElementById("add-form").reset();
    setMessage("add-message", "", false);

    document.getElementById("add-dialog").showModal();
    document.getElementById("habit-name").focus();
}

// Check the new habit form, then ask the server to add it
async function addHabit(event) {

    // Stop the browser from reloading the page when the form is submitted
    event.preventDefault();

    // Get what the user entered
    const name = document.getElementById("habit-name").value.trim();
    const category = document.getElementById("habit-category").value;
    const saveButton = document.getElementById("save-habit");

    // Build the days as 7 characters, Sunday first, for example "0111110"
    // (this is the format habits.php expects)
    const dayList = ["0", "0", "0", "0", "0", "0", "0"];
    const boxes = document.querySelectorAll('#add-form input[name="day"]');

    for (const box of boxes) {
        dayList[Number(box.value)] = box.checked ? "1" : "0";
    }

    const days = dayList.join("");

    // Check done in the browser first
    if (name === "") {
        setMessage("add-message", "Please enter a name for the habit.", false);
        return;
    }

    if (!days.includes("1")) {
        setMessage("add-message", "Please choose at least one day.", false);
        return;
    }

    // Turn off the button while saving, and clear old messages
    saveButton.disabled = true;
    setMessage("add-message", "", false);

    try {
        const result = await callHabits("HABIT_ADDED", {
            habit_name: name,
            habit_category: category,
            habit_days: days
        });

        if (!result) {
            return;
        }

        if (Number(result.status) === 1) {

            // Close the pop-up and show the updated list
            document.getElementById("add-dialog").close();
            setMessage("message", "Habit added! It will appear on the days you picked.", true);
            refreshHabits();

        } else {
            console.log(result.error);
            setMessage("add-message", result.error || "Could not add the habit. Please try again.", false);
        }

        // If something goes wrong (for example, no connection), tell the user
    } catch (error) {
        console.log("Could not add the habit: " + error.message);
        setMessage("add-message", "Could not reach the server. Please try again.", false);
    }

    saveButton.disabled = false;
}

// Page setup (when the habit page loads)

// Choose a category: Highlight its tab and load its habits
document.getElementById("category-tabs").onclick = function(event) {

    // Find which tab was clicked
    const tab = event.target.closest(".category-tab");

    if (!tab) {
        return;
    }

    // Remember the category so loadHabits() asks the server for it
    currentCategory = tab.dataset.category;

    // Highlight the clicked tab and remove the highlight from the others
    for (const other of document.querySelectorAll(".category-tab")) {
        other.classList.toggle("active", other === tab);
    }

    // Clear any old messages, then load habits for this category
    setMessage("message", "", false);
    refreshHabits();
};

// Open and close the new habit pop-up, and send the form
document.getElementById("open-add").onclick = openAddDialog;

// Turn deletion mode on and off
document.getElementById("toggle-delete").onclick = function() {
    setDeleteMode(!deleting);
};

// Cancel form button (closes form without saving)
document.getElementById("cancel-add").onclick = function() {
    document.getElementById("add-dialog").close();
};

// New habit form (send to server when submitted)
document.getElementById("add-form").onsubmit = addHabit;

// Daily goal form: Check it and save it when submitted
document.getElementById("goal-form").onsubmit = saveGoal;

// Fill in the username in the header
displayProfile();

// Show today's habits (this also logs the user out if the ticket is no longer valid)
refreshHabits();

// Show the user's daily goal in the goal box
refreshGoal();
