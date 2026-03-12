import React from 'react'
import { Container } from 'react-bootstrap'
import { Nav } from 'react-bootstrap'
import { Navbar } from 'react-bootstrap'
import { Link } from 'react-router-dom'

function Header({insideLanding}) {
  return (
    <div>
      <Navbar data-bs-theme="light" className='fixed-top' style={{ backgroundColor: "#024731" }}>
        <Container>
          <Navbar.Brand href="#home" className='fs-1 fw-bold text-white headingf'><Link to={'/'}
           style={{ textDecoration: 'none', color: 'white' }}><i class="fa-solid fa-leaf fs-2" ></i> <span style={{color:"yellowgreen"}}>GREEN </span><span className='text-warning'>BIN</span></Link></Navbar.Brand>
          {insideLanding &&<Nav>
            <Nav.Link href="#home"  className='fs-5 fw-semibold text-white ps-5'>Home</Nav.Link>
            <Nav.Link href="#awareness" className='fs-5 fw-semibold text-white ps-5'>Awareness</Nav.Link>         
            <Nav.Link href="#services" className='fs-5 fw-semibold text-white ps-5'>Services</Nav.Link>
            <Nav.Link href="#about" className='fs-5 fw-semibold text-white ps-5'>About Us</Nav.Link>
          </Nav>}
        </Container>
      </Navbar>
    </div>
  )
}
export default Header