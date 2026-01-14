import { useState, useEffect } from "react";
import axios from "axios";
import CancelIcon from "@mui/icons-material/Cancel";
// import { StackedBarChart } from "./StackedBarChart";
import OrdersChart from "./OrdersChart";

const Orders = () => {
  const [allOrders, setAllOrders] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8080/allOrders")
      .then(res => setAllOrders(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/deleteOrder/${id}`);
      setAllOrders(prev => prev.filter(order => order._id !== id));
    } catch (error) {
      console.error("Delete failed", error);
    }
  };
   
//   const labels = allOrders.map((subArray) => subArray['name']);

//  const data = {
//   labels,
//   datasets: [
//     {
//       label: 'Price',
//       data: allOrders.map((stock) => stock.price),
//       backgroundColor: 'rgb(255, 99, 132)',
//     },
//     {
//       label: 'Quantity',
//       data: allOrders.map((stock) => stock.qty),
//       backgroundColor: 'rgb(75, 192, 192)',
//     },

//     {
//       label: 'Sell',
//       data: allOrders.map((stock) => stock.mode === "SELL"),
//       backgroundColor: 'rgb(53, 162, 235)',
//     }

//   ]
// };

  return (
    <>
      <h3 className="title">Orders ({allOrders.length})</h3>

      <div className="order-table">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Qty.</th>
              <th>Price</th>
              <th>Mode</th>
              <th className="text-center">Cancel</th>
            </tr>
          </thead>

          <tbody>
            {allOrders.map(order => {
              const profClass = order.mode === "BUY" ? "profit" : "loss";

              return (
                <tr key={order._id}>
                  <td>{order.name}</td>
                  <td>{order.qty}</td>
                  <td>{order.price.toFixed(2)}</td>
                  <td className={profClass}>{order.mode}</td>
                  <td className="text-center">
                    <CancelIcon
                      onClick={() => handleDelete(order._id)}
                      style={{ cursor: "pointer", color: "red" }}
                    />
                  </td>
                 </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {/* < StackedBarChart data={data}/> */}
      <OrdersChart allOrders={allOrders} />
    </>
  );
};

export default Orders;
