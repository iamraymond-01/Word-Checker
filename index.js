
function count() {
    //length, split, trim
    char = character.value
    let divided = char.trim().split(/\s+/).length
    num.innerHTML = divided
}

const resetText = () => {
    window.location.reload();
}