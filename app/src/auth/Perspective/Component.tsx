'use client';

import type { Role } from '@/Person/Role';
import { Col, Nav, Row, Tab } from 'react-bootstrap';
import View from './View/Component';
import type Schema from './View/Schema';

type Props = {
  viewer: Role;
  views: Schema[];
};

export default function Perspective({ viewer, views }: Props) {
  const [{ id } = {}] = views;
  console.log({ viewer, views, id });
  return (
    <>
      <h1>{viewer} viewing…</h1>
      <Tab.Container defaultActiveKey={id}>
        <Row>
          <Col sm={3}>
            <Nav variant="pills" className="flex-column">
              {views.map(({ id, subject }) => (
                <Nav.Item key={id}>
                  <Nav.Link eventKey={id}>{subject}</Nav.Link>
                </Nav.Item>
              ))}
            </Nav>
          </Col>
          <Col sm={9}>
            <Tab.Content>
              {views.map((view) => (
                <Tab.Pane key={view.id} eventKey={view.id}>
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
