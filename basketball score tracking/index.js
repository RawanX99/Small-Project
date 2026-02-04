
const cards = document.querySelectorAll(".card");

const resetBtn=document.querySelector(".reset-btn");
const teamNames = document.querySelectorAll("h3");

const form =document.querySelector(".form");
/*Everything inside this block only affects that card

This is called component-based logic */


cards.forEach(card => {
   initializeCard(card); 
});


function initializeCard(card){
    const colorButtons = card.querySelectorAll("button");
    colorButtons.forEach(btn => {
            btn.addEventListener("click", () => {changeColor(card, btn)})
        });
        
    const pointButtons = card.querySelectorAll(".card-footer .list-item");

   pointButtons.forEach(btn => {
    btn.addEventListener("click", () => {addPoints(card, btn)})
    
    });
    

}


function changeColor(card, button){
    const color=window.getComputedStyle(button).backgroundColor;
    card.style.backgroundColor=color;
};

function addPoints(card, button){
    const scoreEl=card.querySelector(".score");
    const points= Number(button.dataset.point);
    scoreEl.textContent=Number(scoreEl.textContent)+points;
};


function resetScore(){
    const scoreElements=document.querySelectorAll(".score");
    scoreElements.forEach(score => {
        score.textContent=0;
    });
    cards.forEach(card => {
       card.style.backgroundColor="gray"; 
    });
    teamNames[0].textContent="Home";
    teamNames[1].textContent="Guest";

}

resetBtn.addEventListener("click", resetScore)

form.addEventListener("submit", (event)=>{
    /*What does e contain?
    e contains everything about the event:

    Which element triggered it

    What type of event it is

    Mouse position (for clicks)

    Keyboard key (for keypress)

    Default browser behavior
    */

    event.preventDefault();
    
    const inputs = form.querySelectorAll('input[type="text"]');
    inputs.forEach((input, index) => {
        const value = input.value.trim();
        input.value="";
        if (value !== "") {
            teamNames[index].textContent = value.toUpperCase();
        }
    });
    

});

