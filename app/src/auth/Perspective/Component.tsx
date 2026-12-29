'use client';

import type Role from '@/Person/Role';
import { notFound } from 'next/navigation';
import { useEffect, useState } from 'react';
import Col from 'react-bootstrap/Col';
import Nav from 'react-bootstrap/Nav';
import Row from 'react-bootstrap/Row';
import Spinner from 'react-bootstrap/Spinner';
import Tab from 'react-bootstrap/Tab';
import { list } from './View/Actions/list';
import Component from './View/Component';
import type View from './View/Schema';

type Props = {
  viewer: Role;
};

export default function Perspective({ viewer }: Props) {
  const [views, setViews] = useState<View[] | null | undefined>();

  useEffect(() => {
    list(viewer).then(setViews);
  }, [viewer]);

  if (views === undefined) {
    return <Spinner />;
  } else if (views?.length) {
    const [{ id }] = views;
    return (
      <>
        <h1>{viewer} viewing…</h1>
        <Tab.Container defaultActiveKey={id}>
          <Row>
            <Col sm={3}>
              <Nav variant="pills" className="flex-column">
                {Object.values(views).map(({ id, subject }) => (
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
                    <Component view={view} />
                  </Tab.Pane>
                ))}
              </Tab.Content>
            </Col>
          </Row>
        </Tab.Container>
      </>
    );
  } else {
    notFound();
  }
}
