const gift = document.getElementById("gift");
const surprise = document.getElementById("surprise");

gift.addEventListener("click", function () {

    // Make the gift shake
    gift.classList.add("shake");

    // Wait for the animation
    setTimeout(function () {

        // Hide the gift
        gift.style.display = "none";

        // Show the surprise
        surprise.style.display = "block";

    }, 600);

});
