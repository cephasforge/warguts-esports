function Home(){
    return (
        <div>
            <section className="hero hero-home" id="home">
                <div className="container hero-content-home">
                    <div className="hero-copy">
                        <h1>OKLAHOMA'S PREMIUM<br/><span>ESPORT ORGANIZATION</span></h1>
                        <p className="hero-description-home">FGC & Esports venue located in Tulsa, OK <br/>We run tournaments for Street Fighter 6, Tekken 8, 2XKO, Marvel Tokon, Fatal Fury: City of The Wolve and many more games</p>
                        
                        <div className="hero-actions">
                            <a className="button button-primary" href="#games">Explore Warguts</a>
                        </div>
                    </div>
                </div>
            </section>

            <section className="ticker" aria-label="Warguts values">
                <div className="ticker-track">
                    <span>BUILT BY GAMERS FOR GAMERS</span>
                    <b>✳</b>
                    <span>DRIVEN BY PASSION</span>
                    <b>✳</b>
                    <span>BUILT BY GAMERS FOR GAMERS</span>
                    <b>✳</b>
                </div>
            </section>

            <section className="section games-section" id="games">
                <div className="container about-layout">
                    <div className="section-heading">
                        <h2>BUILT BY GAMERS<br/><span>FOR THE GAMERS</span></h2>
                    </div>
                </div>

                <div className="container pillars">
                    <article className="pillar-card">
                        <h3>ESPORT</h3>
                        <p><b>✳</b> Esport Tournaments, Host and Organization</p>
                        <p><b>✳</b> Equipment Rental (PCs, Consoles, Monitors ect)</p>
                    </article>
                
                    <article className="pillar-card">
                        <h3>EVENTS</h3>
                        <p><b>✳</b> Birthday Parties</p>
                        <p><b>✳</b> Music Shows</p>
                    </article>
                
                    <article className="pillar-card">
                        <h3>Merchandising</h3>
                        <p><b>✳</b> Video Games and Pop Cultures Figurine</p>
                        <p><b>✳</b> Manga and Comics</p>
                    </article>
                </div>
            </section>

            <section className="section about-section" id="about">
                <div className="container about-layout">
                    <div className="section-heading">
                        <h2>WE ARE A COMMUNITY<br/><span>DRIVEN BY PASSION </span></h2>
                    </div>
                    
                    <div className="about-copy">
                        <p className="lead">Warguts brings players together to make esports more accessible, fun, and connected.</p>
                        <p>We are an esports and fighting game community (FGC) organization hosting events across a wide variety of games.</p>
                        <p>From casual meetups to competitive tournaments, we create events for players of every skill level and help grow the local scene.</p>
                    </div>
                </div>

                <div className="container pillars">
                    <article className="pillar-card">
                        <h3>PLAY</h3>
                        <p>Discover games, sharpen your skills, and enjoy the competition.</p>
                    </article>
                
                    <article className="pillar-card">
                        <h3>CONNECT</h3>
                        <p>Meet players, build teams, and grow a community that supports you.</p>
                    </article>
                
                    <article className="pillar-card">
                        <h3>COMPETE</h3>
                        <p>Take on new challenges and make every match count.</p>
                    </article>
                </div>

                <div className="container about-layout" style={{ paddingTop: "2%" }}>     
                    <div className="section-heading">
                        <iframe 
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d402.8912155643474!2d-96.00905120612907!3d36.11469719960979!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x87b6eb691c9efea7%3A0xf84eb6fe7f6fb8fd!2sWarguts%20Esports!5e0!3m2!1sen!2sus!4v1797043837359!5m2!1sen!2sus" 
                            width="80%" 
                            height="300px" 
                            style={{border:0}} 
                            allowfullscreen 
                            loading="lazy" 
                            referrerpolicy="strict-origin-when-cross-origin"
                            title="Warguts Esports Map"
                        ></iframe>
                    </div>
                    
                    <div className="about-copy">
                        <p className="lead">Our schedule</p>
                        <table id="schedule" className="table-schedule">
                            <thead>
                                <tr>
                                    <td>Day</td>
                                    <td>Hours</td>
                                </tr>
                            </thead>

                            <tbody>
                                <tr>
                                    <td>Monday</td>
                                    <td>Closed</td>
                                </tr>

                                <tr>
                                    <td>Tuesday</td>
                                    <td>Closed</td>
                                </tr>

                                <tr>
                                    <td>Wednesday</td>
                                    <td>Closed</td>
                                </tr>

                                <tr>
                                    <td>Thursday</td>
                                    <td>1PM - 9PM</td>
                                </tr>

                                <tr>
                                    <td>Friday</td>
                                    <td>1PM - 11PM</td>
                                </tr>

                                <tr>
                                    <td>Saturday</td>
                                    <td>1PM - 11PM</td>
                                </tr>

                                <tr>
                                    <td>Sunday</td>
                                    <td>Closed</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>


        </div>
    );
}

export default Home;