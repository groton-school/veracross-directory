'use client';

import { JSX } from 'react';
import { HeartPulseFill } from 'react-bootstrap-icons';
import OverlayTrigger from 'react-bootstrap/OverlayTrigger';
import Popover from 'react-bootstrap/Popover';

import './styles.scss';

import { useScale } from '@/Format/Scale';
import Alerts from '../Schema';

type Props = {
  medical_alert?: Alerts['medical_alert'];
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
            <Popover.Body
              dangerouslySetInnerHTML={{ __html: medical_alert.value }}
            />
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
