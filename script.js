function addProduct() {
    const input = document.getElementById("productInput");
    const value = input.value.trim();

    if (value === "") return;

    const li = document.createElement("li");

    li.innerHTML = `
        <span>${value}</span>
        <div class="icons">
            <span class="material-icons-outlined edit">edit</span>
            <span class="material-icons-outlined delete">delete</span>
        </div>
    `;

    document.getElementById("productList").appendChild(li);

    input.value = "";
}

document.getElementById("productList").addEventListener("click", function(e) {
    if (e.target.classList.contains("delete")) {
        e.target.closest("li").remove();
    }
    if (e.target.classList.contains("edit")) {
        const span = e.target.closest("li").querySelector("span");
        const newName = prompt("Edit product name:", span.textContent);
        if (newName) span.textContent = newName.trim();
    }
});
