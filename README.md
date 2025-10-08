# NG_MineSweeper_Project_1

## Game Description
This game is a logic puzzle game where players must uncover all of the tiles that do not contain bombs. The grid has 3 bombs randomly placed at the beginning of each game. the player can left click to reveal a tile and right click to place a flag on the suspected bomb tile. The flag is used as a visual aid/bomb count (can go negative if too many placed), but ultimately is not necessary. When a tile is uncovered it can show a blank space or a number indicating how many adjacent tiles contain bombs. The player uses the numbers to determine which tiles are safe to reveal to win the game without triggering a bomb. 

## "Learn something New" Feature
The two features I implemented for this was the timer and button hovers. For the timer, I learned how to use the setInterval function to update the innerHTML of the timer number display. The most challenging part was manipulating the different states of the timer and making sure there were no duplicate timer functions running. For example, the timer needs to start on the users first click and end whenever there is a win or a lose (and output the time to the modal), but if the user clicks the X on the modal, the time should stay in its place (so they can view their game), but if they hit the reset or play again button the time goes to 0 and the timer object needs to be cleared to make sure there are no duplicates. 

## Challenges
One of the challenges, I faced was working with the DOM loading. This was mostly because I wasn't sure why different elements weren't appearing and learned that the javascript was running before the DOM loaded the page. It was something I wasn't aware of until I googled it, so it was hard to find the issue. The timer and the adjacent bomb algorithm were also challenges to debug, but using console.log statements and checking them in the terminal helped resolve the issue. Also, I am aware that there is an accessability warning in the console. When the modal is closed, the play again button is still in focus. I tried a variety of different methods to shift the focus and was not able to find a solution. This might mean I have to try a different modal, card, or not use bootstrap for this type of pop up. Additionally, in mobile there is no right click option to flag squares. The google version had a new display pop up when the user holds the tile which I think would have been too complex for this project. 

## AI Use Documentation
Used Github Copilot Ask mode:
 - For the background animation on the landing page. landing_page 28-57, 74-80
 - It helped find bootstrap classes to fit and space the elements in the dark green top bar of the game. These were very useful because I was able to remember and apply them to my other elements. The prompt was asked for options for spacing/distribution as a quicker method of reading the documentation. game.html 42
 - Basic javascript functions that I didn't know: how to make a 2D array, how to generate a random number. scripts.js 42, 54-55\
\
ChatGPT
 - Landing page was not scaling correctly on mobile, so asked how to fix that. landing_page.html 59-68

## AI Reflection
Copilot has proven to be useful for basic functions or documentation reading, but as my project got more complex it became worse and worse. Also, I believe that the integration with bootstrap messed up any frontend code it tried to generate. I wanted to learn how to do the viewport scaling differently because I was having trouble scaling the game board to different dimensions, however, copilot repeatedly messed up all of the styling, so i just stopped trying it. It was nice for creating the basic animation on the landing page because it is a stand alone, simple, html page and I had the idea to do that specific animation. Anything else was out of scope. The way I used it for this project was more as a quick documentation reader. 