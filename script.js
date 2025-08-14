const allButtons = document.querySelectorAll('button');

const launchButton = Array.from(allButtons).find(button =>  button.ariaLabel === 'Launch');

// Change the value to how much seconds you want
const secondsDelay = 10

if ( launchButton ) {
    console.log("started timer")
    setTimeout(() => {
        launchButton.click();
    }, secondsDelay * 1000 );
} else {
    console.log("Launch button doesnt exist.");
}