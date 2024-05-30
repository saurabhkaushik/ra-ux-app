import React from 'react';
import { Row, Col, Card } from 'react-bootstrap';

const DashDefault = () => {
  return (
    <React.Fragment>
      <Row>
        <Row className="justify-content-center">
          <Col xl={8}>
            <Card className="text-center" align="center">
              <Card.Img 
                variant="top"
                align="center"
                style={{ height: '350px', objectFit: 'cover', objectPosition: 'top' }}
                src={require('../../assets/images/ra-gen-banner-1.jpeg')} 
              />
              <Card.Body>
                <Card.Title>Welcome to Recruit Assist</Card.Title>
                <Card.Text>
                   At Recruit Assist, where innovation meets efficiency in hiring. Our platform leverages cutting-edge Generative AI to streamline your recruitment process, making it faster, smarter, and more personalized. Join us in transforming the way you find the perfect candidates, saving you time and ensuring you never miss out on top talent. Welcome to the future of recruitment!
                </Card.Text>
              </Card.Body>
              <Card.Img 
                variant="top"
                align="center"
                className="mx-auto d-block"
                style={{ objectFit: 'cover', objectPosition: 'top' }}
                src={require('../../assets/images/ra-process-flow-1.png')} 
              />
            </Card>
          </Col>
        </Row>
      </Row>
    </React.Fragment>
  );
};

export default DashDefault;
