function turnOn(choose)
{
    const turn = document.querySelector(`.${choose}`);

    document.querySelector('.off').classList.remove('is-toggled');
    document.querySelector('.off1').classList.remove('is-toggled');
    document.querySelector('.off2').classList.remove('is-toggled');

    if(turn.classList.contains('is-toggled'))
    {
        turn.classList.remove('is-toggled');
    }
    else
    {
        turn.classList.add('is-toggled');
    }
}