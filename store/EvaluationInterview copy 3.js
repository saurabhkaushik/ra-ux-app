import React from 'react';
import { useNavigate } from "react-router-dom";
import { useLocation } from 'react-router-dom';
import { Row, Col, Card, Form, Button } from 'react-bootstrap';
import { useState, useRef } from 'react';

const EvaluationInterview = () => {
  const navigate = useNavigate();

  const location = useLocation();
  const stateData = location.state;

  //console.log(process.env.NODE_ENV);
  //console.log(process.env.REACT_APP_API_URL);
  const formurl = `${process.env.REACT_APP_API_URL}/screening_response_analysis_api`;
  console.log("dfsdasdf ")
  const questions = stateData.questions;
  console.log(questions)

  const questionsArray = questions.split('\n');
  const answersArray = Array(questionsArray.length).fill("None");

  const handleSubmit = async (e) => {
    e.preventDefault();
    //console.log(questionsArray)
    //console.log(answersArray)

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

  const [isRecording] = useState(new Array(questionsArray.length).fill(false));
  //const [transcript, setTranscript] = useState('');
  const recognitionRef = useRef(null);

  // Check if the Web Speech API is supported
  if (!('webkitSpeechRecognition' in window)) {
    alert('Your browser does not support the Web Speech API');
  }

  // Initialize the Speech Recognition object
  const initRecognition = (index) => {
    console.log("index:",  index);
    const textarea = document.querySelector(`#answer_${index}`);
    let prevTranscript = '';
    const SpeechRecognition = window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = true; // Keep recognizing even when the user pauses
    recognition.interimResults = false; // Get only final results

    recognition.onresult = (event) => {
      let finalTranscript = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript;
        }
      }
      prevTranscript = prevTranscript + finalTranscript;
      textarea.value = prevTranscript;
      //setTranscript(prevTranscript => prevTranscript + finalTranscript);
    };

    recognition.onerror = (event) => {
      console.error('Speech recognition error', event.error);
    };

    return recognition;
  };

  const useCallback = React.useCallback;
  const setIsRecording = useCallback((newIsRecording) => {
    recognitionRef.current = newIsRecording.map((isRecording, index) => {
      if (isRecording) {
        return initRecognition(index);
      }
      return null;
    });
    setIsRecording(newIsRecording);
  }, []);


  function toggleRecording(event, index) {
    event.preventDefault();
    const newIsRecording = [...isRecording];
    newIsRecording[index] = !newIsRecording[index];
    setIsRecording(newIsRecording);
    if (newIsRecording[index]) {
      initRecognition(index);
    } else {
      recognitionRef.current[index].stop();
    }
  }

  return (
    <React.Fragment>
      <Row>
        <Col sm={12}>
          <Card>
            <Card.Header>
              <Card.Title as="h5">Candidate Evaluation Survey</Card.Title>
            </Card.Header>
            <Card.Body>
              <Row>
                <Col md={10}>
                    <Form> 
                    {questionsArray.map((question, index) => (
                      <div key={index}>
                      <label>{question}</label>
                      <textarea
                        disabled={!isRecording[index]}
                        value={answersArray[index]}
                        onChange={(e) =>
                          (answersArray[index] = e.target.value)
                        }
                      />
                      <button onClick={(e) =>  toggleRecording(e, index)}>
                        {isRecording[index] ? 'Stop' : 'Record'}
                      </button>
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
