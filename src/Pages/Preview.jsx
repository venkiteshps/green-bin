import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Row, Col, Card, ListGroup, Badge, Stack, Button } from 'react-bootstrap';
import Header from '../Components/Header';
import { Link } from 'react-router-dom';
import { addUserApi } from '../Services/allApi'
import { useNavigate } from 'react-router-dom'
import Swal from 'sweetalert2';

function Preview({ userDetails, setUserDetails }) {

  const navigate = useNavigate()

  const handleConfirm = async () => {

    try {

      const result = await addUserApi(userDetails)

      if (result.status >= 200 && result.status < 300) {
        Swal.fire({
          title: "Booking Successfull",
          icon: "success",
          draggable: true
        });

        setUserDetails({
          fullname: "",
          number: "",
          address: "",
          eWaste: "",
          plastic: "",
          paper: "",
          date: ""
        })
        navigate('/')   // or success page
      }

    } catch (err) {
      console.log(err)
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Something went wrong!",

      });
    }

  }

  const priceList = {
    eWaste: 10,
    plastic: 5,
    paper: 2
  }

  const eWastePrice = (userDetails.eWaste || 0) * priceList.eWaste
  const plasticPrice = (userDetails.plastic || 0) * priceList.plastic
  const paperPrice = (userDetails.paper || 0) * priceList.paper

  const totalPrice = eWastePrice + plasticPrice + paperPrice



  return (
    <>
      <Header />
      <Container className="py-5 mt-5">
        <Row className="justify-content-center">
          <Col md={8} lg={6}>
            <Card className="shadow-lg border-0">
              {/* Header updated to Green Bin branding */}
              <Card.Header
                className="text-white text-center py-3"
                style={{ backgroundColor: '#2d6a4f', borderBottom: '4px solid #52b788' }}
              >
                <h3 className="mb-0 fw-bold">Collection Summary</h3>
                {/* <small>Collection Summary</small> */}
              </Card.Header>

              <Card.Body className="p-4">
                {/* User Information */}
                <div className="mb-4">
                  <h5 className="text-success border-bottom pb-2 fw-bold">User Details</h5>
                  <div className="ps-2">
                    <p className="mb-1"><strong>Name:</strong>{userDetails.fullname}</p>
                    <p className="mb-1"><strong>Contact:</strong>{userDetails.number}</p>
                    <p className="mb-1"><strong>Address:</strong>{userDetails.address}</p>
                  </div>
                </div>

                {/* Waste Weights */}
                <h5 className="text-success border-bottom pb-2 fw-bold">Waste Categories</h5>
                <ListGroup variant="flush" className="mt-3 mb-4">
                  <ListGroup.Item className="d-flex justify-content-between align-items-center border-light">
                    <span className="text-secondary fw-medium">E-Waste</span>
                    <Badge bg="success" pill className="px-3 py-2">
                      {userDetails.eWaste || 0} kg
                    </Badge>
                  </ListGroup.Item>

                  <ListGroup.Item className="d-flex justify-content-between align-items-center border-light">
                    <span className="text-secondary fw-medium">Plastic Waste</span>
                    <Badge bg="success" pill className="px-3 py-2">
                      {userDetails.plastic || 0} kg
                    </Badge>
                  </ListGroup.Item>

                  <ListGroup.Item className="d-flex justify-content-between align-items-center border-light">
                    <span className="text-secondary fw-medium">Paper Waste</span>
                    <Badge bg="success" pill className="px-3 py-2">
                      {userDetails.paper || 0} kg
                    </Badge>
                  </ListGroup.Item>
                </ListGroup>


                <h5 className="text-success border-bottom pb-2 fw-bold">Price Summary</h5>

                <ListGroup variant="flush" className="mt-3 mb-4">

                  <ListGroup.Item className="d-flex justify-content-between">
                    <span>E-Waste</span>
                    <span>₹ {eWastePrice}</span>
                  </ListGroup.Item>

                  <ListGroup.Item className="d-flex justify-content-between">
                    <span>Plastic Waste</span>
                    <span>₹ {plasticPrice}</span>
                  </ListGroup.Item>

                  <ListGroup.Item className="d-flex justify-content-between">
                    <span>Paper Waste</span>
                    <span>₹ {paperPrice}</span>
                  </ListGroup.Item>

                  <ListGroup.Item className="d-flex justify-content-between fw-bold text-success">
                    <span>Total</span>
                    <span>₹ {totalPrice}</span>
                  </ListGroup.Item>

                </ListGroup>


                <div className="mb-4">
                  <h5 className="text-success border-bottom pb-2 fw-bold">Schedule</h5>
                  <div className="ps-2">
                    <p className="mb-1"><strong>Pickup Date:</strong> <span className="text-muted"> {userDetails.date}</span></p>
                  </div>
                </div>


                {/* --- Buttons Section --- */}
                <Stack direction="horizontal" gap={3} className="justify-content-center mt-4">
                  <Link to={'/form'}>
                    <Button
                      variant="danger"
                      className="px-4 fw-bold">
                      Cancel
                    </Button>
                  </Link>
                  <Button
                    variant="success"
                    className="px-4 fw-bold"
                    onClick={handleConfirm}
                    style={{ backgroundColor: '#2d6a4f' }}
                  >
                    Confirm
                  </Button>
                </Stack>
              </Card.Body>

              <Card.Footer className="text-center text-muted bg-light py-3">
                <strong>Green Bin</strong> | Eco-Friendly Disposal
                <div className="small mt-1">Please verify the details before proceeding.</div>
              </Card.Footer>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  )
}

export default Preview