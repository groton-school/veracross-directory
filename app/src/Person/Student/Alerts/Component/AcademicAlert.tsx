'use client';

import { useScale } from '@/Format/Scale';
import { JournalText } from 'react-bootstrap-icons';
import OverlayTrigger from 'react-bootstrap/OverlayTrigger';
import Popover from 'react-bootstrap/Popover';

import './styles.scss';

type Props = {
  academic_alert?: string | null;
};

export function AcademicAlert({ academic_alert }: Props) {
  if (academic_alert) {
    return (
      <OverlayTrigger
        trigger="hover"
        placement="bottom"
        overlay={
          <Popover>
            <Popover.Header>Academic Alert</Popover.Header>
            <Popover.Body
              dangerouslySetInnerHTML={{ __html: academic_alert }}
            />
          </Popover>
        }
      >
        <span>
          <JournalText className="academic-alert" style={useScale()} />
        </span>
      </OverlayTrigger>
    );
  }
  return null;
}
