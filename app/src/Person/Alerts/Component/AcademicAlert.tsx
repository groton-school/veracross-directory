import { Scaleable, scaleTo } from '@/Format/Scaleable';
import { OverlayTrigger, Popover } from 'react-bootstrap';
import { JournalText } from 'react-bootstrap-icons';

import './styles.scss';

type Props = Scaleable & {
  academic_alert?: string | null;
  health?: string | null;
};

export function AcademicAlert({ academic_alert, size }: Props) {
  if (academic_alert) {
    return (
      <OverlayTrigger
        placement="bottom"
        overlay={
          <Popover id={`academic-alert`}>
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
