// Creates the local database from the sample data on first run.
// db.local.json is ignored by Git, so accounts and blogs added while
// developing never end up in a commit. Delete it to start fresh.
import { copyFileSync, existsSync } from "node:fs";

if (!existsSync("db.local.json")) {
    copyFileSync("src/database/db.json", "db.local.json");
    console.log("Created db.local.json from src/database/db.json");
}
