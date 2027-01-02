import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/esm/Button';
import Row from 'react-bootstrap/Row';

export default function Page() {
  return (
    <Row>
      <Col>
        <Button href="/search/faculty">Faculty Directory</Button>
      </Col>
      <Col>
        <Button href="/search/staff">Staff Directory</Button>
      </Col>
      <Col>
        <Button href="/search/student">Student Directory</Button>
      </Col>
      <Col>
        <Button disabled href="/search/parent">
          Parent Directory
        </Button>
      </Col>
    </Row>
  );
}
