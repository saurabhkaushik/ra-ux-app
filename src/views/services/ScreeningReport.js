import React from 'react';
import { Row, Col } from 'react-bootstrap';
import { useLocation } from 'react-router-dom';
import { Button, Card } from 'react-bootstrap';
import { useNavigate } from "react-router-dom";
import ReactMarkdown from 'react-markdown';

const ScreeningReport = () => {
  const navigate = useNavigate();

  const location = useLocation();
  const stateData = location.state;

  console.log(stateData.reasoning);

  const formurl = `${process.env.REACT_APP_API_URL}/screening_survey_creation_profile_api`;

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("job_desc", stateData.job_desc);
    formData.append("profile", stateData.profile);

    //console.log(stateData.reasoning);
    //console.log(stateData.profile);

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
        <Col>
          <Card title="Selected Profile" >
          <h5 className="mb-4">Selected Profile</h5>
            <ReactMarkdown>{stateData.selected_profile}</ReactMarkdown>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col>
          <Card title="Reasoning for Selection" >
          <h5 className="mb-4">Reasoning for Selection</h5>
            <ReactMarkdown>{stateData.reasoning}</ReactMarkdown>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col>
          <Card title="Pitch for Candidate" >
          <h5 className="mb-4">Pitch for Candidate</h5>
x            <ReactMarkdown>{stateData.pitch}</ReactMarkdown>
          </Card>
        </Col>
      </Row>

      <Row className="mb-3">
        <Col className="text-center">
          <Button variant="primary" size="lg" onClick={handleSubmit}>
            Candidate Evaluation
          </Button>
        </Col>
      </Row>
    </React.Fragment>
  );
};

export default ScreeningReport;
