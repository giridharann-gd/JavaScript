function turnOn()
{
    const turn = document.querySelector('.off');
    if(turn.classList.contains('is-toggled'))
    {
        turn.classList.remove('is-toggled');
    }
    else
    {
        turn.classList.add('is-toggled');
    }
}