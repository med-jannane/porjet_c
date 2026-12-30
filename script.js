// Display the selected photograph and its alternative text.
function upDate(previewPic) {
    const image = document.getElementById("image");

    image.style.backgroundImage = "url('" + previewPic.src + "')";
    image.textContent = previewPic.alt;
    image.classList.add("showing");
}

// Restore the original background and text.
function unDo() {
    const image = document.getElementById("image");

    image.style.backgroundImage = "none";
    image.textContent = "Hover over an image below to display here.";
    image.classList.remove("showing");
}
