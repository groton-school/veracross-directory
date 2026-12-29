'use client';

import { JSX } from 'react';
import OverlayTrigger from 'react-bootstrap/OverlayTrigger';
import Popover from 'react-bootstrap/Popover';

import './styles.scss';

import { useScale } from '@/Format/Scale';

type Props = {
  alert?: string | null;
  icon: JSX.Element;
};

export function Alert({ alert, icon }: Props) {
  const scale = useScale();

  if (alert) {
    return (
      <OverlayTrigger
        trigger="hover"
        placement="bottom"
        overlay={
          <Popover>
            <Popover.Header>Academic Alert</Popover.Header>
            <Popover.Body dangerouslySetInnerHTML={{ __html: alert }} />
          </Popover>
        }
      >
        <span>{icon}</span>
      </OverlayTrigger>
    );
  }
  return null;
}
