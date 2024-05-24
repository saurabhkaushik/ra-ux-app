import React from 'react';
import { Row, Col } from 'react-bootstrap';
import { useLocation } from 'react-router-dom';

import Card from '../../components/Card/MainCard';

const ScreeningReport = () => {
  const location = useLocation();
  const stateData = location.state;

  return (
    <React.Fragment>
      <Row>
        <Col>
          <Card title="Selected Profile" isOption>
            <p>
            {stateData.profile}
            </p>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col>
          <Card title="Reasoning for Selection" isOption>
            <p>
            {stateData.response}
            </p>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col>
          <Card title="Job Pitching" isOption>
            <p>
             {stateData.pitch}
            </p>
          </Card>
        </Col>
      </Row>
    </React.Fragment>
  );
};

export default ScreeningReport;
