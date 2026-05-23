function checkSpam(){

    let message =
    document.getElementById("message")
    .value.toLowerCase();

    let spamWords = [

        "win",
        "free",
        "prize",
        "money",
        "lottery",
        "offer",
        "click",
        "urgent",
        "congratulations",
        "gift"

    ];

    let isSpam = false;

    for(let i = 0; i < spamWords.length; i++){

        if(message.includes(spamWords[i])){

            isSpam = true;

            break;
        }
    }

    let output =
    document.getElementById("output");

    if(isSpam){

        output.innerHTML =
        "⚠ Spam Message";

        output.style.color = "red";
    }
    else{

        output.innerHTML =
        "✓ Not Spam";

        output.style.color = "green";
    }
}