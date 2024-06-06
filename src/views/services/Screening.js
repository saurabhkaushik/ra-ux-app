import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";

import { Row, Col, Card, Form, Button } from 'react-bootstrap';

const Screening = () => {
  const navigate = useNavigate();
  
  const formurl = `${process.env.REACT_APP_API_URL}/candidate_selection_api`;

  const [fileInputs, setFileInputs] = useState([{ id: 0, file: null }]);
  const [job_desc, setJob_desc] = useState("");

  //console.log(process.env.NODE_ENV);
  //console.log(process.env.PUBLIC_URL);
  //console.log(process.env.REACT_APP_API_URL);
  
  const [profileFiles, setProfileFiles] = useState(new Array(4).fill(""));
  const [profileUrls, setProfileUrls] = useState(new Array(4).fill(""));
  const [profileNames, setProfileNames] = useState(new Array(4).fill(""));

  const addFileInput = () => {
    if(fileInputs.length >= 4) {
      alert("You cannot upload more than 4 files");
      return;
    }    
    setFileInputs([...fileInputs, { id: fileInputs.length, file: null }]);
  };

  const setProfileFile = (i, profile_file) => {
    setProfileFiles(prev => {
      const newProfileFiles = [...prev];
      newProfileFiles[i] = profile_file;
      return newProfileFiles;
    });
  };

  const setProfileUrl = (i, profile_url) => {
    setProfileUrls(prev => {
      const newProfileUrls = [...prev];
      newProfileUrls[i] = profile_url;
      return newProfileUrls;
    });
  };

  const setProfileName = (i, profile_name) => {
    setProfileNames(prev => {
      const newProfileNames = [...prev];
      newProfileNames[i] = profile_name;
      return newProfileNames;
    });
  };

  const removeFileInput = (e, index) => {
    e.preventDefault();
    const newFileInputs = [...fileInputs];
    newFileInputs.splice(index, 1);
    setFileInputs(newFileInputs);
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
      formData.append(`Profile_URL`, profileUrls[i]);
    }

    formData.append("job_desc", job_desc);

    console.log(profileFiles, profileUrls, profileNames)

    try {
      const res = await fetch(formurl, {
        method: "POST",
        body: formData,
      });
      const resJson = await res.json();
      if (res.status === 200) {
        navigate("/services/screening-report", {
          state: {
            selected_profile: resJson.selected_profile,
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
                <Col md={8}>
                  <Form>                    
                    <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
                      <Form.Label>Job Description: </Form.Label>
                      <Form.Control required as="textarea" rows="3" onChange={(e) => setJob_desc(e.target.value)}/>
                    </Form.Group>
                    {fileInputs.map((input, index) => (
                      <Form.Group key={index} className="mb-3 border border-primary bg-light p-3"  controlId={`formBasic${index + 1}`}>
                        <Form.Label>{`Profile ${index + 1}`}</Form.Label>
                        <Form.Control type="text" placeholder={`Profile Name ${index + 1}`} 
                          onChange={(e) => 
                            setProfileName(index, e.target.value)
                          }/>
                        <Form.Group className="mb-3" controlId={`formBasicUpload${index + 1}`}>
                          <Form.Group className="mb-3" controlId={`formBasic${index + 1}Type`}>
                            <Form.Check
                              type="radio"
                              label="File"
                              name={`formBasic${index + 1}Type`}
                              id={`formBasic${index + 1}TypeFile`}
                              value="file"
                              checked={fileInputs[index].type === 'file' || !fileInputs[index].type}
                              onChange={(e) => {
                                const newFileInputs = [...fileInputs];
                                newFileInputs[index] = {
                                  ...newFileInputs[index],
                                  type: e.target.value,
                                };
                                setFileInputs(newFileInputs);
                              }}
                            />
                            <Form.Check
                              type="radio"
                              label="URL"
                              name={`formBasic${index + 1}Type`}
                              id={`formBasic${index + 1}TypeText`}
                              value="text"
                              checked={fileInputs[index].type === 'text'}
                              onChange={(e) => {
                                const newFileInputs = [...fileInputs];
                                newFileInputs[index] = {
                                  ...newFileInputs[index],
                                  type: e.target.value,
                                };
                                setFileInputs(newFileInputs);
                              }}
                            />
                          </Form.Group>
                          {fileInputs[index].type === 'file' || !fileInputs[index].type ? (
                            <Form.Control type="file" 
                              onChange={(e) =>
                                setProfileFile(index, e.target.files[0])
                              }
                            />
                          ) : (
                            <Form.Control type="text" placeholder={`Profile URL ${index + 1}`} 
                              onChange={(e) => 
                                setProfileUrl(index, e.target.value)
                              }/>
                          )}
                          {fileInputs.length > 1 && (
                            <Button variant="danger" size="sm" onClick={(e) => removeFileInput(e, index)}>
                              Remove
                            </Button>
                          )}                        
                        </Form.Group>                        
                      </Form.Group>
                    ))}
                    <Button variant="secondary" size="sm" onClick={addFileInput}>
                          + Add more files
                    </Button>{' '}                       
                    <br/><br/>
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
