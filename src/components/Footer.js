import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXTwitter, faYoutube, faFacebook, faInstagram } from '@fortawesome/free-brands-svg-icons';

function Footer() {
    const whatsappMessage = "Me contacto via web y necesito ayuda";
    const whatsappLink = `https://wa.me/+56939421876?text=${encodeURIComponent(whatsappMessage)}`; // Reemplaza con un número real

    return (
        <footer className="bg-dark text-white mt-5 p-4 text-center">
            <Container>
                <Row>
                    {/* Sedes */}
                    <Col md={4}>
                        <h5>Nuestras Sedes</h5>
                        <ul className="list-unstyled">
                            <li>Temuco: Av. Alemania 0987</li>
                            <li>Santiago: Av. Providencia 2024</li>
                            <li>Concepción: Barros Arana 567</li>
                        </ul>
                    </Col>
                    {/* Contacto */}
                    <Col md={4}>
                        <h5>Contacto</h5>
                        <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn btn-success">
                            Contactar por WhatsApp
                        </a>
                    </Col>
                    {/* Redes Sociales */}
                    <Col md={4}>
                        <h5>Síguenos</h5>
                        <a href="https://x.com" className="text-white me-3"><FontAwesomeIcon icon={faXTwitter} size="2x" /></a>
                        <a href="https://youtube.com" className="text-white me-3"><FontAwesomeIcon icon={faYoutube} size="2x" /></a>
                        <a href="https://facebook.com" className="text-white me-3"><FontAwesomeIcon icon={faFacebook} size="2x" /></a>
                        <a href="https://instagram.com" className="text-white"><FontAwesomeIcon icon={faInstagram} size="2x" /></a>
                    </Col>
                </Row>
                <Row className="mt-3">
                    <Col>
                        <p>&copy; {new Date().getFullYear()} PC Andes. Todos los derechos reservados.</p>
                    </Col>
                </Row>
            </Container>
        </footer>
    );
}

export default Footer;