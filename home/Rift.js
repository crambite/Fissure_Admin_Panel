/*
    Daven Lim
    8/12/2026
    Collects the confirmed settings from the Rift section
*/

import { SaveType, SaveToDataBase, LoadFromDatabase } from "./DatabaseManager.js";

// Input fields
const expDropped = document.getElementById("expDropped");
const verityChance = document.getElementById("verityChance");
const gengarChance = document.getElementById("gengarChance");
const riftCooldown = document.getElementById("riftCooldown");

// Confirm button
const confirmRiftSettings = document.getElementById("confirmRiftSettings");

const riftInputs = [expDropped, verityChance, gengarChance, riftCooldown];

let riftData = null;

// Load data from database on page load
document.addEventListener("DOMContentLoaded", RequestLoadFromDatabase);

// Bind clicking the confirm button to GetUserInput
confirmRiftSettings.addEventListener("click", RequestSaveToDatabase);

/**
 * Loads data from the database
 */
async function RequestLoadFromDatabase()
{
    riftData = await LoadFromDatabase(SaveType.Rift);

    // Ensure that there is data beforehand
    if (riftData == null)
    {
        console.error("Could not load Rift settings");
        return;
    }

    expDropped.value = riftData.expDropped;
    verityChance.value = riftData.verityChance;
    gengarChance.value = riftData.gengarChance;
    riftCooldown.value = riftData.riftCooldown;
}

/**
 * Stores the user inputs of the rift config into riftData
 */
function RequestSaveToDatabase()
{
    // Ensure all inputs are valid
    for (const input of riftInputs)
    {
        if (!input.reportValidity())
        {
            input.focus();
            return;
        }
    }

    // Store the saved data
    riftData =
    {
        expDropped: expDropped.valueAsNumber,
        verityChance: verityChance.valueAsNumber,
        gengarChance: gengarChance.valueAsNumber,
        riftCooldown: riftCooldown.valueAsNumber
    };

    // Save to database
    SaveToDataBase(SaveType.Rift, riftData);

    alert("Saved Rift Config")
}