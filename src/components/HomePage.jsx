import NavMenu from './NavMenu';

const HomePage = () => {
	return (
		<main>
			<div className="home-container">
				<div id="home-salon-name">Shear Perfection</div>
				<div id="home-location">The Grove | St. Louis</div>
			</div>
			<div className="home-container">
				<NavMenu />
			</div>
		</main>
	);
};

export default HomePage;
