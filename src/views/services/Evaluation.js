import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";

import { Row, Col, Card, Form, Button } from 'react-bootstrap';

const Evaluation = () => {
  const navigate = useNavigate();

  //console.log(process.env.NODE_ENV);
  //console.log(process.env.REACT_APP_API_URL);
  const formurl = `${process.env.REACT_APP_API_URL}/survey_creation_file_api`;

  const [job_desc, setJob_desc] = useState("");

  var profileFile = "";

  const setProfileFiles = (profile_file) => {
    profileFile = profile_file;
  };

  var profileName = "";

  const setProfileNames = (profile_name) => {
    profileName = profile_name;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!job_desc) {
      alert("Job description cannot be empty");
      return;
    }

    if (profileFile === "" || profileName === "") {
      alert(`Profile Name or File cannot be empty`);
      return;
    }

    const formData = new FormData();
    formData.append(`Profile_Name`, profileName);
    formData.append(`Profile`, profileFile);
    formData.append("job_desc", job_desc);

    try {
      const res = await fetch(formurl, {
        method: "POST",
        body: formData,
      });
      const resJson = await res.json();
      if (res.status === 200) {
        navigate("/services/evaluation-interview", {
          state: {
            profile: resJson.profile,
            job_desc: resJson.job_desc,
            questions: resJson.questions,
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
                      <Form.Control as="textarea"rows="3" onChange={(e) => setJob_desc(e.target.value)}/>
                    </Form.Group>
                      <Form.Group className="mb-3" controlId={`formBasicProfile`}>
                        <Form.Label>{`Profile`}</Form.Label>
                        <Form.Control type="text" placeholder={`Profile Name`} 
                          onChange={(e) => 
                            setProfileNames(e.target.value)
                          }/>
                        <Form.Group className="mb-3" controlId={`formBasicUploadProfileFile`}>
                          <Form.Control type="file" 
                            onChange={(e) =>
                              setProfileFiles(e.target.files[0])
                            }
                          />
                        </Form.Group>
                      </Form.Group>
                    <Button variant="primary" onClick={handleSubmit}>Create Evaluation Survey</Button>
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

export default Evaluation;
