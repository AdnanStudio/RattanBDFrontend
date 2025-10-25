import { useState } from "react";
import { FaPlus } from "react-icons/fa";
import { IoEyeSharp, IoClose } from "react-icons/io5";
import { server } from "../redux/store";
import type { CartItem } from "../types/types";

type ProductsProps = {
  productId: string;
  photo: string;
  name: string;
  price: number;
  stock: number;
  handler: (cartItem: CartItem) => string | undefined;
};

function ProductCard({ productId, name, photo, price, stock, handler }: ProductsProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="product-card">
      <img src={`${server}/${photo}`} alt={name} />
      <p>{name}</p>
      <span>৳ {price}</span>
      <div className="button-group">
        <button onClick={() => handler({ productId, name, photo, price, stock, quantity: 1 })}>
          <FaPlus />
        </button>
        <button onClick={() => setIsOpen(true)} className="view-btn">
          <IoEyeSharp />
        </button>
      </div>

      {isOpen && (
        <div className="image-modal">
          <div className="image-wrapper">
            <img src={`${server}/${photo}`} alt={name} />
            <button className="close-btn" onClick={() => setIsOpen(false)}>
              <IoClose />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductCard;






// import { FaPlus } from "react-icons/fa";
// import { server } from "../redux/store";
// import type { CartItem } from "../types/types";

// type ProductsProps = {
//     productId: string;
//     photo: string;
//     name: string;
//     price: number;
//     stock: number;
//     handler: (cartItem: CartItem) => string | undefined;
// };



// function ProductCard({productId, name, photo, price, stock, handler}:ProductsProps) {
//   return (
//     <div className="product-card">
//         <img src={`${server}/${photo}`} alt={name} />
//         <p>{name}</p>
//         <span>৳ {price}</span>
//         <div>
//             <button onClick={()=>handler({productId, name, photo, price, stock, quantity: 1})}>
//                 <FaPlus />
//             </button>
//         </div>
//     </div>
//   )
// }

// export default ProductCard
