import React from 'react';

export const LondonSeason = (cards: Card[]) => {

    if(cards.length > 3){
        throw new Error('Too many cards for London Season!')
    }
let cardSlots = cards.map(c => {
    return <LondonSeasonCardSlot {...c}/>
});

return <div id='ls-container'>
    <div className='ls-card-slot'>

    </div>
</div>

};

const LondonSeasonCardSlot = (card: Card) => {
    return <div className='ls-card-slot'>
        <CardComp {...card}/>
    </div>;
};

const CardComp = (card: Card) => {
    return <div id={card.Id} className='card'>
        <div>{card.Text}</div>

    </div>;
};