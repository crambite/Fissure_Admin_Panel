/*
    Daven Lim
    8/12/2026
    Handles reading and writing to the database
*/

import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getDatabase, ref, get, update } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-database.js";

const SaveType = Object.freeze({
    Pet: "pet",
    Bond: "bond",
    Rift: "rift"
});


// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyA7Eg54A1M6dqQrbozNVWsaLH85ceXDFP0",
    authDomain: "fissuredb.firebaseapp.com",
    databaseURL: "https://fissuredb-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "fissuredb",
    storageBucket: "fissuredb.firebasestorage.app",
    messagingSenderId: "349397253634",
    appId: "1:349397253634:web:b5c2f7a5861dad906f711b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const database = getDatabase(app);

/**
 * Saves the supplied settings under the selected configuration section
 * @param {string} saveType The Config child to update (Pet, Bond or Rift)
 * @param {Object} data The settings to write to the selected section
 */
function SaveToDataBase(saveType, data)
{
    // Reject unknown sections so a typo cannot write to the wrong Config child
    if (!Object.values(SaveType).includes(saveType))
        throw new Error("Unknown configuration section");

    return update(ref(database, `config/${saveType}`), data);
}

/**
 * Loads the settings from the selected configuration section
 * @param {string} saveType The Config child to load (Pet, Bond or Rift)
 * @returns The section data
 */
function LoadFromDatabase(saveType)
{
    // Use the same section names for reads and writes
    if (!Object.values(SaveType).includes(saveType))
        throw new Error("Unknown configuration section");

    return get(ref(database, `config/${saveType}`)).then(snapshot => snapshot.val());
}

export {SaveType, SaveToDataBase, LoadFromDatabase};