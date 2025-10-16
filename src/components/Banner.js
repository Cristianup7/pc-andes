// src/components/Banner.js
import React from 'react';
import { Container, Row, Col, Image } from 'react-bootstrap';

function Banner() {
    // Asegúrate de tener una imagen en public/img/banner.jpg o similar
    return (
        <Container fluid className="p-0">
            <Row>
                <Col lg={12}>
                    <Image src="/img/banner-tecnologia.jpg" fluid />
                </Col>
            </Row>
        </Container>
    );
}

export default Banner;