<script>
    let isMobile = $state(window.innerWidth <= 768);
    window.addEventListener('resize', () => isMobile = window.innerWidth <= 768);
</script>

<div class="app-root">
    <header>
        <div class="logo">SAKTHI'S</div>
        <slot name="menu" />
    </header>

    <section class="hero {isMobile ? 'hero-mobile' : ''}">
        <picture>
            <source media="(max-width: 600px)" srcset="image_phone.jpg" />
            <source media="(max-width: 1024px)" srcset="image_tablet.jpg" />
            <img src="/hero.jpeg" alt="Hero" />
        </picture>
        <div class="hero-content">
            <h1>About Me</h1>
            <h2 class="tagline">The soul behind the art.</h2>
        </div>
    </section>

    <main class="about">
        <div class="about-grid">
            <div class="portrait">
                <img src="sakthi.jpg" alt="Kathirvel Sakthi" />
            </div>
            <div class="bio">
                <h2>Hello, I'm Sakthi,</h2>
                <p>
                    a self-taught artist who pursued art education
                    at Artline Academy School of Art, Kelambakkam, India, under the
                    guidance of my mentor, Mr. L. Jaya Kumar, M.F.A., an
                    accomplished artist who greatly inspired my creative
                    journey.
                </p>
                <p>
                    I specialize in acrylic painting and began creating
                    commissioned artworks in 2018. Along with acrylic paintings,
                    I also create miniature paintings, potrait drawings, and
                    custom-made artworks tailored to personal stories and
                    memories.
                </p>
                <p>
                    Teaching has always been close to my heart. I truly
                    understand the importance and impact a mentor can have in
                    shaping an artist's journey. My mentors transformed both my
                    life and my perspective as an artist, and through teaching,
                    I hope to pass on the same inspiration and encouragement to
                    young creative minds.
                </p>
                <p>
                    To me, art is much more than what we simply see. It is the
                    journey of a free soul, bringing imagination to life,
                    embracing emotions, and finding beauty in nature and the
                    world around us.
                </p>
                <p>
                    "Take time to do what makes your soul happy." - Jeremy
                    McGilvrey
                </p>
                <div class="details">
                    <div class="detail-item">
                        <span class="label">MEDIUM</span>
                        <span class="value"
                            >Digital, acrylic, oil pastels, charcoals, and
                            colored pencil</span
                        >
                    </div>
                    <div class="detail-item">
                        <span class="label">AVAILABLE FOR</span>
                        <span class="value"
                            >Custom paintings and personal potrait commissions
                            are also avalible.</span
                        >
                    </div>
                </div>
            </div>
        </div>
    </main>
    <slot name="logo" />
</div>

<style>

    /* Global Reset */
    :global(html) {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
        overflow-x: hidden;
    }
    :global(*) {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
        outline: none;
    }
    :global(body) {
        font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
        background-color: #ffffff;
        width: 100%;
        min-height: 100vh;
        overflow-x: hidden;
        -webkit-font-smoothing: antialiased;
    }
    :global(#root),
    :global(#app) {
        width: 100%;
        min-height: 100vh;
        overflow-x: hidden;
    }
    :global(.app-root) {
        width: 100%;
        min-height: 100vh;
        overflow-x: hidden;
        position: relative;
    }

    header {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 1rem 2rem;
        z-index: 300;
        max-width: 100%;
        overflow: hidden;
    }

    .logo {
        margin: 0;
        flex-shrink: 1;
        min-width: 0;
        color: white;
    }

    /* Hero */
    .hero {
        position: relative;
        width: 100%;
        aspect-ratio: 3181 / 1253;
        background-color: #f0f0f0;
    }

    .hero-mobile {
      aspect-ratio: 8 / 16;
      min-height: 100svh;
    }

    .hero picture {
        position: absolute;
        inset: 0;
    }

    .hero picture img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center top;
    }

    picture::after {
        content: "";
        position: absolute;
        inset: 0;
        background: rgba(0, 0, 0, 0.45);
        z-index: 1;
    }

    /* Hero Content */
    .hero-content {
        
        position: relative;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: flex-start;
        height: 100%;
        padding-left: 5%;
        color: white;
        text-align: left;
        z-index: 2;
    }

    .hero-content h1 {
        font-family: "Ramaraja", serif;
        font-weight: 400;
        font-style: normal;
    }

    .tagline {
        font-family: "Tangerine", cursive;
        font-weight: 700;
        font-style: normal;

        font-size: 1.5vw;
        letter-spacing: 2.5px;
    }

    .hero-content h1 {
        font-size: clamp(2rem, 6vw, 4rem);
        letter-spacing: 1rem;
        text-transform: uppercase;
        font-weight: 300;
        margin-bottom: 0.5rem;
    }

    /* About Section */
    .about {
        padding: 10vh 4%;
    }

    .about-grid {
        display: grid;
        grid-template-columns: 1fr 1.6fr;
        gap: 6%;
        align-items: start;
        max-width: 1200px;
        margin: 0 auto;
    }

    .portrait img {
        width: 100%;
        display: block;
        filter: brightness(110%);
        box-shadow: 5px 5px 10px rgba(0, 0, 0, 0.5);
        border-radius: 10px;
        transition: transform 0.3s ease-in-out;
    }

    .portrait img:hover {
        transform: scale(1.05) rotate(-10deg);
    }

    .bio h2 {
        font-size: clamp(1.6rem, 3vw, 2.4rem);
        font-weight: 300;
        letter-spacing: 0.3rem;
        text-transform: uppercase;
        margin-bottom: 2rem;
        color: #111;
    }

    .bio p {
        font-size: clamp(0.9rem, 1.2vw, 1.05rem);
        line-height: 1.9;
        color: #444;
        margin-bottom: 1.4rem;
        letter-spacing: 0.02em;
    }

    .details {
        margin-top: 3rem;
        display: flex;
        flex-direction: column;
        gap: 1.2rem;
        border-top: 1px solid #e0e0e0;
        padding-top: 2rem;
    }

    .detail-item {
        display: flex;
        gap: 2rem;
        align-items: baseline;
    }

    .label {
        font-size: 0.7rem;
        letter-spacing: 0.2em;
        color: #999;
        text-transform: uppercase;
        min-width: 120px;
        flex-shrink: 0;
    }

    .value {
        font-size: 0.95rem;
        color: #333;
        letter-spacing: 0.05em;
    }

    @media (max-width: 768px) {
        .about-grid {
            grid-template-columns: 1fr;
        }

        .portrait img {
            max-width: 60%;
            margin: 0 auto;
        }

        .tagline {
          font-size: 7vw;
        }
    }
</style>
