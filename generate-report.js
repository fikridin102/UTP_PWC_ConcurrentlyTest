import fs from 'fs';
import path from 'path';
import Papa from 'papaparse';
import reporter from 'cucumber-html-reporter';
import open from 'open';

// Paths
const jsonFile = path.resolve('src/test-results/cucumber-report.json');
const htmlFile = path.resolve('src/test-results/cucumber-report.html');
const backupDir = path.resolve('src/test-results/log');
const csvFile = path.resolve('src/data/report_config.csv');

// Ensure backup directory exists
if (!fs.existsSync(backupDir)) fs.mkdirSync(backupDir, { recursive: true });

// Backup previous report with timestamp
if (fs.existsSync(htmlFile)) {
  const now = new Date();
  const timestamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
    now.getDate()
  ).padStart(2, '0')}_${String(now.getHours()).padStart(2, '0')}-${String(now.getMinutes()).padStart(
    2,
    '0'
  )}-${String(now.getSeconds()).padStart(2, '0')}`;

  const backupFile = path.join(backupDir, `newton-report-${timestamp}.html`);
  fs.copyFileSync(htmlFile, backupFile);
  console.log(`Previous report backed up to: ${backupFile}`);
}

// Default titles
let navbarTitle = 'Cucumberjs Report';
let projectName = 'playwright-cucumber-ts';

// Read CSV config if exists
if (fs.existsSync(csvFile)) {
  const csvContent = fs.readFileSync(csvFile, 'utf8');
  const parsed = Papa.parse(csvContent, { header: true, skipEmptyLines: true });
  if (parsed.data.length > 0) {
    navbarTitle = parsed.data[0].navbarTitle || navbarTitle;
    projectName = parsed.data[0].projectName || projectName;
  }
}

// Reporter options
const options = {
  theme: 'bootstrap',
  jsonFile,
  output: htmlFile,
  reportSuiteAsScenarios: true,
  launchReport: false, // we open manually
  brandTitle: navbarTitle, // navbar from CSV
  name: projectName,      // project name from CSV
  metadata: {
    "App Version": "1.0.0",
    "Test Environment": "Production",
    "Browser": "Chromium",
    "Platform": process.platform,
    "Executed": "Local",
  },
};

// Generate HTML report
reporter.generate(options);
console.log(`Report generated: ${htmlFile}`);

// Open report automatically
open(htmlFile);