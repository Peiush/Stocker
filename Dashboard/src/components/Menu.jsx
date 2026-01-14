import React ,{useState} from 'react';
import { Link } from 'react-router-dom';


const Menu = () => {
    const[selectedMenu, setSelectedMenu] = useState(0);
    const[isProfileOpen , setIsProfileOpen] = useState(false);


    const menuClass = "menu";
    const selectedMenuClass = "menuselected";

    const handleMenuClick = (index) => {
        setSelectedMenu(index);
    };

    const handleProfileClick =() =>{
        setIsProfileOpen(!isProfileOpen);
    }



  return (
    <div className="menu-container mt-5 ">
        <img src="logo.png" alt="Logo" style={{width: "45px", height: "auto"}} className = "mb-4" />
      <div className="menus">
        <ul>
          <li>
            <Link to="/" style={{textDecoration:"none" , color:"black"}} onClick={() => handleMenuClick(0)}><p className={selectedMenu === 0 ? selectedMenuClass : menuClass}>Summary</p></Link>
           
          </li>
          <li>
            <Link to="/orders" style={{textDecoration:"none" , color:"black"}} onClick={() => handleMenuClick(1)}><p className={selectedMenu === 1 ? selectedMenuClass : menuClass}>Orders</p></Link>
          </li>
          <li>
            <Link to="/holdings" style={{textDecoration:"none" , color:"black"}} onClick={() => handleMenuClick(2)}><p className={selectedMenu === 2 ? selectedMenuClass : menuClass}>Holdings</p></Link>
          </li>
          <li>
            <Link to="/positions" style={{textDecoration:"none" , color:"black"}} onClick={() => handleMenuClick(3)}><p className={selectedMenu === 3 ? selectedMenuClass : menuClass}>Positions</p></Link>
          </li>
          <li>
            <Link to="/funds" style={{textDecoration:"none" , color:"black"}} onClick={() => handleMenuClick(4)}><p className={selectedMenu === 4 ? selectedMenuClass : menuClass}>Funds</p></Link>
          </li>
        </ul>
        <hr />
        <div className="profile mb-3 me-5" onClick={handleProfileClick}>
          <div className="avatar">ZU</div>
          <p className="username">USERID</p>
        </div>
      </div>
    </div>
  );
};

export default Menu;