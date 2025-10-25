import { FaTrash } from "react-icons/fa";
import { Link } from "react-router-dom";
import { server } from "../redux/store";
import type { CartItem } from "../types/types";

type CardItemProps = {
    cardItem: CartItem;
    incrementHandler: (cartItem: CartItem) => void;
    decrementHandler: (cartItem: CartItem) => void;
    removeHandler: (id: string) => void;
};

const CardItem = ({
  cardItem, 
  incrementHandler, 
  decrementHandler, 
  removeHandler,
} : CardItemProps) => {
    const {photo, productId, name, price, quantity} = cardItem
  return (
    <div className="cart-item">
      <img src={`${server}/${photo}`} alt={name} />
      <article>
        <Link to={`/product/${productId}`}>{name}</Link>
        <span>৳ {price}</span>
      </article>

      <div>
        <button onClick={() => decrementHandler(cardItem)}>-</button>
        <p>{quantity}</p>
        <button onClick={() => incrementHandler(cardItem)}>+</button>
      </div>

      <button onClick={() => removeHandler(productId)}>
        <FaTrash />
      </button>
    </div>
  )
}

export default CardItem;
