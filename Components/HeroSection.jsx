import styles from './HeroSection.module.css'
export default function HeroSection(){
    return (
        
            <section className={styles.hero} role="banner">
        <div className={styles.hero_content}>
            <h1>Welcome to Invictus International Consulting, LLC.</h1>
            <p>Build amazing experiences with modern web technologies. Fast, responsive, and accessible by design.</p>
        </div>
        <div className={styles.hero_image} role="img" aria-label="Platform showcase image">
            <img src="Picture1.png" />
        </div>
    </section>
        
    )
}