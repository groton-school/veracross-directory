'use client';

import { Role } from '@/Role';
import { Col, Nav, Row, Tab } from 'react-bootstrap';
import View from './View/Component';
import Schema from './View/Schema';

type Props = {
  viewer: Role;
  views: Schema[];
};

export default function Perspective({ viewer, views }: Props) {
  const [first] = views;
  return (
    <>
      <h1>{viewer} viewing…</h1>
      <Tab.Container defaultActiveKey={first.subjects.join('/')}>
        <Row>
          <Col sm={3}>
            <Nav variant="pills" className="flex-column">
              {views.map(({ subjects }, i) => (
                <Nav.Item key={i}>
                  <Nav.Link eventKey={subjects.join('/')}>
                    {subjects.join('/')}
                  </Nav.Link>
                </Nav.Item>
              ))}
            </Nav>
          </Col>
          <Col sm={9}>
            <Tab.Content>
              {views.map((view, i) => (
                <Tab.Pane key={i} eventKey={view.subjects.join('/')}>
                  <View view={view} />
                </Tab.Pane>
              ))}
            </Tab.Content>
          </Col>
        </Row>
      </Tab.Container>
    </>
  );
}
