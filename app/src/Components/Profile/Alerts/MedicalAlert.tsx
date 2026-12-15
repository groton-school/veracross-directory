import { Scaleable, scaleTo } from '@/lib/Styles/scaleTo';
import { OverlayTrigger, Popover } from 'react-bootstrap';
import { HeartPulseFill } from 'react-bootstrap-icons';
import { PersonProps } from '../PersonProps';

import './styles.scss';

interface Props extends PersonProps, Scaleable {
  medical_alert?: string | null;
  health?: string | null;
}

export function MedicalAlert({ person, medical_alert, health, size }: Props) {
  if (medical_alert || health) {
    return (
      <OverlayTrigger
        placement="bottom"
        overlay={
          <Popover id={`${person.id}-academic-alert`}>
            <Popover.Header>Academic Alert</Popover.Header>
            <Popover.Body
              dangerouslySetInnerHTML={{
                __html: [medical_alert, health].join('<br/><br/>')
              }}
            />
          </Popover>
        }
      >
        <span>
          <HeartPulseFill className="medical-alert" style={scaleTo(size)} />
        </span>
      </OverlayTrigger>
    );
  }
  return null;
}
