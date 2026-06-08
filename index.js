// index.js

let generateImageForm =
    document.getElementById('generate-image-form');

let formInput =
    document.getElementById('input-value');

let imageContainerText =
    document.getElementById('imageContainerText');

let imageGenerated =
    document.getElementById('generated-image');

let imageContainer =
    document.getElementById('images-visible');

async function fetchImages(category) {

    try {

        imageContainerText.innerText = "Generating Image...";
        imageContainer.style.display = "block";

        // AI Image API
        let imageUrl =
            `https://image.pollinations.ai/prompt/${encodeURIComponent(category)}`;

        imageGenerated.src = imageUrl;

        imageGenerated.onload = () => {
            imageContainerText.innerText =
                "Below is your generated image:";
        };

    }

    catch (error) {

        console.log(error);

        imageContainerText.innerText =
            "Failed to generate image";

    }
}

generateImageForm.addEventListener('submit', (e) => {

    e.preventDefault();

    let enteredText = formInput.value;

    if (enteredText !== "") {

        fetchImages(enteredText);

    }

    else {

        imageContainer.style.display = "block";

        imageContainerText.innerText =
            "Input field cannot be empty!";

    }

});