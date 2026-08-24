let submit = document.getElementsByTagName("button")[0];
let para = document.createElement("p");
para.className = "success-message";

submit.addEventListener("click", function () {
    let form = document.querySelector("form");
    if (form.checkValidity()) {
        para.textContent = "You have been successfully registered!";
        document.querySelector(".container").appendChild(para);
    } else {
        form.reportValidity();
    }
});