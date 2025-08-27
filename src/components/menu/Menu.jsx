import React from 'react'
import { Button, Container, Nav, Navbar } from 'react-bootstrap'
import one from "../../assets/aeropage.png"
import "./menu.css"
import { IoMenu } from "react-icons/io5";

const Menu = () => {
  return (
    <div >
             <Navbar expand="lg" className='menu_bg'>
      <Container>
        <Navbar.Brand href="#home"><img src={one} alt="" /></Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" className='icon'><IoMenu className='menu_icon'/></Navbar.Toggle>
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="mx-auto ami">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#link">About</Nav.Link>
            <Nav.Link href="#link">Service</Nav.Link>
            <Nav.Link href="#link">Contact</Nav.Link>
            
          </Nav>
           <div className='contact'>
          <Button >Download</Button>
         </div>
        </Navbar.Collapse>
         
      </Container>
    </Navbar>

    </div>
  )
}

export default Menu