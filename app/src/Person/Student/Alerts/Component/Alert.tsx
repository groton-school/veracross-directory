'use client';

import { JSX } from 'react';
import OverlayTrigger from 'react-bootstrap/OverlayTrigger';
import Popover from 'react-bootstrap/Popover';

import './styles.scss';

import { useScale } from '@/Format/Scale';

type Props = {
  alert?: { label: string; value: string | null } | null;
  icon: JSX.Element;
};

export function Alert({ alert, icon }: Props) {
  const scale = useScale();

  if (alert && alert.value) {
    return (
      <OverlayTrigger
        trigger="hover"
        placement="bottom"
        overlay={
          <Popover>
            <Popover.Header>{alert.label}</Popover.Header>
            <Popover.Body
              dangerouslySetInnerHTML={{ __html: alert.value || '' }}
            />
          </Popover>
        }
      >
        <span>{icon}</span>
      </OverlayTrigger>
    );
  }
  return null;
}
