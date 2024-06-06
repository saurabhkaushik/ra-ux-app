import React, { useState, useRef } from 'react';
import { useNavigate } from "react-router-dom";
import { useLocation } from 'react-router-dom';
import { Row, Col, Card, Form, Button } from 'react-bootstrap';

const EvaluationInterview = () => {
  const navigate = useNavigate();

  const location = useLocation();
  const stateData = location.state;

  const questions = stateData.questions;
  const questionsArray = questions.split('\n');
  const answersArray = Array(questionsArray.length).fill("None");

  const [listening, setListening] = useState(new Array(questionsArray.length).fill(false));
  const recognitionRef = useRef(null);

  //console.log(process.env.NODE_ENV);
  //console.log(process.env.REACT_APP_API_URL);
  const formurl = `${process.env.REACT_APP_API_URL}/screening_response_analysis_api`;


  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(formurl, {
        method: "POST",
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          profile: stateData.profile,
          job_desc: stateData.job_desc,
          questions: questionsArray,
          answers: answersArray
        })
      });
      const resJson = await res.json();
      if (res.status === 200) {
        navigate("/services/evaluation-report", {
          state: {
            response: resJson.response,
          },
        });
      } else {
        setMessage("Some error occured");
      }
    } catch (err) {
      console.log(err);
    }
  };

  const handleToggle = (index) => {
    const newListening = [...listening];
    newListening[index] = !newListening[index];
    setListening(newListening);
    if (newListening[index]) {
      startSpeechRecognition(index);
    } else {
      recognitionRef.current.stop();
      recognitionRef.current = null;
    }
  };

  const startSpeechRecognition = (index) => {
    if (!recognitionRef.current) {
      const textarea = document.querySelector(`#answer_${index}`);
      const speechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new speechRecognition();
      recognition.lang = "en-US";
      recognition.continuous = true;
      recognition.interimResults = true;
      //recognition.maxAlternatives = 1;

      recognition.onresult = (event) => {
        textarea.value = `${textarea.value} ${event.results[0][0].transcript}`;
      };
      recognitionRef.current = recognition;
    }
    recognitionRef.current.start();
  };

  return (
    <React.Fragment>
      <Row>
        <Col sm={8}>
          <Card>
            <Card.Header>
              <Card.Title as="h5">Candidate Evaluation Survey</Card.Title>
            </Card.Header>
            <Card.Body>
              <Row>
                <Col md={8}>
                    <Form> 
                    {questionsArray.map((question, index) => (
                      <div key={index} className="mb-3">
                        <label htmlFor={`question_${index}`} className="font-semibold">{question}</label><br/>
                        <textarea
                          id={`answer_${index}`}
                          name={`answer_${index}`}
                          rows={3}
                          cols={80}
                          placeholder="Write your answer here..."
                          onChange={(e) => answersArray[index] = e.target.value}
                        /> <br/>
                        <Button variant="dark" id={`speed_button_${index}`} name={`speed_button_${index}`} onClick={() => handleToggle(index)} >
                          {listening[index] ? 'Stop' : 'Record'}
                        </Button>
                      </div>
                    ))}
                    <Button variant="primary" type="submit" onClick={handleSubmit}>Start Evaluation Process</Button>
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

export default EvaluationInterview;

