// src/components/Informacion.js
import React from 'react';
import { Container, Row, Col, Image, Card } from 'react-bootstrap';

function Informacion() {
    return (
        <Container id="caracteristicas" className="my-5">
            <Row className="align-items-center">
                <Col lg={6}>
                    {/* Reemplaza con una imagen descriptiva de la empresa */}
                    <Image src="/img/empresa.jpg" rounded fluid />
                </Col>
                <Col lg={6}>
                    <h2>Misión y Visión de PC Andes</h2>
                    <p>
                        <strong>Misión:</strong> Ofrecer asesoría tecnológica y productos de calidad a precios competitivos para entusiastas y profesionales de la computación en Chile.
                    </p>
                    <p>
                        <strong>Visión:</strong> Ser la tienda líder en línea de componentes de PC, reconocida por nuestra excelencia en el servicio al cliente y nuestro compromiso con la comunidad gamer y tecnológica.
                    </p>
                </Col>
            </Row>

            <Row className="mt-5">
                <h3 className="text-center mb-4">Principales Productos</h3>
                {/* Card de Procesadores */}
                <Col md={4}>
                    <Card>
                        <Card.Img variant="top" src="/img/procesador.jpg" />
                        <Card.Body>
                            <Card.Title>Procesadores (CPU)</Card.Title>
                            <Card.Text>
                                El cerebro de tu computador. Potencia y rendimiento para tus tareas y juegos más exigentes.
                            </Card.Text>
                        </Card.Body>
                    </Card>
                </Col>
                {/* Card de Memorias RAM */}
                <Col md={4}>
                    <Card>
                        <Card.Img variant="top" src="/img/ram.jpg" />
                        <Card.Body>
                            <Card.Title>Memorias RAM</Card.Title>
                            <Card.Text>
                                Velocidad y capacidad para multitarea sin interrupciones. Esenciales para un rendimiento fluido.
                            </Card.Text>
                        </Card.Body>
                    </Card>
                </Col>
                {/* Card de Discos SSD NVMe */}
                <Col md={4}>
                    <Card>
                        <Card.Img variant="top" src="/img/ssd.jpg" />
                        <Card.Body>
                            <Card.Title>Discos SSD NVMe M.2</Card.Title>
                            <Card.Text>
                                Arranque y tiempos de carga ultra rápidos para tu sistema operativo y aplicaciones.
                            </Card.Text>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
            <Row className="text-center mt-4">
                <Col>
                    <a href="/Catalogo-pc.pdf" download className="btn btn-primary">Descargar Catálogo de Ofertas</a>
                </Col>
            </Row>
        </Container>
    );
}

export default Informacion;