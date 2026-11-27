
const nameInput = document.getElementById("nameInput");
const addNameButton = document.getElementById("addNameButton");
const nameList = document.getElementById("nameList");
const names = [];
const originalNames = [];

const topicInput = document.getElementById("topicInput");
const addTopicButton = document.getElementById("addTopicButton");
const topicList = document.getElementById("topicList");
const topics = [];
const originalTopics = [];

const pickButton = document.getElementById("pickButton");
const selectedName = document.getElementById("selectedName");
const selectedTopic = document.getElementById("selectedTopic");

const historyList = document.getElementById("historyList");
const history = [];

const resetButton = document.getElementById("resetButton");

const resultCount = document.getElementById("resultCount");

const emptyMessage = document.getElementById("emptyMessage");

const countMessage = document.getElementById("countMessage");

const distributionHead = document.getElementById("distributionHead");
const distributionBody = document.getElementById("distributionBody");

const downloadButton = document.getElementById("downloadButton");

const downloadPdfButton = document.getElementById("downloadPdfButton");

function clearCountWarning() {
    if (names.length === topics.length) {
        countMessage.textContent = "";
    }
}

addNameButton.addEventListener("click", function() {

    const name = nameInput.value.trim();
    if (name.trim() === "") {
    alert("Please enter a name");
    return;
    }

    if (names.includes(name)) {
        alert("This name already exists");
        return;
    }

    names.push(name);
    originalNames.push(name);

    clearCountWarning();

    const listItem = document.createElement("li");

    listItem.textContent = name;

    const removeButton = document.createElement("button");
    removeButton.textContent = "Remove";
    removeButton.addEventListener("click", function() {

    const nameIndex = names.indexOf(name);

    if (nameIndex !== -1) {
        names.splice(nameIndex, 1);
    }

    const originalNameIndex = originalNames.indexOf(name);

    if (originalNameIndex !== -1) {
        originalNames.splice(originalNameIndex, 1);
    }

    nameList.removeChild(listItem);
    });

    listItem.appendChild(removeButton);
    nameList.appendChild(listItem);

    nameInput.value = "";
    nameInput.focus();
});


addTopicButton.addEventListener("click", function() {

    const topic = topicInput.value.trim();
    if (topic === "") {
        alert("Please enter a topic");
        return;
    }

    if (topics.includes(topic)) {
        alert("This topic already exists");
        return;
    }

    topics.push(topic);
    originalTopics.push(topic);

    clearCountWarning();

    
    const listItem = document.createElement("li");

    listItem.textContent = topic;

    const removeButton = document.createElement("button");
    removeButton.textContent = "Remove";
    removeButton.addEventListener("click", function() {

    const topicIndex = topics.indexOf(topic);

    if (topicIndex !== -1) {
        topics.splice(topicIndex, 1);
    }

    const originalTopicIndex = originalTopics.indexOf(topic);

    if (originalTopicIndex !== -1) {
        originalTopics.splice(originalTopicIndex, 1);
    }

    topicList.removeChild(listItem);
    });

    listItem.appendChild(removeButton);
    topicList.appendChild(listItem);

    topicInput.value = "";
    topicInput.focus();
});

nameInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addNameButton.click();
    }
});

topicInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addTopicButton.click();
    }
});


pickButton.addEventListener("click", function() {

    // Check that we have names and topics
    if (names.length === 0 || topics.length === 0) {
        countMessage.textContent =
            "Please add at least one name and one topic.";

        return;
    }

    countMessage.textContent = "";
    emptyMessage.style.display = "none";

    // Clear previous results
    history.length = 0;
    historyList.innerHTML = "";

    // Make copies of the names and topics
    const shuffledNames = names.slice();
    const shuffledTopics = topics.slice();

    // Randomize the names
    const randomNames = [];

    while (shuffledNames.length > 0) {

        const randomIndex = Math.floor(
            Math.random() * shuffledNames.length
        );

        const chosenName = shuffledNames.splice(randomIndex, 1)[0];

        randomNames.push(chosenName);
    }

    // Randomize the topics
    const randomTopics = [];

    while (shuffledTopics.length > 0) {

        const randomIndex = Math.floor(
            Math.random() * shuffledTopics.length
        );

        const chosenTopic = shuffledTopics.splice(randomIndex, 1)[0];

        randomTopics.push(chosenTopic);
    }

    // Create an assignment for every person
    const assignments = [];

    for (let i = 0; i < randomNames.length; i++) {

        assignments.push({
            name: randomNames[i],
            topics: []
        });
    }

    // Distribute topics among the people
    for (let i = 0; i < randomTopics.length; i++) {

        const personIndex = i % assignments.length;

        assignments[personIndex].topics.push(randomTopics[i]);
    }

    // Display the assignments
    for (let i = 0; i < assignments.length; i++) {

        const person = assignments[i];

        history.push(person);

        const historyItem = document.createElement("li");

        const nameCell = document.createElement("span");
        nameCell.textContent = person.name;

        const topicCell = document.createElement("span");
        topicCell.textContent = person.topics.join(", ");

        historyItem.appendChild(nameCell);
        historyItem.appendChild(topicCell);

        historyList.appendChild(historyItem);
    }
    

// Clear the previous distribution table
    distributionHead.innerHTML = "";
    distributionBody.innerHTML = "";

    // Find the highest number of topics assigned to one person
    let maxTopics = 0;

    for (let i = 0; i < assignments.length; i++) {

        if (assignments[i].topics.length > maxTopics) {
            maxTopics = assignments[i].topics.length;
        }
    }

    // Create the heading row
    const headerRow = document.createElement("tr");

    const nameHeading = document.createElement("th");
    nameHeading.textContent = "Name";

    headerRow.appendChild(nameHeading);

    // Create Topic 1, Topic 2, Topic 3, etc.
    for (let i = 1; i <= maxTopics; i++) {

        const topicHeading = document.createElement("th");

        topicHeading.textContent = "Topic " + i;

        headerRow.appendChild(topicHeading);
    }

    distributionHead.appendChild(headerRow);


// Create a row for each person
    for (let i = 0; i < assignments.length; i++) {

        const person = assignments[i];

        const tableRow = document.createElement("tr");

        // Add the person's name
        const nameCell = document.createElement("td");
        nameCell.textContent = person.name;

        tableRow.appendChild(nameCell);

        // Add the person's assigned topics
        for (let j = 0; j < maxTopics; j++) {

            const topicCell = document.createElement("td");

            if (person.topics[j]) {
                topicCell.textContent = person.topics[j];
            } else {
                topicCell.textContent = "—";
            }

            tableRow.appendChild(topicCell);
        }

        distributionBody.appendChild(tableRow);
    }



    resultCount.textContent = topics.length + " topics distributed";

});




resetButton.addEventListener("click", function() {

    names.length = 0;
    topics.length = 0;

    names.push(...originalNames);
    topics.push(...originalTopics);

    nameList.innerHTML = "";
    topicList.innerHTML = "";

    selectedName.textContent = "Waiting for selection...";
    selectedTopic.textContent = "Waiting for selection...";

    historyList.innerHTML = "";
    history.length = 0;

    resultCount.textContent = "0 pairs generated";

    emptyMessage.style.display = "block";

    distributionHead.innerHTML = "";
    distributionBody.innerHTML = "";
});




downloadButton.addEventListener("click", function() {

    const distributionTable = document.getElementById("distributionTable");

    // Check whether a distribution has been generated
    if (distributionTable.rows.length === 0) {
        alert("Please generate a distribution before downloading!");
        return;
    }

    let csvContent = "";

    // Go through every row in the table
    for (let i = 0; i < distributionTable.rows.length; i++) {

        const row = distributionTable.rows[i];
        const rowValues = [];

        // Go through every cell in the row
        for (let j = 0; j < row.cells.length; j++) {

            const cellValue = row.cells[j].textContent.trim();

            const escapedValue = '"' + cellValue.replace(/"/g, '""') + '"';

            rowValues.push(escapedValue);
        }

        csvContent += rowValues.join(",") + "\n";
    }

    // Create the downloadable file
    const file = new Blob([csvContent], {
        type: "text/csv;charset=utf-8;"
    });

    const fileURL = URL.createObjectURL(file);

    const downloadLink = document.createElement("a");

    downloadLink.href = fileURL;
    downloadLink.download = "training-topics-assignment.csv";

    document.body.appendChild(downloadLink);
    downloadLink.click();

    document.body.removeChild(downloadLink);
    URL.revokeObjectURL(fileURL);

});



downloadPdfButton.addEventListener("click", function() {

    const distributionTable = document.getElementById("distributionTable");

    // Check whether assignments exist
    if (distributionBody.children.length === 0) {
        alert("Please generate a distribution before downloading!");
        return;
    }

    // Check whether the PDF library loaded
    if (!window.jspdf || !window.jspdf.jsPDF) {
        alert("PDF library could not load. Check your internet connection.");
        return;
    }

    // Create a PDF document in landscape format
    const doc = new window.jspdf.jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: "a4"
    });

    // Add the document title
    doc.setFontSize(18);
    doc.setFont("helvetica", "bold");
    doc.text("Training Topics Assignment", 14, 15);

    // Add the table
    doc.autoTable({
        html: "#distributionTable",
        startY: 25,
        theme: "grid",

        styles: {
            font: "helvetica",
            fontSize: 9,
            cellPadding: 4,
            overflow: "linebreak"
        },

        headStyles: {
            fillColor: [75, 0, 232],
            textColor: [255, 255, 255]
        },

        margin: {
            left: 14,
            right: 14
        }
    });

    // Download the PDF
    doc.save("training-topics-assignment.pdf");

});
