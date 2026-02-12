function showMessage(response) {
  if (response === "No") {
    const noButton = document.getElementById("no-button");
    const container = document.querySelector(".container");
    const maxWidth = window.innerWidth - noButton.offsetWidth;
    const maxHeight = window.innerHeight - noButton.offsetHeight;

    // Set button position to absolute
    noButton.style.position = "absolute";

    // Change image source to "gun.gif"
    document.getElementsByClassName("image")[0].src = "images/2.jpeg";

    // Generate random coordinates within the visible container
    const randomX = Math.max(0, Math.floor(Math.random() * maxWidth));
    const randomY = Math.max(0, Math.floor(Math.random() * maxHeight));

    const randomText = Math.floor(Math.random() * 7);
    const texts = [
      "Casi, pero NO!",
      "Intenta de Nuevo!",
      "Maniiii, dame suave!",
      "Que te hackeo el facebook!",
      "Me robo a nieves!",
      "Segura?",
      "Inserte Texto aqui xd"
    ]
    // Apply new coordinates to the button
    noButton.style.left = randomX + "px";
    noButton.style.top = randomY + "px";

    // Update text content and hide name message
    document.getElementById("question").textContent =
        texts[randomText];
    document.getElementById("name").style.display = "none";

    // Optional: You can also add a timeout to reset the position after a few seconds
  }

  if (response === "Yes") {
    // Remove name message and no button
    document.getElementById("name").remove();
    document.getElementById("no-button").remove();

    // Update text content, show message, and change image source to "dance.gif"
    const yesMessage = document.getElementById("question");
    yesMessage.textContent = "WIIII! Nos vemos el 14, I love U.😘😘";
    yesMessage.style.display = "block";
    yesMessage.style.fontStyle = "normal";
    document.getElementsByClassName("image")[0].src = "images/3.jpeg";
    // Remove yes button
    document.getElementById("yesButton").remove();

    let flipped = false;

    setInterval(() => {
      flipped = !flipped;
      document.getElementsByClassName("image")[0].style.transform = flipped ? "scaleX(-1)" : "scaleX(1)";
    }, 250);


  }
}
