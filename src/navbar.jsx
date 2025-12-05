import React from "react";
import { Navbar, Nav, NavDropdown, Container } from "react-bootstrap";
import "./navbar.css";

function NGO_Navbar() {
    const [expanded, setExpanded] = React.useState(false);

    return (
        <Navbar
            expand="lg"
            expanded={expanded}
            className="custom-navbar"
            sticky="top"
        >
            <Container>

                <Navbar.Brand href="#" className="logo">NGO</Navbar.Brand>

                {/* Toggle Button */}
                <Navbar.Toggle
                    aria-controls="basic-navbar-nav"
                    onClick={() => setExpanded(expanded ? false : true)}
                />

                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto">

                        <Nav.Link
                            href="#home"
                            onClick={() => setExpanded(false)}
                        >
                            Home
                        </Nav.Link>

                        <NavDropdown
                            title="Who We Are"
                            id="who-we-are"
                        >
                            <NavDropdown.Item
                                href="#mission"
                                onClick={() => setExpanded(false)}
                            >
                                Our Mission
                            </NavDropdown.Item>

                            <NavDropdown.Item
                                href="#vision"
                                onClick={() => setExpanded(false)}
                            >
                                Our Vision
                            </NavDropdown.Item>

                            <NavDropdown.Item
                                href="#impact"
                                onClick={() => setExpanded(false)}
                            >
                                Our Impact
                            </NavDropdown.Item>
                        </NavDropdown>

                        <NavDropdown title="What We Do" id="what-we-do">
                            <NavDropdown.Item
                                href="#about-children"
                                onClick={() => setExpanded(false)}
                            >
                                About Children
                            </NavDropdown.Item>

                            <NavDropdown.Item
                                href="#stories"
                                onClick={() => setExpanded(false)}
                            >
                                Stories of Impact
                            </NavDropdown.Item>

                            <NavDropdown.Item
                                href="#footer"
                                onClick={() => setExpanded(false)}
                            >
                                About Us
                            </NavDropdown.Item>
                        </NavDropdown>

                        <Nav.Link
                            href="#donate"
                            className="donate-btn"
                            onClick={() => setExpanded(false)}
                        >
                            Donate
                        </Nav.Link>

                    </Nav>
                </Navbar.Collapse>

            </Container>
        </Navbar>
    );
}

export default NGO_Navbar;
