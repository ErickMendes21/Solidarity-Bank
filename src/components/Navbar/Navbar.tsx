import { useState } from 'react'
import { useIsMobile } from '../../hooks/useIsMobile'
import Button from '../uiKit/Button/Button'
import Grid from '../uiKit/Grid'
import { FaSearch } from 'react-icons/fa'
import { CgProfile } from 'react-icons/cg'
import { FaTimes } from "react-icons/fa"
import { FaBars } from "react-icons/fa"
import { Link } from 'react-router-dom'
import './Navbar.css'

export default function Navbar() {
    const isMobile = useIsMobile()
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <div>
            {isMobile ? (
                <>
                    <Grid
                        className='navbar navbar_mobile'
                        justifyContent="space-between"
                        alignItems="center"
                    >
                        <Link to="/explorar" className='navbar_logo'>
                            Banco Solidário
                        </Link>

                        <button
                            className='navbar_menu-button'
                            onClick={() => setMenuOpen(!menuOpen)}
                        >
                            {menuOpen ? <FaTimes /> : <FaBars />}
                        </button>
                    </Grid>

                    {menuOpen && (
                        <div className='navbar_mobile-menu'>
                            <ul className='navbar_mobile-links'>
                                <li>
                                    <Link to="/explorar"
                                        onClick={() => setMenuOpen(false)}>
                                        Explorar
                                    </Link>
                                </li>

                                <li>
                                    <Link to="/como-funciona"
                                        onClick={() => setMenuOpen(false)}>
                                        Como funciona
                                    </Link>
                                </li>

                                <li>
                                    <Link to="/impacto"
                                        onClick={() => setMenuOpen(false)}>
                                        Impacto
                                    </Link>
                                </li>
                            </ul>

                            <div className='navbar_mobile-actions'>
                                <Button
                                    className='donate_button'
                                    children='Doar'
                                />

                                <div className='navbar_search-mobile'>
                                    <input
                                        type='text'
                                        placeholder='Buscar'
                                    />
                                    <FaSearch className='navbar_search-icon' />
                                </div>

                                <CgProfile className='navbar_profile' />
                            </div>
                        </div>
                    )}

                    <div className="divider"></div>
                </>
            ) : 
                <>
                    <Grid
                        className='navbar'
                        justifyContent="space-between"
                        alignItems="center"
                    >
                        <Link to="/explorar" className='navbar_logo'>
                            Banco Solidário
                        </Link>

                        <div className="navbar_center">
                            <ul className='navbar_links'>
                                <li>
                                    <Link to="/explorar">Explorar</Link>
                                </li>
                                <li>
                                    <Link to="/como-funciona">Como funciona</Link>
                                </li>
                                <li>
                                    <Link to="/impacto">Impacto</Link>
                                </li>
                            </ul>

                            <div className='navbar_actions'>
                                <Button className='donate_button' children='Doar' />

                                <div className='navbar_search'>
                                    <input
                                        type='text'
                                        placeholder='Buscar'
                                    />
                                    <FaSearch className='navbar_search-icon' />
                                </div>
                            </div>
                        </div>

                        <CgProfile className='navbar_profile' />
                    </Grid>
                    <div className="divider"></div>
                </>
            }
        </div>
    )
}