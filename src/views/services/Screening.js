import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";

import { Row, Col, Card, Form, Button } from 'react-bootstrap';

const Screening = () => {
  const navigate = useNavigate();

  //console.log(process.env.NODE_ENV);
  //console.log(process.env.REACT_APP_API_URL);
  const formurl1 = `${process.env.REACT_APP_API_URL}/candidate_selection_api`;

  const [content, setContent] = useState("");
  //const [message, setMessage] = useState("");

  const profileFiles = new Array(4).fill("");

  const setProfileFiles = (i, profile_file) => {
    profileFiles[i] = profile_file;
  };

  const profileNames = new Array(4).fill("");

  const setProfileNames = (i, profile_name) => {
    profileNames[i] = profile_name;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    for (let i = 0; i < profileFiles.length; i++) {
      formData.append(`Profile_${i+1}`, profileFiles[i]);
      formData.append(`Profile_Name_${i+1}`, profileNames[i]);
    }

    formData.append("job_desc", content);

    console.log(formData)

    try {
      const res = await fetch(formurl1, {
        method: "POST",
        body: formData,
      });
      const resJson = await res.json();
      if (res.status === 200) {
        navigate("/services/screening-report", {
          state: {
            profile: resJson.profile,
            response: resJson.response,
            pitch: resJson.pitch,
          },
        });
      } else {
        setMessage("Some error occured");
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <React.Fragment>
      <Row>
        <Col sm={12}>
          <Card>
            <Card.Header>
              <Card.Title as="h5">JD and Profiles</Card.Title>
            </Card.Header>
            <Card.Body>
              <Row>
                <Col md={6}>
                  <Form>                    
                    <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
                      <Form.Label>Job Description: </Form.Label>
                      <Form.Control as="textarea"rows="3" onChange={(e) => setContent(e.target.value)}/>
                    </Form.Group>
                    {[...Array(4)].map((_, index) => (
                      <Form.Group key={index} className="mb-3" controlId={`formBasic${index + 1}`}>
                        <Form.Label>{`Profile ${index + 1}`}</Form.Label>
                        <Form.Control type="text" placeholder={`Profile Name ${index + 1}`} 
                          onChange={(e) => 
                            setProfileNames(index, e.target.value)
                          }/>
                        <Form.Group className="mb-3" controlId={`formBasicUpload${index + 1}`}>
                          <Form.Control type="file" 
                            onChange={(e) =>
                              setProfileFiles(index, e.target.files[0])
                            }
                          />
                        </Form.Group>
                      </Form.Group>
                    ))}
                    <Button variant="primary" onClick={handleSubmit}>Submit</Button>
                  </Form>
                </Col>                
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </React.Fragment>
  );
};

export default Screening;
