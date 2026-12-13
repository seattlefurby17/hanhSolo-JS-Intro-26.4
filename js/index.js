//Create the list of skills
const skills = ["HTML", "CSS", "JavaScript", "Node", "Git", "Python", "Java"];

const skillsSection = document.querySelector("#skills");
const skillsList = skillsSection.querySelector("ul");

for (let i = 0; i < skills.length; i++) {
  const skill = document.createElement("li");
  skill.innerText = skills[i];
  skillsList.appendChild(skill);
}

function toggleMessageSection(){
  const messageSection = document.querySelector("#messages");
  const messageList = messageSection.querySelector('ul');

  if (messageList.children.length === 0) {
    messageSection.style.display = "none";
  } else {
    messageSection.style.display = "block";
  }
}
//Hide message when the page first load
toggleMessageSection();

const messageForm = document.querySelector('form[name="leave_message"]');
messageForm.addEventListener("submit", function(event){
  event.preventDefault();

  const usersName = event.target.usersName.value;
  const usersEmail = event.target.usersEmail.value;
  const usersMessage = event.target.usersMessage.value;

  const messageSection = document.querySelector("#messages");
  const messageList = messageSection.querySelector("ul");

  const newMessage = document.createElement("li");
  const nameLink = document.createElement("a");
  nameLink.href = "mailto:" + usersEmail;
  nameLink.textContent = usersName;

  const messageSpan = document.createElement("span");
  let currentMessage = usersMessage;
  messageSpan.textContent = " wrote: " + currentMessage;

  newMessage.appendChild(nameLink);
  newMessage.appendChild(messageSpan);

  // Remove button 
  const removeButton = document.createElement("button");
  removeButton.innerText = "remove";
  removeButton.type = "button";

  removeButton.addEventListener("click", function(){
    const entry = removeButton.parentNode;
    entry.remove();
    toggleMessageSection(); // hide the section if that was the last message
  });

  // Edit button
  const editButton = document.createElement("button");
  editButton.textContent = "edit";
  editButton.type = "button";

  editButton.addEventListener("click", function(){
    const newText = prompt("Edit your message:", currentMessage);
    
    if(newText !== null && newText.trim() !== ""){
      currentMessage = newText;
      messageSpan.textContent = " wrote: " + currentMessage;
    }
  });

  newMessage.appendChild(editButton);
  newMessage.appendChild(removeButton);
  messageList.appendChild(newMessage);

  toggleMessageSection();// show the section now that it has a message

  event.target.reset();
});

// Fetch Github repo
const GITHUB_USERNAME = "seattlefurby17";

fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=10&sort=updated`)
  .then(function (response) {
    // Check that the server responded OK before parsing
    if (!response.ok) {
      throw new Error("Request failed with status " + response.status);
    }
    return response.json(); // parse the response body as JSON
  })
  .then(function (data) {
    // `data` is already the parsed JSON (an array of repo objects)
    const repositories = data;

    // Select the Projects section and its list
    const projectSection = document.querySelector("#projects");
    const projectList = projectSection.querySelector("ul");

    // Create one <li> per repository
    for (let i = 0; i < repositories.length; i++) {
      const project = document.createElement("li");

      const projectLink = document.createElement("a");
      projectLink.href = repositories[i].html_url;
      projectLink.textContent = repositories[i].name;
      projectLink.target = "_blank";

      project.appendChild(projectLink);
      projectList.appendChild(project);
    }
  })
  .catch(function (error) {
    // Show the user what happened instead of leaving the section empty
    console.error("Could not load repositories:", error);

    const projectSection = document.querySelector("#projects");
    const projectList = projectSection.querySelector("ul");

    const errorMessage = document.createElement("li");
    errorMessage.innerText = "Sorry, projects could not be loaded right now.";
    projectList.appendChild(errorMessage);
  });