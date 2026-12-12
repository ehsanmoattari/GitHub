export function renderHeader() {
    return `
        <header class="site-header">
            <div class="container header-container">

                <a class="site-logo" href="/" aria-label="Salon Platform Home">
                    Salon Platform
                </a>

                <nav
                    class="main-navigation"
                    id="main-navigation"
                    aria-label="Main navigation"
                >
                    <ul class="nav-list">
                        <li><a href="#home">Home</a></li>
                        <li><a href="#services">Services</a></li>
                        <li><a href="#about">About</a></li>
                        <li><a href="#team">Team</a></li>
                        <li><a href="#contact">Contact</a></li>
                    </ul>
                </nav>

                <a class="btn btn-primary header-cta" href="#booking">
                    Book Appointment
                </a>

                <button
                    class="menu-toggle"
                    type="button"
                    aria-label="Open navigation menu"
                    aria-expanded="false"
                    aria-controls="main-navigation"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

            </div>
        </header>
    `;
}
