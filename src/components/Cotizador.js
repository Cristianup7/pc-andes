// src/components/Cotizador.js
import React, { useState } from 'react';
import { Container, Row, Col, Form, Table, Card } from 'react-bootstrap';

function Cotizador() {
    // Estados para cada input del formulario
    const [cpuPrice, setCpuPrice] = useState(150000);
    const [gpuPrice, setGpuPrice] = useState(300000);
    const [ramModules, setRamModules] = useState(2);
    const [ramPrice, setRamPrice] = useState(50000); // Precio por módulo
    const [discount, setDiscount] = useState(50000);
    // Estado para la garantía, aunque no afecta el cálculo según el doc
    const [warranty, setWarranty] = useState('');

    // --- CÁLCULOS DERIVADOS ---
    const subtotal = cpuPrice + gpuPrice + (ramPrice * ramModules);
    const iva = subtotal * 0.19;
    const total = subtotal + iva - discount;

    return (
        <Container id="demo" className="my-5 p-4" style={{ backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
            <h2 className="text-center mb-4">DEMO: Cotizador de Componentes</h2>
            <Row>
                {/* Columna de Inputs */}
                <Col md={6}>
                    <Card body>
                        <Form>
                            <Form.Group as={Row} className="mb-3">
                                <Form.Label column sm={5}>Precio CPU</Form.Label>
                                <Col sm={7}>
                                    <Form.Control type="number" value={cpuPrice} onChange={(e) => setCpuPrice(Number(e.target.value))} />
                                </Col>
                            </Form.Group>
                            <Form.Group as={Row} className="mb-3">
                                <Form.Label column sm={5}>Precio GPU</Form.Label>
                                <Col sm={7}>
                                    <Form.Control type="number" value={gpuPrice} onChange={(e) => setGpuPrice(Number(e.target.value))} />
                                </Col>
                            </Form.Group>
                            <Form.Group as={Row} className="mb-3">
                                <Form.Label column sm={5}>Precio RAM (por módulo)</Form.Label>
                                <Col sm={7}>
                                    <Form.Control type="number" value={ramPrice} onChange={(e) => setRamPrice(Number(e.target.value))} />
                                </Col>
                            </Form.Group>
                            <Form.Group as={Row} className="mb-3">
                                <Form.Label column sm={5}>Cantidad módulos RAM</Form.Label>
                                <Col sm={7}>
                                    <Form.Control type="number" value={ramModules} onChange={(e) => setRamModules(Number(e.target.value))} />
                                </Col>
                            </Form.Group>
                            <Form.Group as={Row} className="mb-3">
                                <Form.Label column sm={5}>Descuento</Form.Label>
                                <Col sm={7}>
                                    <Form.Control type="number" value={discount} onChange={(e) => setDiscount(Number(e.target.value))} />
                                </Col>
                            </Form.Group>
                            <Form.Group as={Row} className="mb-3">
                                <Form.Label column sm={5}>Garantía</Form.Label>
                                <Col sm={7}>
                                    <Form.Select value={warranty} onChange={(e) => setWarranty(e.target.value)}>
                                        <option value="">Seleccione garantía</option>
                                        <option value="1">1 año (estándar)</option>
                                        <option value="2">2 años (+5%)</option>
                                    </Form.Select>
                                </Col>
                            </Form.Group>
                        </Form>
                    </Card>
                </Col>

                {/* Columna de Resultados */}
                <Col md={6}>
                    <h4 className="text-center">Resultados</h4>
                    <Table striped bordered hover>
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Concepto</th>
                                <th>Valor</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>1</td>
                                <td>Subtotal</td>
                                <td>{subtotal.toLocaleString('es-CL', { style: 'currency', currency: 'CLP' })}</td>
                            </tr>
                            <tr>
                                <td>2</td>
                                <td>IVA (19%)</td>
                                <td>{iva.toLocaleString('es-CL', { style: 'currency', currency: 'CLP' })}</td>
                            </tr>
                            <tr>
                                <td>3</td>
                                <td>Descuento</td>
                                <td className="text-danger">-{discount.toLocaleString('es-CL', { style: 'currency', currency: 'CLP' })}</td>
                            </tr>
                            <tr className="fw-bold">
                                <td colSpan="2">Total</td>
                                <td>{total.toLocaleString('es-CL', { style: 'currency', currency: 'CLP' })}</td>
                            </tr>
                        </tbody>
                    </Table>
                </Col>
            </Row>
        </Container>
    );
}

export default Cotizador;