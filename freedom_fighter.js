let pics = document.getElementById("pics");
let favorites = document.getElementById("favorites");
let actions = document.getElementById("actions");
let imageCounter = 0;
let originalOrder = [];

function updateCounter() {
    let counter = document.getElementById("counter");
    if (counter) {
        let remaining = pics.querySelectorAll("img").length;
        counter.textContent = `Remaining images: ${remaining}`;
    }
}

pics.addEventListener("click", function (event) {
    let clickedImage = event.target;

    if (clickedImage.tagName === "IMG") {
        imageCounter++;
        clickedImage.style.border = "3px solid green";
        favorites.appendChild(clickedImage);

        let item = document.createElement("li");
        item.textContent = `Moved image ${clickedImage.src.slice(22, 30)} to favorites.`;
        actions.appendChild(item);

        alert(`Image ${clickedImage.src.trim()[29]} selected as favorite number ${imageCounter}.`);

        if (imageCounter === 6) {
            alert("All images have been selected!");
        }

        updateCounter();
    }
});

favorites.addEventListener("click", function (event) {
    let clickedImage = event.target;

    if (clickedImage.tagName === "IMG") {
        clickedImage.style.border = "";
        imageCounter--;

        let originalIndex = originalOrder.indexOf(clickedImage);
        let inserted = false;
        let currentImages = Array.from(pics.querySelectorAll("img"));

        for (let img of currentImages) {
            if (originalOrder.indexOf(img) > originalIndex) {
                pics.insertBefore(clickedImage, img);
                inserted = true;
                break;
            }
        }

        if (!inserted) pics.appendChild(clickedImage);
        let item = document.createElement("li");
        item.textContent = `Reverted ${clickedImage.src.slice(22, 30)} back to the main list`;
        actions.appendChild(item);

        updateCounter();
    }
});

updateCounter();