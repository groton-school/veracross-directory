import { Scaleable, scaleTo } from '@/lib/Styles/scaleTo';
import { OverlayTrigger, Popover } from 'react-bootstrap';
import { JournalText } from 'react-bootstrap-icons';
import { PersonProps } from '../PersonProps';

import './styles.scss';

interface Props extends PersonProps, Scaleable {
  academic_alert?: string | null;
}

export function AcademicAlert({ person, academic_alert, size }: Props) {
  if (academic_alert) {
    return (
      <OverlayTrigger
        placement="bottom"
        overlay={
          <Popover id={`${person.id}-academic-alert`}>
            <Popover.Header>Academic Alert</Popover.Header>
            <Popover.Body
              dangerouslySetInnerHTML={{ __html: academic_alert }}
            />
          </Popover>
        }
      >
        <span>
          <JournalText className="academic-alert" style={scaleTo(size)} />
        </span>
      </OverlayTrigger>
    );
  }
  return null;
}
