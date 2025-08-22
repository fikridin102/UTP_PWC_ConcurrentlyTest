import fs from "fs";
import path from "path";
import csv from "csv-parser";

const csvFilePath = path.join(__dirname, "credentials.csv");
const featureFilePath = path.join(__dirname, "../features/login.feature");

// Read the CSV and generate the feature file
const rows: { username: string; password: string }[] = [];

fs.createReadStream(csvFilePath)
  .pipe(csv())
  .on("data", (data) => {
    rows.push({
      username: data.username,
      password: data.password
    });
  })
  .on("end", () => {
    // Feature file header
    let featureContent = `
Feature: Login functionality

  @login
  Scenario Outline: Successful login using CSV credentials
    Given Student access the URL given
    When I enter "<username>" and "<password>"
    Then I should be logged in successfully

    Examples:
      | username                 | password |
`;

    // Repeat each user just change for loop
    rows.forEach(row => {
      for (let i = 0; i < 1; i++) {
        featureContent += `      | ${row.username} | ${row.password} |\n`;
      }
    });

    fs.writeFileSync(featureFilePath, featureContent.trim() + "\n");
    console.log("✅ login.feature generated successfully with", rows.length * 1 , "scenarios!");
  });
