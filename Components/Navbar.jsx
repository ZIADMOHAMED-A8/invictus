import { useState } from 'react'
import styles from './Navbar.module.css'

export default function Navbar(){
    const [isOpen, setIsOpen] = useState(false)

    return (
        <>
        <nav role="navigation" aria-label="Main navigation" className={styles.navbar}>
            <button 
                className={styles.burger} 
                aria-label="Toggle menu" 
                aria-expanded={isOpen} 
                onClick={() => setIsOpen(!isOpen)}
            >
                ☰
            </button>
            <ul className={`${styles.nav_list} ${isOpen ? styles.show : ''}`}>
                <li><a href="#home" onClick={() => setIsOpen(false)}>Home</a></li>
                <li><a href="#about" onClick={() => setIsOpen(false)}>About</a></li>
                <li><a href="#services" onClick={() => setIsOpen(false)}>Services</a></li>
                <li><a href="#contact" onClick={() => setIsOpen(false)}>Contact</a></li>
            </ul>
        </nav>

        {isOpen && <div className={styles.overlay} onClick={() => setIsOpen(false)}></div>}
        </>
    )
}
