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

            function resetScore()
            {
                document.querySelector('.js-conform')
                        .innerHTML = 'Are you sure want to reset the score? <button class="js-yes">Yes</button> <button class="js-no">No</button>';

                document.querySelector('.js-yes')
                    .addEventListener('click', () => {
                    document.querySelector('.js-conform')
                        .innerHTML = '';
                    score.wins = 0;
                    score.losses = 0;
                    score.ties = 0;
                    localStorage.removeItem('score');
                    updateScoreElement();
                });

                document.querySelector('.js-no')
                    .addEventListener('click' , () => {
                        document.querySelector('.js-conform')
                            .innerHTML = '';
                    });

            }

            document.querySelector('.js-reset-score-button')
                .addEventListener('click', () => {
                resetScore();
                });

            document.addEventListener('keydown', (event) => {
                if(event.key === 'Backspace')
                {
                    resetScore();
                }});

            document.body.addEventListener('keydown', (event) => {
                if(event.key === 'a')
                {
                    autoplay();
                    if(isAutoPlaying)
                    {
                        document.querySelector('.js-auto-play-button')
                            .innerHTML = 'Stop Playing';
                    }
                    else
                    {
                        document.querySelector('.js-auto-play-button')
                            .innerHTML = 'Auto Play';
                    }
                }});

            updateScoreElement();

            let isAutoPlaying = false;
            let intervalId;

            document.querySelector('.js-auto-play-button')
                .addEventListener('click', () => {
            autoplay();

            if(isAutoPlaying)
            {
                document.querySelector('.js-auto-play-button')
                    .innerHTML = 'Stop Playing';
            }
            else
            {
                document.querySelector('.js-auto-play-button')
                    .innerHTML = 'Auto Play';
            }
            });

            // const autoPlay = () => { };
            function autoplay()
            {
                if(!isAutoPlaying)
                {
                    intervalId = setInterval(() =>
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

            document.querySelector('.js-rock-button')
                .addEventListener('click' , () => {
                    playGame('rock');
                });

            document.querySelector('.js-paper-button')
                .addEventListener('click' , () => {
                    playGame('paper');
                });

            document.querySelector('.js-scissor-button')
                .addEventListener('click' , () => {
                    playGame('scissor');
                });

            document.body.addEventListener('keydown' , (event) => {
                if(event.key === 'r')
                {
                    playGame('rock');
                }
                else if(event.key === 'p')
                {
                    playGame('paper');
                }
                else if(event.key === 's')
                {
                    playGame('scissor');
                }
            });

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