const terminal = document.getElementById("terminalText");


const commands = [

"Booting THE VAULT system...",

"Checking encryption keys...",

"Access granted.",

"Welcome, Operator.",

"Type HELP to see commands."

];



let line = 0;



function startTerminal(){


if(!terminal) return;



let interval=setInterval(()=>{


terminal.innerHTML += commands[line] + "\n";


line++;


if(line >= commands.length){


clearInterval(interval);


terminal.innerHTML += "\n> ";


}


},700);



}



window.addEventListener("load",()=>{

setTimeout(startTerminal,2500);

});





document.addEventListener("keydown",(e)=>{


if(e.key==="Enter"){


let input=terminal.innerText.split("> ").pop();



switch(input.toLowerCase()){


case "help":


terminal.innerHTML += 
"\n\nAVAILABLE COMMANDS:\nHELP\nCLEAR\nABOUT\nSTATUS\n\n> ";


break;



case "clear":


terminal.innerHTML="> ";

break;



case "about":


terminal.innerHTML += 
"\nTHE VAULT - DIGITAL ARCHIVE SYSTEM\n\n> ";


break;



case "status":


terminal.innerHTML +=
"\nSYSTEM ONLINE\nSECURITY: MAXIMUM\n\n> ";


break;



default:


terminal.innerHTML +=
"\nCOMMAND NOT FOUND\n\n> ";


}


}


});