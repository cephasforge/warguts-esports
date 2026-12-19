function Contact(){
    return (
        <div>
            <section className="hero hero-contact" id="home">
                <div className="container hero-content">
                    <div className="hero-copy hero-pages">
                        <h1>CONTACT</h1>
                        <p className="hero-description"><br/><br/>
                            Warguts Esports <br/>
                            3322 Southwest Blvd<br/>
                            Tulsa, OK 74107<br/>
                            warguts@gmail.com<br/>                            
                            (918) 361-7471
                            
                            <br/><br/>
                            Want to organize an event, learn more about one, or get to know us? Send us a message using the form below and we'll get back to you as soon as possible.
                        </p>
                    </div>
                </div>
            </section>

            <section className="section about-section" id="about">

                <div id="contact-form" className="container">
                    <form action="" className="p-3">
                        <div className="contact-row">
                            <label for="name" className="form-label">Name</label>
                            <input type="text" name="name" id="name" className="form-control/"/>
                        </div>

                        <div className="contact-row">
                            <label for="phone" className="form-label">Phone Number</label>
                            <input type="text" inputmode="numeric" pattern="\d*" name="phone" id="phone" className="form-control"/>
                        </div>

                        <div className="contact-row">
                            <label for="email" className="form-label">Email</label>
                            <input type="text" name="email" id="email" className="form-control"/>
                        </div>

                        <div className="contact-row">
                            <label for="subject" className="form-label">Subject</label>
                            <input type="text" name="subject" id="subject" className="form-control"/>
                        </div>

                        <div className="contact-row">
                            <label for="message" className="form-label">Message</label>
                            <textarea name="message" id="message" className="form-control"></textarea>
                        </div>

                        <div className="container contact-row" style={{ display: "flex", justifyContent: "center" }}>
                            <button type="submit" id="submit-contact" className="button button-primary">SUBMIT</button>
                        </div>
                    </form>
                </div>
            </section>
        </div>
    );
}

export default Contact;