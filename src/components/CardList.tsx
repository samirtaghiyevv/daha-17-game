import type { FC } from "react";
import type { Card } from "../types";

interface CardItemProps {
  item: Card;
  handleChoice: (card: Card) => void;
  flipped: boolean;
  disabled: boolean;
}

const CardItem: FC<CardItemProps> = ({
  item,
  handleChoice,
  flipped,
  disabled,
}) => {
  const handleClick = () => {
    if (!disabled) {
      handleChoice(item);
    }
  };

  return (
    <div className="relative">
      <div className={`aspect-square cursor-pointer ${flipped && ""}`}>
        <img
          src={item.url}
          className={`w-full h-full object-cover block border-2 rounded-md absolute transition-all ease-in duration-200 ${flipped ? "rotate-y-0 delay-200" : "rotate-y-90"}`}
          alt="front"
        />
        <img
          onClick={handleClick}
          src="/images/cover.png"
          className={`w-full h-full object-cover block border-2 rounded-md transition-all ease-in duration-200 ${flipped ? "delay-0 rotate-y-90" : "delay-200"}`}
          alt="back"
        />
      </div>
    </div>
  );
};

export default CardItem;
