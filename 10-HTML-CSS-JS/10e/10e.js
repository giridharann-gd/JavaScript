function turnOn(choose)
{
    const turn = document.querySelector(`.${choose}`);
    if(turn.classList.contains('is-toggled'))
    {
        turn.classList.remove('is-toggled');
    }
    else
    {
        turn.classList.add('is-toggled');
    }
}