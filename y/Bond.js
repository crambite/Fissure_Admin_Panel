/*
    Daven Lim
    8/12/2026
    Collects the confirmed settings from the Bond section
*/

import { SaveType, SaveToDataBase, LoadFromDatabase } from "./DatabaseManager.js";

// Input fields
const playBondIncrease = document.getElementById("playBondIncrease");
const feedBondIncrease = document.getElementById("feedBondIncrease");
const foodToIncreaseBond = document.getElementById("foodToIncreaseBond");

// Confirm button
const confirmBondSettings = document.getElementById("confirmBondSettings");

const bondInputs = [playBondIncrease, feedBondIncrease, foodToIncreaseBond];

let bondData = null;

// Load data from database on page load
document.addEventListener("DOMContentLoaded", RequestLoadFromDatabase);

// Bind clicking the confirm button to GetUserInput
confirmBondSettings.addEventListener("click", RequestSaveToDatabase);

/**
 * Loads data from the database
 */
async function RequestLoadFromDatabase()
{
    bondData = await LoadFromDatabase(SaveType.Bond);

    // Ensure that there is data beforehand
    if (bondData == null)
    {
        console.error("Could not load Bond settings");
        return;
    }

    playBondIncrease.value = bondData.playBondIncrease;
    feedBondIncrease.value = bondData.feedBondIncrease;
    foodToIncreaseBond.value = bondData.foodToIncreaseBond;
}

/**
 * Stores the user inputs of the bond config into bondData
 */
function RequestSaveToDatabase()
{
    // Ensure all inputs are valid
    for (const input of bondInputs)
    {
        if (!input.reportValidity())
        {
            input.focus();
            return;
        }
    }

    // Store the saved data
    bondData =
    {
        playBondIncrease: playBondIncrease.valueAsNumber,
        feedBondIncrease: feedBondIncrease.valueAsNumber,
        foodToIncreaseBond: foodToIncreaseBond.valueAsNumber
    };

    // Save to database
    SaveToDataBase(SaveType.Bond, bondData);

    alert("Saved Bond Config")
}
