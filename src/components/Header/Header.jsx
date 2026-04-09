import styles from './Header.module.css';
import { Link } from 'react-router-dom';
import { useTheme } from '../../ThemeContext';

function Header() {
    const { theme, toggleTheme } = useTheme();

    return (
        <header className={styles.headerContainer}>
            <div className={styles.logo}>
                <h1>My Blog</h1>
            </div>

            <nav>
                <ul className={styles.navList}>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/post/1">Individual Post</Link></li>
                    <li><Link to="/contact">Contact</Link></li>
                    <li>
                        <button onClick={toggleTheme}>
                            {theme === 'light' ? 'Switch to Dark' : 'Switch to Light'}
                        </button>
                    </li>
                </ul>
            </nav>
        </header>
    );
}

export default Header;