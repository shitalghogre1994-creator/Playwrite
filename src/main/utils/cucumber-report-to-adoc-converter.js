const fs = require('fs');
const path = require('path');
const asciidoctor = require('asciidoctor.js')();

function generateAsciiDoc(cucumberJsonPath, outputAdocPath) {
  const cucumberData = require(cucumberJsonPath);
  let adocContent = '';

  // Loop through each feature in the cucumber JSON
  cucumberData.forEach(feature => {
    // Add feature as a top-level heading
    adocContent += `= ${feature.name}\n\n`;

    // // Add tags for the feature
    // feature.tags.forEach(tag => {
    //   adocContent += `* ${tag.name}\n`;
    // });

    // Loop through each scenario in the feature
    feature.elements.forEach(scenario => {
      // Add scenario as a second-level heading
      adocContent += `== ${scenario.name}\n\n`;

      // // Add scenario tags
      // scenario.tags.forEach(tag => {
      //   adocContent += `* ${tag.name}\n`;
      // });

      // Loop through each step in the scenario
      scenario.steps.forEach(step => {
        // For each step, if it's a 'Given', 'When', 'Then', or 'And', add it as a bullet point
        if (step.keyword === "Before" || step.keyword === "After") {
          console.log("in before or after...")
        }
        else {
          adocContent += `* ${step.keyword} ${step.name}\n`;
        }

        // If the step has arguments, add data tables (if any)
        // If the step has arguments, add data tables (if any)
        if (step.arguments && step.arguments.length > 0) {
          step.arguments.forEach(arg => {
            if (arg.rows) {
              // Determine the number of columns
              const columnsCount = arg.rows[0].cells.length;

              // If the argument is a data table, format it
              // If it has multiple columns
              if (columnsCount > 1) {
                adocContent += `\n[cols="${'1,'.repeat(columnsCount).slice(0, -1)}",options="header"]\n|===\n`;  // Define columns dynamically
                arg.rows.forEach(row => {
                  adocContent += row.cells.map(cell => `| ${cell}`).join(' ') + '\n';
                });
                adocContent += `|===\n`;
              } else {
                // If it's a single column, just format it normally
                adocContent += `\n[cols="1",options="header"]\n|===\n`;
                arg.rows.forEach(row => {
                  adocContent += `| ${row.cells[0]}\n`;
                });
                adocContent += `|===\n`;
              }
            }
          });
        }
      });

      adocContent += '\n';
    });
  });

  // Write the AsciiDoc content to the output file
  fs.writeFileSync(outputAdocPath, adocContent);
  console.log(`AsciiDoc file generated at: ${outputAdocPath}`);
}

// Function to convert AsciiDoc file to HTML and save the output
// function convertAdocToHtml(adocPath) {
//   asciidoctor.convertFile(adocPath, {
//     safe: 'safe',
//     backend: 'html5',
//     doctype: 'book',
//     attributes: {
//       linkcss: true,
//       toc: 'left',  // Enable TOC (Table of Contents)
//       toclevels: 2,  // Set the depth of TOC (e.g., 2 for headings up to `==` level)
//       toc2: true,  // Optional: TOC for second level if needed
//     }
//   })
// }

function convertAdocToHtml(adocPath) {
  // Convert .adoc content to HTML (body content only)
  const htmlBody = asciidoctor.convertFile(adocPath, {
    safe: 'safe',
    backend: 'html5',
    standalone: false,  // << Important: only get body content
    doctype: 'book',
    attributes: {
      linkcss: false,
      toc: 'left',
      toclevels: 2,
      toc2: true
    },
    to_file: false
  });

  // Load the asciidoctor.css manually
  const cssPath = path.join(__dirname, 'asciidoctor.css');  // Make sure this exists
  const cssContent = fs.readFileSync(cssPath, 'utf8');

  // Build full HTML page with embedded CSS and body content
  const fullHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Cucumber Scenarios</title>
  <style>
${cssContent}
  </style>
</head>
<body class="book toc2 toc-left">
${htmlBody}
</body>
</html>
`;

  // Write final HTML to file
  const outputHtmlPath = path.join(__dirname, '../../../results/feature-report.html');
  fs.writeFileSync(outputHtmlPath, fullHtml);
  console.log(`Styled HTML file written to ${outputHtmlPath}`);
}



// Paths
const cucumberJsonPath = path.join(__dirname, '../../../results/cucumber-report.json');
const outputAdocPath = path.join(__dirname, '../../../results/cucumber-report-adoc.adoc');

// Generate AsciiDoc
generateAsciiDoc(cucumberJsonPath, outputAdocPath);

// Step 2: Convert the AsciiDoc file to HTML
convertAdocToHtml(outputAdocPath);
