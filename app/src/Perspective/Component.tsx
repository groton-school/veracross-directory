'use client';

import { Role } from '@/Role';
import { JSONObject } from '@battis/typescript-tricks';
import { Col, Nav, Row, Tab } from 'react-bootstrap';
import View from './View/Component';
import Schema from './View/Schema';

type Props = {
  viewer: Role;
  views: Schema[];
  example?: Record<string, Record<string, JSONObject>>;
};

export default function Perspective({
  viewer,
  views,
  example = { Student: {}, Parent: {}, Faculty: {}, Staff: {} }
}: Props) {
  return (
    <>
      <h1>{viewer} viewing…</h1>
      <Tab.Container>
        <Row>
          <Col sm={3}>
            <Nav variant="pills" className="flex-column">
              {Object.keys(example).map((subjects, i) => (
                <Nav.Item key={i}>
                  <Nav.Link eventKey={subjects}>{subjects}</Nav.Link>
                </Nav.Item>
              ))}
            </Nav>
          </Col>
          <Col sm={9}>
            <Tab.Content>
              {Object.keys(example).map((subjects, i) => (
                <Tab.Pane key={i} eventKey={subjects}>
                  <View
                    view={
                      views.find(
                        (view) => view.subjects.join('/') === subjects
                      ) || {
                        viewers: [viewer],
                        subjects: subjects.split('/') as Role[],
                        sources: {}
                      }
                    }
                    example={example[subjects]}
                  />
                </Tab.Pane>
              ))}
            </Tab.Content>
          </Col>
        </Row>
      </Tab.Container>
    </>
  );
}
