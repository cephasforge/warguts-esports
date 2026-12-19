import ContactButton from "../components/ContactButton";

const games = [
  { id: "sf6", image: "games/sf6.jpg", title: <>STREET FIGHTER 6</> },
  { id: "cotw", image: "games/cotw.jpg", title: <>Fatal Fury <br />CITY OF THE WOLVES</> },
  { id: "ggst", image: "games/ggst.jpg", title: <>GUILTY GEAR <br />STRIVE</> },
  { id: "t8", image: "games/t8.jpg", title: <>TEKKEN 8</> },
  { id: "sc6", image: "games/sc6.jpg", title: <>SOULS CALIBUR 6</> },
  { id: "doa5", image: "games/doa5.jpg", title: <>DEAD OR ALIVE 5</> },
  { id: "mtfs", image: "games/mtfs.jpg", title: <>MARVEL TOKON <br />FIGHTING SOULS</> },
  { id: "2xko", image: "games/2xko.jpg", title: <>2XKO</> },
  { id: "altfg", image: "games/altfg.jpg", title: <>AVATAR LEGENDS <br />THE FIGHTING GAME</> },
];

function Fgc(){
    return (
        <div>
            <section className="hero hero-fgc" id="home">
                <div className="container hero-content">
                    <div className="hero-copy hero-pages">
                        <h1>FIGHTING GAME COMMUNITY</h1>
                        <p className="hero-description">
                            Are you new to fighting games, or a seasoned veteran? <br/>
                            Come meet your local FGC community at Warguts! <br/><br/>
                            
                            Whether you want to learn the basics, sharpen your skills, or test yourself against tough opponents, everyone is welcome. <br/>
                            Improve your game, share tips, and make plenty of friends along the way.<br/>
                        </p>

                        <p className="hero-description">Interested in organizing an event with us, sponsoring a tournament, or collaborating on a project? Get in touch!</p>
                        
                        <ContactButton />
                    </div>
                </div>
            </section>

            <section className="section games-section" id="games">
                <div className="container about-layout">
                    <div className="about-copy">
                        <p className="lead">Saturday Casuals</p>
                        <p>Every Saturday, join your local community for our free weekly meetup and share your passion for fighting games with fellow enthusiasts. Open from 1 PM to 11 PM.</p>
                    </div>

                    <div className="about-copy">
                        <p className="lead">Our main games</p>
                        <p>This is a non-exhaustive list of the fighting games played at Warguts. We can't list every single game played at our venue, but this gives you a good idea.</p>
                    </div>
                </div>

                <div className="container about-layout">

                </div>

                <div className="container pillars" style={{ textAlign: "center"}}>
                     {games.map((game) => (
                        <article
                            key={game.id}
                            className="pillar-card"
                            style={{
                                backgroundImage: `linear-gradient(rgba(17, 29, 43, 0.5), rgba(17, 29, 43, 0.5)), url(${game.image})`,
                                backgroundSize: "cover",
                                backgroundRepeat: "no-repeat",
                            }}
                            >
                            <h3>{game.title}</h3>
                        </article>
                    ))}
                </div>
            </section>
        </div>
    );
}

export default Fgc;