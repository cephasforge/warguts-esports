import ContactButton from "../components/ContactButton";

function Esports(){
    return (
        <div>
            <section className="hero hero-esports" id="home">
                <div className="container hero-content">
                    <div className="hero-copy hero-pages">
                        <h1>ESPORTS</h1>
                        <p className="hero-description">
                            Want to try your hand at competitive gaming or test yourself against the best? <br/>
                            Warguts is the place for it. With our high-quality equipment, you'll be ready to take on top players and sharpen your skills in the game of your choice. <br/><br/>
                        </p>

                        <p className="hero-description">
                            Our gear includes gaming PCs, PlayStation 5, Xbox One, <br/> Nintendo Switch 1 & 2, and full streaming setups. <br/>
                            Available for equipment rental, tournament hosting, or stream setup. <br/>
                        </p>
                            
                        <p className="hero-description">Get in touch to learn more!</p>

                        <ContactButton />
                        
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Esports;