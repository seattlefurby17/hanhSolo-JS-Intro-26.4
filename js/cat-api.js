//Pulling data
const API_KEY = "live_sP49Rn7B2XsO88IkSYUv7T9tRssS1w2ldVpf6oyhFaSRzN6Fx64aX8hKE0cVAJit";
const output = document.getElementById("output");

//random cat photo
async function showRandomCat() {
    output.innerHTML = "Loading...";

    try {
        const response = await fetch("https://api.thecatapi.com/v1/images/search", {
            headers: { "x-api-key": API_KEY }
        });
        if (!response.ok){
            throw new Error("Request failed with status " + response.status);
        }

        // This endpoint returns an array
        const data = await response.json();
        const cat = data[0]; //one cat of the array
        output.innerHTML = `<img src="${cat.url}" alt="A random cat" style="max-width: 400px;">`;
    } catch(error){
        console.error("Error loading cat photo:", error);
        output.innerHTML = "The cat photo could not be loaded.";
    }
}

async function showBreeds() {
    output.innerHTML = "Loading...";

    try {
        const response = await fetch("https://api.thecatapi.com/v1/breeds?limit=10", {
            headers: { "x-api-key": API_KEY }
        });
        if (!response.ok) {
            throw new Error("Request failed with status " + response.status);
        }
        const breeds = await response.json();
        // Build a list of cat breeds
        const breedList = document.createElement("ul");

        for (const breed of breeds) {
            const item = document.createElement("li");

            const breedLink = document.createElement("a");
            breedLink.href = breed.wikipedia_url ||
                "https://en.wikipedia.org/wiki/Special:Search?search=" +
                encodeURIComponent(breed.name + " cat");
            breedLink.textContent = breed.name;
            breedLink.target = "_blank";

            item.appendChild(breedLink);
            breedList.appendChild(item);
        }

        // Show "and more..." so visitors know there are more breeds
        const moreItem = document.createElement("li");
        const moreLink = document.createElement("a");
        moreLink.href = "https://thecatapi.com";
        moreLink.textContent = "and more...";
        moreLink.target = "_blank";
        moreItem.appendChild(moreLink);     
        breedList.appendChild(moreItem);

        output.innerHTML = "";
        output.appendChild(breedList);
    } catch(error){
        console.error("Error loading breeds:", error);
        output.innerHTML = "Sorry, the breed list could not be loaded.";
    }
}
//Connect the buttons
document.getElementById("photo-btn").addEventListener("click", showRandomCat);
document.getElementById("breeds-btn").addEventListener("click", showBreeds);

showRandomCat();