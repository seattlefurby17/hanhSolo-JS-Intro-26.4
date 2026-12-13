//Add a footer element to the page
const body = document.querySelector("body");
const newFooter = document.createElement("footer");
body.appendChild(newFooter);

//Insert copyright text in the footer
const today = new Date();
const thisYear = today.getFullYear();

const footer = document.querySelector("footer");

const copyright = document.createElement("p");
copyright.innerHTML = `&copy; Hanh Solo ${thisYear}`;

footer.appendChild(copyright);