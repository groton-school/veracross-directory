import { getHousehold, type Household } from '@/Actions/getHousehold';
import { Debug } from '@/Components/Utility/Debug';
import { Labeled } from '@/Components/Utility/Labeled';
import { Suspense } from 'react';
import { Stack } from 'react-bootstrap';
import { Address, Props } from './Address';
import { PersonProps } from './PersonProps';
import { Phone } from './Phone';

type Prefix = 'primary_address' | 'secondary_address_1' | 'secondary_address_2';

export function Household(props: PersonProps) {
  return (
    <Suspense>
      <Loader {...props} />
    </Suspense>
  );
}

async function Loader({ person }: PersonProps) {
  const household = await getHousehold(person.household_id);
  if (household) {
    return (
      <Debug value={{ household }}>
        <Stack direction="vertical" gap={2}>
          <Labeled
            visible={!!anyFields(household, 'primary_address')}
            label="Primary"
          >
            <Stack direction="vertical" gap={2}>
              <Address {...prefixGroup(household, 'primary_address')} />
              <Phone phone={household.primary_address_phone} />
            </Stack>
          </Labeled>
          <Labeled
            visible={!!anyFields(household, 'secondary_address_1')}
            label="Secondary 1"
          >
            <Stack direction="vertical" gap={2}>
              <Address {...prefixGroup(household, 'secondary_address_1')} />
              <Phone phone={household.secondary_address_1_phone} />
            </Stack>
          </Labeled>
          <Labeled
            visible={!!anyFields(household, 'secondary_address_2')}
            label="Secondary 2"
          >
            <Stack direction="vertical" gap={2}>
              <Address {...prefixGroup(household, 'secondary_address_2')} />
              <Phone phone={household.secondary_address_2_phone} />
            </Stack>
          </Labeled>
        </Stack>
      </Debug>
    );
  }
  return null;
}

function anyFields(household: Household, prefix: Prefix) {
  return (Object.keys(household) as (keyof Household)[])
    .filter((key) => key.startsWith(prefix))
    .reduce((exists, key) => exists || !!household[key], false);
}

function prefixGroup(household: Household, prefix: Prefix): Props {
  return {
    lines: [
      household[`${prefix}_line_1`],
      household[`${prefix}_line_2`],
      household[`${prefix}_line_3`]
    ],
    city: household[`${prefix}_city`],
    state_or_province: household[`${prefix}_state_or_province`],
    zip: household[`${prefix}_zip`],
    country: household[`${prefix}_country`].description
  };
}
