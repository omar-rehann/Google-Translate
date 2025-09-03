let text_one = document.querySelector(".typing .frist");
let text_two = document.querySelector(".typing .second");
let selectone = document.getElementById("one");
let selecttwo = document.getElementById("second");
let translate = document.querySelector("div.translate button");
translate.addEventListener("click", function() {
    let inputText = text_one.value.trim();
    let fromLang = selectone.value;
    let toLang = selecttwo.value;

    if (inputText === "") {
        swal("Welcome To Simple Translator", "Please Enter Text !!");
        return;
    }
    fetch("https://translate.argosopentech.com/translate", {
            method: "POST",
            body: JSON.stringify({
                q: inputText,
                source: fromLang,
                target: toLang,
                format: "text"
            }),
            headers: { "Content-Type": "application/json" }
        })
        .then(res => res.json())
        .then(data => {
            text_two.value = data.translatedText;
        })
        .catch(err => {
            swal("Excuse Me", "Please Try Again");
            console.error(err);
        });
});