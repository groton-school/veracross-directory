import ProgressBar from 'react-bootstrap/ProgressBar';

type Props = { message?: string };

export function ProgressSpinner({ message }: Props) {
  return (
    <div className="d-flex flex-column justify-content-center align-items-center min-vh-100">
      <ProgressBar animated now={100} style={{ width: '25vw' }} />
      {message ? <p>{message}</p> : null}
    </div>
  );
}
