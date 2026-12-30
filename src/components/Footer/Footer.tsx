import './Footer.css'

export default function Footer() {
    return (
        <footer className="footer-container">
            <div className="footer-info">
                <div className="footer-logo">
                    <a href="/explorar">Solidarity Bank</a>
                </div>

                {/* <p className="footer-copyright">
                    © 2026 Solidarity Equipment Bank.
                    Built for community impact.
                </p> */}
            </div>

            <nav className="footer-nav">
                <ul className="footer-list">
                    <li>
                        <a href="/sobre">Sobre nós</a>
                    </li>
                    <li>
                        <a href="/contato">Contato</a>
                    </li>
                    <li>
                        <a href="/privacidade">Política de privacidade</a>
                    </li>
                </ul>
            </nav>
        </footer>
    )
}