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
        <Col>
          <Card title="Screening Results" isOption>
            <p>
            <ReactMarkdown>{stateData.response}</ReactMarkdown>
            </p>
          </Card>
        </Col>
      </Row>
    </React.Fragment>
  );
};

export default EvaluationReport;
