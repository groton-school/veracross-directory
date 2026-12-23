'use client';

import { Scaleable, scaleTo } from '@/Format/Scaleable';
import { OverlayTrigger, Popover } from 'react-bootstrap';
import { HeartPulseFill } from 'react-bootstrap-icons';

import './styles.scss';

type Props = Scaleable & {
  medical_alert?: string | null;
  health?: string | null;
};

export function MedicalAlert({ medical_alert, health, size }: Props) {
  if (medical_alert || health) {
    return (
      <OverlayTrigger
        trigger="hover"
        placement="bottom"
        overlay={
          <Popover>
            <Popover.Header>Medical Alert</Popover.Header>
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
