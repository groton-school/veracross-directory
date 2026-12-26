'use client';

import { JSX } from 'react';
import { OverlayTrigger, Popover } from 'react-bootstrap';
import { HeartPulseFill } from 'react-bootstrap-icons';

import './styles.scss';

import { useScale } from '@/Format/Scale';

type Props = {
  medical_alert?: string | null;
  allergies?: Promise<JSX.Element>;
};

export function MedicalAlert({ allergies, medical_alert }: Props) {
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
          <HeartPulseFill className="medical-alert" style={useScale()} />
        </span>
      </OverlayTrigger>
    );
  }
  return null;
}
