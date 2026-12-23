const Getpassword = document.getElementById("pass")
// const length = 16;

const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
const lowercase = "abcdefghijklmnopqrstuvwxyz"
const number = "1234567890"
const symbol  = "!@#$%^&*()_+>?:"
const allCharacter = uppercase + lowercase + number + symbol

const passLength = document.getElementById("passLength")
const passValue = document.getElementById("lengthValue")


function createPassword(){
    let password = "";
    password += uppercase[Math.floor(Math.random() * uppercase.length)];
    password += lowercase[Math.floor(Math.random() * lowercase.length)];
    password += number[Math.floor(Math.random() * number.length)];
    password += symbol[Math.floor(Math.random() * symbol.length)];


    while (Number(passLength.value) > password.length) {

        password += allCharacter[Math.floor(Math.random() * allCharacter.length)]

    }

    Getpassword.value = password;
}

function copypass(){
    Getpassword.select();
    document.execCommand("copy")
}

const snowcontainer = document.querySelector("#snowfall");
const snowflakeCount = 70;

for(let i = 0; i < snowflakeCount; i++){
    const snowflake = document.createElement("div")
    snowflake.classList.add("snowflake")
    snowflake.innerHTML = "*"
    snowflake.style.left = Math.random()*100 + "vw"
    snowflake.style.fontSize = Math.random()*10 + 8 + "px"
    snowflake.style.animationDuration = Math.random()* 5 + 5 + "s"
    snowflake.style.animationDelay = Math.random()* -10 + "s"
    snowflake.style.opacity = Math.random()* .7 + .3
    snowcontainer.appendChild(snowflake)

}




passLength.addEventListener("input", ()=>{
    passValue.textContent = passLength.value;
})

