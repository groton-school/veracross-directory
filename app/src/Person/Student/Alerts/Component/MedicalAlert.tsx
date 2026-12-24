'use client';

import { Scaleable, scaleTo } from '@/Format/Scaleable';
import { JSX } from 'react';
import { OverlayTrigger, Popover } from 'react-bootstrap';
import { HeartPulseFill } from 'react-bootstrap-icons';

import './styles.scss';

type Props = Scaleable & {
  medical_alert?: string | null;
  allergies?: Promise<JSX.Element>;
};

export function MedicalAlert({ allergies, medical_alert, size }: Props) {
  if (medical_alert) {
    return (
      <OverlayTrigger
        trigger="hover"
        placement="bottom"
        overlay={
          <Popover>
            <Popover.Header>Medical Alert</Popover.Header>
            <Popover.Body dangerouslySetInnerHTML={{ __html: medical_alert }} />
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
