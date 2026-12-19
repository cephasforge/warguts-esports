import ContactButton from "../components/ContactButton";

function Events(){
    return (
        <div>
            <section class="hero hero-events" id="home">
                <div class="container hero-content">
                    <div class="hero-copy hero-pages">
                        <h1>EVENTS</h1>
                        <p class="hero-description">
                            We are an esports and fighting game community (FGC) organization hosting events across a wide variety of games.<br/>
                            From casual meetups to competitive tournaments, we create events for players of every skill level and help grow the local scene. <br/>
                            Our space is also available for private celebrations such as birthday parties, as well as music events and other special occasions.<br/><br/>
                            Interested in organizing an event with us, sponsoring a tournament, or collaborating on a project? Get in touch!
                        </p>

                        <ContactButton />                        
                    </div>
                </div>
            </section>

            <section class="section games-section" id="games">
                <div class="container about-layout">
                    <div class="about-copy">
                        <p class="lead">No events scheduled at the moment. Stay tuned!</p>
                    </div>
                </div>
            </section>
        </div>
    );   
}

export default Events;