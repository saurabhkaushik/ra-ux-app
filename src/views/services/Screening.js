import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";

import { Row, Col, Card, Form, Button } from 'react-bootstrap';

const Screening = () => {
  const navigate = useNavigate();

  console.log(process.env.NODE_ENV);
  //console.log(process.env.PUBLIC_URL);
  console.log(process.env.REACT_APP_API_URL);
  
  const formurl = `${process.env.REACT_APP_API_URL}/candidate_selection_api`;

  const [job_desc, setJob_desc] = useState("");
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
    
    if (!job_desc) {
      alert("Job description cannot be empty");
      return;
    }

    for (let i = 0; i < profileFiles.length; i++) {
      if (profileFiles[i] !== "") {
        if (!profileNames[i]) {
          alert(`Profile ${i+1} Name cannot be empty`);
          return;
        }
      }
    }

    const formData = new FormData();
    for (let i = 0; i < profileFiles.length; i++) {
      formData.append(`Profile_File`, profileFiles[i]);
      formData.append(`Profile_Name`, profileNames[i]);
    }

    formData.append("job_desc", job_desc);

    //console.log(formData)

    try {
      const res = await fetch(formurl, {
        method: "POST",
        body: formData,
      });
      const resJson = await res.json();
      if (res.status === 200) {
        navigate("/services/screening-report", {
          state: {
            selected_profile: profileNames[resJson.selected_profile],
            profile: resJson.profile,
            job_desc: resJson.job_desc,
            reasoning: resJson.reasoning,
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
                      <Form.Control required as="textarea" rows="3" onChange={(e) => setJob_desc(e.target.value)}/>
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
                    <Button variant="primary" onClick={handleSubmit}>Start Screening Process </Button>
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
