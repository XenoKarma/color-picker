document.getElementById("colorInput").addEventListener("input", function(event) {
    // ini kita akan ngegap the selected color from input
    let selectedColor = event.target.value

    // Update the color text
    document.getElementById("colorCode").textContent = selectedColor

    // Update background color dari display box
    document.getElementById("colorDisplay").style.backgroundColor = selectedColor

})