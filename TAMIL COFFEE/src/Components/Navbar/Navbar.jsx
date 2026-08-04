import React from 'react';
import './Navbar.css'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Logo from '../../assets/logo-favicon.png'

function BasicExample() {

    return (
        <div className="body">
            <Navbar expand="lg" className="container" style={{ padding: "5px", borderRadius: "5px" }}>
                <Container>
                    <Navbar.Brand className='logo' href="#home"><div><img src={Logo} alt="" style={{ width: "60px" }} /></div>
                        <div className='logo-text'>
                            <h3>TAMIL NADU-BASED<span>COFFEE CO.</span></h3>
                        </div>
                    </Navbar.Brand>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="me-auto">
                            <Nav.Link href="#home" style={{ color: " #89827C", fontSize: "13px", fontWeight: "500" }}>HOME</Nav.Link>
                            <Nav.Link href="#link" style={{ color: " #89827C", fontSize: "13px", fontWeight: "500" }}>SHOP</Nav.Link>
                            <Nav.Link href="#link" style={{ color: " #89827C", fontSize: "13px", fontWeight: "500" }}>OUR STORY</Nav.Link>
                            <Nav.Link href="#link" style={{ color: " #89827C", fontSize: "13px", fontWeight: "500" }}>BLOG</Nav.Link>
                            <Nav.Link href="#link" style={{ color: " #89827C", fontSize: "13px", fontWeight: "500" }}>CONTACT</Nav.Link>

                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
        </div>
    )
}

export default BasicExample;