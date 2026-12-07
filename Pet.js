/*
    Daven Lim
    8/12/2026
    Collects user input from the Pet section
*/

import { SaveType, SaveToDataBase, LoadFromDatabase } from "./DatabaseManager.js";

// Input fields
const maxLevel = document.getElementById("maxLevel");
const baseExpRequired = document.getElementById("baseExpRequired");
const expIncreasePerLevel = document.getElementById("expIncreasePerLevel");
const maxExpMultiplierPercentage = document.getElementById("maxExpMultiplierPercentage");

// Confirm button
const confirmPetSettings = document.getElementById("confirmPetSettings");

const petInputs = [maxLevel, baseExpRequired, expIncreasePerLevel, maxExpMultiplierPercentage];

let petData = null;

// Load data from database on page load
document.addEventListener("DOMContentLoaded", RequestLoadFromDatabase);

// Bind clicking the confirm button to GetUserInput
confirmPetSettings.addEventListener("click", RequestSaveToDatabase);

/**
 * Loads data from the database
 */
async function RequestLoadFromDatabase()
{
    petData = await LoadFromDatabase(SaveType.Pet);

    // Ensure that there is data beforehand
    if (petData == null)
    {
        console.error("Could not load Pet settings");
        return;
    }

    maxLevel.value = petData.maxLevel;
    baseExpRequired.value = petData.baseExpRequired;
    expIncreasePerLevel.value = petData.expIncreasePerLevel;
    maxExpMultiplierPercentage.value = petData.maxExpMultiplierPercentage;
}

/**
 * Stores the user inputs of the pet config into petData
 */
function RequestSaveToDatabase()
{
    // Ensure all inputs are valid
    for (const input of petInputs)
    {
        if (!input.reportValidity())
        {
            input.focus();
            return;
        }
    }

    // Store the saved data
    petData =
    {
        maxLevel: maxLevel.valueAsNumber,
        baseExpRequired: baseExpRequired.valueAsNumber,
        expIncreasePerLevel: expIncreasePerLevel.valueAsNumber,
        maxExpMultiplierPercentage: maxExpMultiplierPercentage.valueAsNumber
    };

    // Save to database
    SaveToDataBase(SaveType.Pet, petData);

    alert("Saved Pet Config");
}