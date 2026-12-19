import { useEffect, useState } from "react";
import { images } from "./data/images";
import CardItem from "./components/CardList";
import type { Card } from "./types";

const App = () => {
  const [cards, setCards] = useState<any[]>([]);
  const [choiceOne, setChoiceOne] = useState<Card | null>(null);
  const [choiceTwo, setChoiceTwo] = useState<Card | null>(null);
  const [disabled, setDisabled] = useState<boolean>(false);

  const suffleCard = () => {
    const suffledCards = [...images, ...images]
      .sort(() => Math.random() - 0.5)
      .map((card) => ({ ...card, id: Math.random() }));
    setCards(suffledCards);
  };

  const handleChoice = (card: Card) => {
    choiceOne ? setChoiceTwo(card) : setChoiceOne(card);
  };

  useEffect(() => {
    suffleCard();
  }, []);

  useEffect(() => {
    if (choiceOne && choiceTwo) {
      setDisabled(true);
      if (choiceOne.url === choiceTwo.url) {
        setCards((prevCards) =>
          prevCards.map((card) => {
            if (card.url === choiceOne.url) {
              return { ...card, matched: true };
            } else {
              return card;
            }
          }),
        );
        resetTurn();
      } else {
        setTimeout(() => resetTurn(), 1000);
      }
    }
  }, [choiceOne, choiceTwo]);

  const resetTurn = () => {
    setChoiceOne(null);
    setChoiceTwo(null);
    setDisabled(false);
  };

  return (
    <div className="text-white bg-slate-950 min-h-screen flex items-center justify-center">
      <div className="max-w-xl mx-auto px-5 flex flex-col items-center justify-center my-5">
        <h1 className="text-xl font-bold">Daha 17 Game</h1>
        <button
          className="bg-indigo-600 px-3 py-2 mt-5 rounded-xl font-medium transition-all duration-300 hover:bg-indigo-700 active:scale-95 cursor-pointer"
          onClick={suffleCard}
        >
          New Game
        </button>
        <div className="mt-10 grid grid-cols-4 gap-3">
          {cards.map((item, index) => (
            <CardItem
              key={index}
              item={item}
              handleChoice={handleChoice}
              flipped={item === choiceOne || item === choiceTwo || item.matched}
              disabled={disabled}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
