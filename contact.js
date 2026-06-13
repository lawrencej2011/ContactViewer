"use strict";

const contacts = [
    "1|Scott|scott@murach.com|1-559-555-5555",
    "2|Joel|joel@murach.com|1-409-555-5555",
    "3|Mike|mike@murach.com|1-363-555-5555"
];

const menuString =
    "COMMAND MENU\n" +
    "list - List all contacts\n" +
    "get # - Get contact with the specified number\n" +
    "exit - Exit program";

alert(menuString);

let command;

do {
    command = prompt(
        "Enter a command (list, get #, exit):",
        ""
    );

    if (command === null) {
        break;
    }

    command = command.trim().toLowerCase();

    if (command === "list") {

        let message = "CONTACTS\n\n";

        for (const contact of contacts) {
            const fields = contact.split("|");
            message += `${fields[0]}: ${fields[1]}\n`;
        }

        alert(message);

    } else if (command.startsWith("get")) {

        const parts = command.split(" ");
        const contactNum = parts[1];

        let found = false;

        for (const contact of contacts) {
            const fields = contact.split("|");

            if (fields[0] === contactNum) {
                alert(
                    `Contact ${fields[0]}\n\n` +
                    `Name: ${fields[1]}\n` +
                    `Email: ${fields[2]}\n` +
                    `Phone: ${fields[3]}`
                );
                found = true;
                break;
            }
        }

        if (!found) {
            alert("Contact not found.");
        }

    } else if (command === "exit") {

        alert("Program ended.");

    } else {

        alert("Invalid command.");

    }

} while (command !== "exit");