// with Cash On Dalivery code
// import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
// import { BiArrowBack } from "react-icons/bi";
// import { useDispatch, useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import type { CartReducerInitialState } from "../types/reducer-types";
// import axios from "axios";
// import { server } from "../redux/store";
// import toast from "react-hot-toast";
// import { saveShippingInfo } from "../redux/reducer/cartReducer";

// const Shipping = () => {
//   const { cartItems, total } = useSelector(
//     (state: { cartReducer: CartReducerInitialState }) => state.cartReducer
//   );

//   const navigate = useNavigate();
//   const dispatch = useDispatch();

//   const [shippingInfo, setShippingInfo] = useState({
//     address: "",
//     city: "",
//     state: "",
//     country: "",
//     pinCode: "",
//     paymentMethod: "cash", // default: Cash On Delivery
//   });

//   const changeHandler = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
//     setShippingInfo((prev) => ({ ...prev, [e.target.name]: e.target.value }));
//   };

//   const submitHandler = async (e: FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     dispatch(saveShippingInfo(shippingInfo));

//     if (shippingInfo.paymentMethod === "cash") {
//       // Cash On Delivery → confirm order directly
//       try {
//         const orderData = {
//           shippingInfo,
//           cartItems,
//           total,
//           paymentMethod: "Cash On Delivery",
//         };
//         await axios.post(`${server}/api/v1/order/create`, orderData, {
//           headers: { "Content-Type": "application/json" },
//         });
//         toast.success("Order Confirmed!");
//         navigate("/orders");
//       } catch (error) {
//         console.log(error);
//         toast.error("Something went wrong");
//       }
//     } else {
//       // Online Payment → go to checkout page
//       try {
//         const { data } = await axios.post(
//           `${server}/api/v1/payment/create`,
//           { amount: total },
//           { headers: { "Content-Type": "application/json" } }
//         );
//         navigate("/checkout", { state: data.clientSecret });
//       } catch (error) {
//         console.log(error);
//         toast.error("Something went wrong");
//       }
//     }
//   };

//   useEffect(() => {
//     if (cartItems.length <= 0) {
//       navigate("/cart");
//     }
//   }, [cartItems, navigate]);

//   return (
//     <div className="shipping">
//       <button className="back-btn" onClick={() => navigate("/cart")}>
//         <BiArrowBack />
//       </button>
//       <form onSubmit={submitHandler}>
//         <h1>Shipping Address</h1>
//         <input
//           required
//           type="text"
//           placeholder="Address"
//           name="address"
//           value={shippingInfo.address}
//           onChange={changeHandler}
//         />

//         <input
//           required
//           type="text"
//           placeholder="City"
//           name="city"
//           value={shippingInfo.city}
//           onChange={changeHandler}
//         />

//         <input
//           required
//           type="text"
//           placeholder="State"
//           name="state"
//           value={shippingInfo.state}
//           onChange={changeHandler}
//         />

//         <input
//           required
//           type="number"
//           placeholder="PinCode"
//           name="pinCode"
//           value={shippingInfo.pinCode}
//           onChange={changeHandler}
//         />

//         <select
//           name="paymentMethod"
//           required
//           value={shippingInfo.paymentMethod}
//           onChange={changeHandler}
//         >
//           <option value="cash">Cash On Delivery</option>
//           <option value="online">Online Payment</option>
//         </select>

//         <button type="submit">
//           {shippingInfo.paymentMethod === "cash" ? "Confirm Order" : "Pay Now"}
//         </button>
//       </form>
//     </div>
//   );
// };

// export default Shipping;




// without cash on dalivery past code
import { useEffect, useState, type ChangeEvent, type FormEvent } from "react"
import { BiArrowBack } from "react-icons/bi";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import type { CartReducerInitialState } from "../types/reducer-types";
import axios from "axios";
import { server } from "../redux/store";
import toast from "react-hot-toast";
import { saveShippingInfo } from "../redux/reducer/cartReducer";

const Shipping = () => {

  const {cartItems, total} = useSelector((state: {cartReducer: CartReducerInitialState}) => state.cartReducer);

  const navigate = useNavigate();
  const dispatch = useDispatch();

    const [shippingInfo, setShippingInfo] = useState({
        address: "",
        city: "",
        state: "",
        country: "",
        pinCode: "",
    });
    const changeHandler = (e:ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setShippingInfo((prev)=> ({...prev, [e.target.name]: e.target.value}));
    };

    const submitHandler = async (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();

      dispatch(saveShippingInfo(shippingInfo));

      try {
        const {data} = await axios.post(`${server}/api/v1/payment/create`, {amount: total}, {headers: {"Content-Type": "application/json"}});
        navigate("/pay", {
          state: data.clientSecret,
        })
      } catch (error) {
        console.log(error);
        toast.error("Something went Wrong");
      }
    };

    useEffect(() => {
      if (cartItems.length <= 0) {
        //return 
        navigate("/cart");
        }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [cartItems]);
    

  return (
    <div className="shipping">
      <button className="back-btn" onClick={()=> navigate("/cart")}>
        <BiArrowBack />
      </button>
      <form onSubmit={submitHandler}>
        <h1>Shipping Address</h1>
        <input required type="text" placeholder="Address" name="address" value={shippingInfo.address} onChange={changeHandler}/>

        <input required type="text" placeholder="City" name="city" value={shippingInfo.city} onChange={changeHandler}/>

        <input required type="text" placeholder="State" name="state" value={shippingInfo.state} onChange={changeHandler}/>

        <select name="country" required value={shippingInfo.country} onChange={changeHandler}>
            {/*<option value="">Choose Country</option> */}
            <option value="bangladesh">Bangladesh</option>
        </select>

        <input required type="number" placeholder="PinCode" name="pinCode" value={shippingInfo.pinCode} onChange={changeHandler}/>

        <button type="submit">Pay Now</button>
      </form>
    </div>
  )
}

export default Shipping
