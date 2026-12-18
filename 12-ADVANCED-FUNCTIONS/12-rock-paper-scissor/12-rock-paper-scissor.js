const score = JSON.parse(localStorage.getItem('score')) ||
            {
                    wins:0,
                    losses: 0,
                    ties: 0
                };
            /*
            if(!score)
            {
                score = {
                    wins:0,
                    losses: 0,
                    ties: 0
                };
            }
            */

            updateScoreElement();

            let isAutoPlaying = false;
            let intervalId;

            function autoplay()
            {
                if(!isAutoPlaying)
                {
                    intervalId = setInterval(function()
                    {
                        const playerMove = pickComputerMove();
                        playGame(playerMove);
                    },1000);
                    isAutoPlaying = true;
                }
                else
                {
                    clearInterval(intervalId);
                    isAutoPlaying = false;
                }
            }

            function playGame(playerMove)
            {
                let result ='';
                const computerMove =pickComputerMove();

                if(playerMove === 'rock')
                {
                    if(computerMove === 'rock')
                    {
                        result = 'Tie.';
                    }
                    else if(computerMove === 'paper')
                    {
                        result = 'You lose.';
                    }
                    else
                    {
                        result = 'You win.';
                    }
                }
                else if(playerMove === 'paper')
                {
                    if(computerMove === 'rock')
                    {
                        result = 'You win.';
                    }
                    else if(computerMove === 'paper')
                    {
                        result = 'Tie.'
                    }
                    else
                    {
                        result = 'You lose.'
                    }
                }
                else if(playerMove === 'scissor')
                {
                    if(computerMove === 'rock')
                    {
                        result = 'You lose.';
                    }
                    else if(computerMove === 'paper')
                    {
                        result ='You win.';
                    }
                    else
                    {
                        result = 'Tie';
                    }
                }

                if(result === 'You win.')
                {
                    score.wins += 1;
                }
                else  if(result === 'You lose.')
                {
                    score.losses += 1;
                }
                else
                {
                    score.ties += 1;
                }

                localStorage.setItem('score' , JSON.stringify(score));

                 updateScoreElement();

                 document.querySelector('.js-result')
                    .innerHTML = result;

                document.querySelector('.js-moves')
                    .innerHTML = `You
                                <img src="images/${playerMove}-emoji.png" height="50px">
                                <img src="images/${computerMove}-emoji.png" height="50px">
                                Computer`;}

            function updateScoreElement()
            {
                document.querySelector('.js-score')
                    .innerHTML = `Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`
            }

            function pickComputerMove()
            {
                let computerMove = '';
                let randomNumber = Math.random();

                if(randomNumber >= 0 && randomNumber < 1/3)
                {
                    computerMove = 'rock';
                }
                else if(randomNumber >= 1/3 && randomNumber < 2/3)
                {
                    computerMove = 'paper';
                }
                else if(randomNumber >= 2/3 && randomNumber < 1)
                {
                    computerMove = 'scissor';
                }

                return computerMove;
            }