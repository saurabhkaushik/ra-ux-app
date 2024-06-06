import React from 'react';
import { Row, Col } from 'react-bootstrap';
import { useLocation } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';

import Card from '../../components/Card/MainCard';

const EvaluationReport = () => {
  const location = useLocation();
  const stateData = location.state;

  return (
    <React.Fragment>
      <Row>
        <Col md={8}>
          <Card title="Candidate Screening Survey - Evaluation" >
            <ReactMarkdown>{stateData.response}</ReactMarkdown>
          </Card>
        </Col>
      </Row>
    </React.Fragment>
  );
};

export default EvaluationReport;
