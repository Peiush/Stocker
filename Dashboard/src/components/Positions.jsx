import React ,{useState , useEffect} from "react";
import axios from "axios";

import {positions} from "../Data/data";

const Positions = () => {

  const[AllPositions, setAllPositions] = useState([]);

  useEffect(()=>{
    axios.get("http://localhost:8080/allPositions")
    .then((res)=>{
      console.log(res.data);
      setAllPositions(res.data);
    })
    .catch((error) => {
      console.error("Error fetching positions data:", error);
    })
  }, []);
  return (
    <>
      <h3 className="title">Positions ({AllPositions.length})</h3>

      <div className="order-table">
        <table>
          <tr>
            <th>Product</th>
            <th>Instrument</th>
            <th>Qty.</th>
            <th>Avg.</th>
            <th>LTP</th>
            <th>P&L</th>
            <th>Chg.</th>
          </tr>

          {AllPositions.map((stock, index) => {
            const CurrVal = stock.price * stock.qty;
            const isProfit = CurrVal - stock.avg * stock.qty >= 0.0;
            const profclass = isProfit ? "profit" : "loss";
            const dayclass = stock.isLoss ? "loss" : "profit";

            return (
              <tr key={index}>
                <td>{stock.product}</td>
                <td>{stock.name}</td>
                <td>{stock.qty}</td>
                <td>{stock.avg.toFixed(2)}</td>
                <td>{stock.price.toFixed(2)}</td>
                <td className={profclass}>
                  {(CurrVal - stock.avg * stock.qty).toFixed(2)}
                </td>
                <td className={dayclass}>{stock.day} </td>
              </tr>
            );
          })}
        </table>
      </div>
    </>
  );
};

export default Positions;