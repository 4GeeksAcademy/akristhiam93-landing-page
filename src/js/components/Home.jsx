import React from "react";

//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";
import Navbar from "./Navbar";
import Jumbotron from "./Jumbotron";
import Cards from "./Cards";
import Footer from "./Footer";

//create your first component
const Home = () => {
	return (
		<>
		
		<Navbar />
		<div className="container">
		<Jumbotron />
		<div className="container d-flex">
		<Cards /><Cards /><Cards /><Cards />

		</div>
		</div>
		<Footer />
            
		
		</>
	);
};

export default Home;