import React from 'react'
import swiggy from"../images/swiggy.webp";
import zomato from"../images/zomato.webp";
import kfc from"../images/kfc_png.webp";
const Home = () => {
  return (
    <div className="Home">
      <div className="left">
        <span className="title">TASTE THE BEST KFC CHICKEN.</span>
        <p>
        Kentucky Fried Chicken (KFC), founded by Harland Sanders in 1930, is a globally recognized fast-food chain famous for its signature fried chicken, seasoned with a secret blend of 11 herbs and spices created by Sanders himself. 
        The company began with a roadside restaurant in Corbin, Kentucky during the Great Depression, and it officially launched its franchising model in 1952, marking the start of rapid expansion across the United States.
        KFC’s strong brand identity—highlighted by the image of Colonel Sanders and the slogan “Finger Lickin’ Good”—has played a key role in its worldwide popularity. 
        Today, KFC remains a major force in the fast-food industry, known for its consistent taste, unique recipe, and widespread customer appeal.
 
        </p>
        <div className="btns">
          <button className="btn1">ORDER NOW</button>
          <button className="btn2">KFC CHICKEN</button>
        </div>
        <div className="social">
          <span className="social-1">Also Available On</span>
          <div className="social-icons">
            <img src={swiggy} alt=""/>
            <img src={zomato} alt=""/>
            </div>


        </div>
        </div> 
        <div className="right">
          <img src={kfc} alt=""/>
        </div>


    </div>
  )
}

export default Home