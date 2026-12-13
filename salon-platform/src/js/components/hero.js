import heroImage from '../../assets/images/hero-salon.jpg';

export function renderHero() {
    return `
        <section class="hero" id="home" aria-labelledby="hero-title">

            <img
                class="hero-image"
                src="${heroImage}"
                alt=""
                aria-hidden="true"
                fetchpriority="high"
                decoding="async"
            >

            <div class="container hero-container">

                <div class="hero-content">

                    <p class="hero-eyebrow">
                        BEAUTY & WELLNESS
                    </p>

                    <h1 class="hero-title" id="hero-title">
                        Discover Your Natural Beauty
                    </h1>

                    <p class="hero-description">
                        Experience exceptional beauty services
                        tailored to your unique style and personality.
                    </p>

                    <div class="hero-actions">

                        <a href="#booking" class="btn btn-primary">
                            Book Appointment
                        </a>

                        <a href="#services" class="hero-secondary-link">
                            Explore Our Services
                        </a>

                    </div>

                </div>

            </div>

        </section>
    `;
}
