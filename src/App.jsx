import "./App.css";

import Routing from "./components/Routing";

import DataContext from "./Context/DataContext";

import { useState } from "react";

function App() {
  const fooddata = [
    {
      itemname: "Chick-Fil-A Sandwich",

      image:
        "https://www.themealdb.com/images/media/meals/sbx7n71587673021.jpg",

      id: "53016",

      price: 50,
    },

    {
      itemname: "Chicken Couscous",

      image:
        "https://www.themealdb.com/images/media/meals/qxytrx1511304021.jpg",

      id: "52850",

      price: 50,
    },

    {
      itemname: "Chicken Fajita Mac and Cheese",

      image:
        "https://www.themealdb.com/images/media/meals/qrqywr1503066605.jpg",

      id: "52818",

      price: 50,
    },

    {
      itemname: "Chicken Ham and Leek Pie",

      image:
        "https://www.themealdb.com/images/media/meals/xrrtss1511555269.jpg",

      id: "52875",

      price: 50,
    },

    {
      itemname: "Chicken Quinoa Greek Salad",

      image:
        "https://www.themealdb.com/images/media/meals/k29viq1585565980.jpg",

      id: "53011",

      price: 50,
    },

    {
      itemname: "General Tso's Chicken",

      image: "https://www.themealdb.com/images/media/meals/1529444113.jpg",

      id: "52951",

      price: 50,
    },

    {
      itemname: "Honey Balsamic Chicken with Crispy Broccoli & Potatoes",

      image:
        "https://www.themealdb.com/images/media/meals/kvbotn1581012881.jpg",

      id: "52993",

      price: 50,
    },

    {
      itemname: "Katsu Chicken curry",

      image:
        "https://www.themealdb.com/images/media/meals/vwrpps1503068729.jpg",

      id: "52820",

      price: 50,
    },

    {
      itemname: "Rappie Pie",

      image:
        "https://www.themealdb.com/images/media/meals/ruwpww1511817242.jpg",

      id: "52933",

      price: 50,
    },

    {
      itemname: "Baked salmon with fennel & tomatoes",

      image: "https://www.themealdb.com/images/media/meals/1548772327.jpg",

      id: "52959",
    },

    {
      itemname: "Cajun spiced fish tacos",

      image:
        "https://www.themealdb.com/images/media/meals/uvuyxu1503067369.jpg",

      id: "52819",
    },

    {
      itemname: "Escovitch Fish",

      image: "https://www.themealdb.com/images/media/meals/1520084413.jpg",

      id: "52944",
    },

    {
      itemname: "Fish fofos",

      image:
        "https://www.themealdb.com/images/media/meals/a15wsa1614349126.jpg",

      id: "53043",
    },

    {
      itemname: "Fish pie",

      image:
        "https://www.themealdb.com/images/media/meals/ysxwuq1487323065.jpg",

      id: "52802",
    },

    {
      itemname: "Fish Stew with Rouille",

      image:
        "https://www.themealdb.com/images/media/meals/vptqpw1511798500.jpg",

      id: "52918",
    },

    {
      itemname: "Garides Saganaki",

      image:
        "https://www.themealdb.com/images/media/meals/wuvryu1468232995.jpg",

      id: "52764",
    },

    {
      itemname: "Grilled Portuguese sardines",

      image:
        "https://www.themealdb.com/images/media/meals/lpd4wy1614347943.jpg",

      id: "53041",
    },

    {
      itemname: "Honey Teriyaki Salmon",

      image:
        "https://www.themealdb.com/images/media/meals/xxyupu1468262513.jpg",

      id: "52773",
    },

    {
      itemname: "Kedgeree",

      image:
        "https://www.themealdb.com/images/media/meals/utxqpt1511639216.jpg",

      id: "52887",
    },

    {
      itemname: "Kung Po Prawns",

      image: "https://www.themealdb.com/images/media/meals/1525873040.jpg",

      id: "52946",
    },

    {
      itemname: "Laksa King Prawn Noodles",

      image:
        " https://www.themealdb.com/images/media/meals/rvypwy1503069308.jpg",

      id: "52821",
    },

    {
      itemname: "Mediterranean Pasta Salad",

      image:
        "https://www.themealdb.com/images/media/meals/wvqpwt1468339226.jpg",

      id: "52777",
    },

    {
      itemname: "Mee goreng mamak",

      image:
        "https://www.themealdb.com/images/media/meals/xquakq1619787532.jpg",

      id: "53048",
    },

    {
      itemname: "Nasi lemak",

      image:
        "https://www.themealdb.com/images/media/meals/wai9bw1619788844.jpg",

      id: "53051",
    },

    {
      itemname: "Portuguese fish stew (Caldeirada de peixe)",

      image:
        "https://www.themealdb.com/images/media/meals/do7zps1614349775.jpg",

      id: "53045",
    },

    {
      itemname: "Recheado Masala Fish",

      image:
        "https://www.themealdb.com/images/media/meals/uwxusv1487344500.jpg",

      id: "52809",
    },

    {
      itemname: "Salmon Avocado Salad",

      image: "https://www.themealdb.com/images/media/meals/1549542994.jpg",

      id: "52960",
    },

    {
      itemname: "Salmon Prawn Risotto",

      image:
        "https://www.themealdb.com/images/media/meals/xxrxux1503070723.jpg",

      id: "52823",
    },

    {
      itemname: "Saltfish and Ackee",

      image:
        "https://www.themealdb.com/images/media/meals/vytypy1511883765.jpg",

      id: "52936",
    },

    {
      itemname: "Seafood fideuà",

      image:
        "https://www.themealdb.com/images/media/meals/wqqvyq1511179730.jpg",

      id: "52836",
    },

    {
      itemname: "Shrimp Chow Fun",

      image: "https://www.themealdb.com/images/media/meals/1529445434.jpg",

      id: "52953",
    },

    {
      itemname: "Sledz w Oleju (Polish Herrings)",

      image:
        "https://www.themealdb.com/images/media/meals/7ttta31593350374.jpg",

      id: "53023",
    },

    {
      itemname: "Spring onion and prawn empanadas",

      image:
        "https://www.themealdb.com/images/media/meals/1c5oso1614347493.jpg",

      id: "53040",
    },

    {
      itemname: "Sushi",

      image:
        "https://www.themealdb.com/images/media/meals/g046bb1663960946.jpg",

      id: "53065",
    },

    {
      itemname: "Three Fish Pie",

      image:
        "https://www.themealdb.com/images/media/meals/spswqs1511558697.jpg",

      id: "52882",
    },

    {
      itemname: "Tuna and Egg Briks",

      image:
        "https://www.themealdb.com/images/media/meals/2dsltq1560461468.jpg",

      id: "52975",
    },

    {
      itemname: "Tuna Nicoise",

      image:
        " https://www.themealdb.com/images/media/meals/yypwwq1511304979.jpg",

      id: "52852",
    },

    {
      itemname: "Beef and Mustard Pie",

      image:
        "https://www.themealdb.com/images/media/meals/sytuqu1511553755.jpg",

      id: "52874",
    },

    {
      itemname: "Beef and Oyster pie",

      image:
        "https://www.themealdb.com/images/media/meals/wrssvt1511556563.jpg",

      id: "52878",
    },

    {
      itemname: "Beef Asado",

      image:
        "https://www.themealdb.com/images/media/meals/pkopc31683207947.jpg",

      id: "53071",
    },

    {
      itemname:
        "Beef Banh Mi Bowls with Sriracha Mayo, Carrot & Pickled Cucumber",

      image:
        "https://www.themealdb.com/images/media/meals/z0ageb1583189517.jpg",

      id: "52997",
    },

    {
      itemname: "Beef Bourguignon",

      image:
        "https://www.themealdb.com/images/media/meals/vtqxtu1511784197.jpg",

      id: "52904",
    },

    {
      itemname: "Beef Brisket Pot Roast",

      image:
        "https://www.themealdb.com/images/media/meals/ursuup1487348423.jpg",

      id: "52812",
    },

    {
      itemname: "Beef Caldereta",

      image:
        "https://www.themealdb.com/images/media/meals/41cxjh1683207682.jpg",

      id: "53070",
    },

    {
      itemname: "Beef Dumpling Stew",

      image:
        "https://www.themealdb.com/images/media/meals/uyqrrv1511553350.jpg",

      id: "52873",
    },

    {
      itemname: "Beef Lo Mein",

      image: "https://www.themealdb.com/images/media/meals/1529444830.jpg",

      id: "52952",
    },

    {
      itemname: "Beef Mechado",

      image:
        "https://www.themealdb.com/images/media/meals/cgl60b1683206581.jpg",

      id: "53068",
    },

    {
      itemname: "Beef Rendang",

      image:
        "https://www.themealdb.com/images/media/meals/bc8v651619789840.jpg",

      id: "53053",
    },

    {
      itemname: "Beef stroganoff",

      image:
        "https://www.themealdb.com/images/media/meals/svprys1511176755.jpg",

      id: "52834",
    },

    {
      itemname: "Beef Sunday Roast",

      image:
        "https://www.themealdb.com/images/media/meals/ssrrrs1503664277.jpg",

      id: "52824",
    },

    {
      itemname: "Beef Wellington",

      image:
        "https://www.themealdb.com/images/media/meals/vvpprx1487325699.jpg",

      id: "52803",
    },

    {
      itemname: "Big Mac",

      image:
        "https://www.themealdb.com/images/media/meals/urzj1d1587670726.jpg",

      id: "53013",
    },

    {
      itemname: "Bistek",

      image:
        "https://www.themealdb.com/images/media/meals/4pqimk1683207418.jpg",

      id: "53069",
    },

    {
      itemname: "Bitterballen (Dutch meatballs)",

      image:
        "https://www.themealdb.com/images/media/meals/lhqev81565090111.jpg",

      id: "52979",
    },

    {
      itemname: "Braised Beef Chilli",

      image:
        "https://www.themealdb.com/images/media/meals/uuqvwu1504629254.jpg",

      id: "52826",
    },

    {
      itemname: "Cevapi Sausages",

      image:
        "https://www.themealdb.com/images/media/meals/vc08jn1628769553.jpg",

      id: "53055",
    },

    {
      itemname: "Chivito uruguayo",

      image:
        "https://www.themealdb.com/images/media/meals/n7qnkb1630444129.jpg",

      id: "53063",
    },

    {
      itemname: "Corned Beef and Cabbage",

      image:
        "https://www.themealdb.com/images/media/meals/xb97a81583266727.jpg",

      id: "52998",
    },

    {
      itemname: "Croatian Bean Stew",

      image:
        "https://www.themealdb.com/images/media/meals/tnwy8m1628770384.jpg",

      id: "53058",
    },

    {
      itemname: "Croatian lamb peka",

      image:
        "https://www.themealdb.com/images/media/meals/pn59o51628769837.jpg",

      id: "53056",
    },

    {
      itemname: "Egyptian Fatteh",

      image:
        "https://www.themealdb.com/images/media/meals/rlwcc51598734603.jpg",

      id: "53031",
    },

    {
      itemname: "Gołąbki (cabbage roll)",

      image:
        "https://www.themealdb.com/images/media/meals/q8sp3j1593349686.jpg",

      id: "53021",
    },

    {
      itemname: "Irish stew",

      image:
        "https://www.themealdb.com/images/media/meals/sxxpst1468569714.jpg",

      id: "52781",
    },

    {
      itemname: "Jamaican Beef Patties",

      image:
        "https://www.themealdb.com/images/media/meals/wsqqsw1515364068.jpg",

      id: "52938",
    },

    {
      itemname: "Ma Po Tofu",

      image: "https://www.themealdb.com/images/media/meals/1525874812.jpg",

      id: "52947",
    },

    {
      itemname: "Massaman Beef curry",

      image:
        "https://www.themealdb.com/images/media/meals/tvttqv1504640475.jpg",

      id: "52827",
    },

    {
      itemname: "Minced Beef Pie",

      image:
        "https://www.themealdb.com/images/media/meals/xwutvy1511555540.jpg",

      id: "52876",
    },

    {
      itemname: "Montreal Smoked Meat",

      image:
        "https://www.themealdb.com/images/media/meals/uttupv1511815050.jpg",

      id: "52927",
    },

    {
      itemname: "Moussaka",

      image:
        "https://www.themealdb.com/images/media/meals/ctg8jd1585563097.jpg",

      id: "53006",
    },

    {
      itemname: "Mulukhiyah",

      image:
        " https://www.themealdb.com/images/media/meals/x372ug1598733932.jpg",

      id: "53029",
    },

    {
      itemname: "Oxtail with broad beans",

      image: "https://www.themealdb.com/images/media/meals/1520083578.jpg",

      id: "52943",
    },

    {
      itemname: "Paszteciki (Polish Pasties)",

      image:
        "https://www.themealdb.com/images/media/meals/c9a3l31593261890.jpg",

      id: "53017",
    },

    {
      itemname: "Pate Chinois",

      image:
        "https://www.themealdb.com/images/media/meals/yyrrxr1511816289.jpg",

      id: "52930",
    },

    {
      itemname: "Portuguese prego with green piri-piri",

      image:
        "https://www.themealdb.com/images/media/meals/ewcikl1614348364.jpg",

      id: "53042",
    },

    {
      itemname: "Red Peas Soup",

      image:
        "https://www.themealdb.com/images/media/meals/sqpqtp1515365614.jpg",

      id: "52941",
    },

    {
      itemname: "Roti john",

      image:
        "https://www.themealdb.com/images/media/meals/hx335q1619789561.jpg",

      id: "53052",
    },

    {
      itemname:
        "Soy-Glazed Meatloaves with Wasabi Mashed Potatoes & Roasted Carrots",

      image:
        "https://www.themealdb.com/images/media/meals/o2wb6p1581005243.jpg",

      id: "52992",
    },

    {
      itemname: "Spaghetti Bolognese",

      image:
        "https://www.themealdb.com/images/media/meals/sutysw1468247559.jpg",

      id: "52770",
    },

    {
      itemname: "Steak and Kidney Pie",

      image:
        "https://www.themealdb.com/images/media/meals/qysyss1511558054.jpg",

      id: "52881",
    },

    {
      itemname: "Steak Diane",

      image:
        "https://www.themealdb.com/images/media/meals/vussxq1511882648.jpg",

      id: "52935",
    },

    {
      itemname: "Szechuan Beef",

      image: "https://www.themealdb.com/images/media/meals/1529443236.jpg",

      id: "52950",
    },

    {
      itemname: "Traditional Croatian Goulash",

      image:
        "https://www.themealdb.com/images/media/meals/n1hcou1628770088.jpg",

      id: "53057",
    },

    {
      itemname: "Vegetable Shepherd's Pie",

      image:
        "https://www.themealdb.com/images/media/meals/w8umt11583268117.jpg",

      id: "53000",
    },
  ];

  const [cartitems, setCartitems] = useState([]);

  const AddtocartHandler = (product) => {
    const productExit = cartitems.find((item) => item.id === product.id);

    if (productExit) {
      setCartitems(
        cartitems.map((item) =>
          item.id === product.id
            ? { ...productExit, quantity: productExit.quantity + 1 }
            : item
        )
      );
    } else {
      setCartitems([...cartitems, { ...product, quantity: 1 }]);
    }
  };

  const AddItem = (product) => {
    const productExit = cartitems.find((item) => item.id === product.id);

    if (productExit) {
      setCartitems(
        cartitems.map((item) =>
          item.id === product.id
            ? { ...productExit, quantity: productExit.quantity + 1 }
            : item
        )
      );
    }
  };

  const RemoveItem = (product) => {
    const productExit = cartitems.find((item) => item.id === product.id);

    if (productExit.quantity === 1) {
      setCartitems(cartitems.filter((item) => item.id !== product.id));
    } else {
      setCartitems(
        cartitems.map((item) =>
          item.id === product.id
            ? { ...productExit, quantity: productExit.quantity - 1 }
            : item
        )
      );
    }
  };

  return (
    <DataContext.Provider
      value={{ fooddata, cartitems, AddtocartHandler, AddItem, RemoveItem }}
    >
      <Routing />
    </DataContext.Provider>
  );
}

export default App;
