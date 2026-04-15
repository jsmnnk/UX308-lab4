let currentState = welcoming;

// main handler
export function handleInput(sInput) {
  return currentState(sInput);
}

// reset
export function clearInput(){
  currentState = welcoming;  
}

// start chat (auto welcome)
export function startChat(){
  return welcoming();
}

// welcoming state
function welcoming() {
  let aReturn = [];
  currentState = reserving;

  aReturn.push("Welcome to Rich's Acton Rapid Test.");
  aReturn.push("Would you like to reserve a rapid test kit? (yes/no)");

  return aReturn;
}

// reserving state
function reserving(sInput) {
  let aReturn = [];

  if (sInput.toLowerCase().startsWith('y')) {
    aReturn.push("Your rapid test is reserved");

    let d = new Date();
    d.setMinutes(d.getMinutes() + 120);

    aReturn.push(`Please pick it up at 123 Tidy St., Acton before ${d.toTimeString()}`);
  } else {
    aReturn.push("Thanks for trying our reservation system");
    aReturn.push("Maybe next time");
  }

  // reset after response
  currentState = welcoming;

  return aReturn;
}