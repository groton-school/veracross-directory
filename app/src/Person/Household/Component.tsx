'use client';

import { useSubject } from '@/auth/Perspective/View/Subject/Context';
import { Address, Props as AddressProps } from '@/Format/Address';
import { Label } from '@/Format/Label';
import { Phone } from '@/Format/Phone';
import { useEffect, useState } from 'react';
import Spinner from 'react-bootstrap/Spinner';
import Stack from 'react-bootstrap/Stack';
import { usePerson } from '../Context';
import read from './Actions/read';
import readBoilerplate from './Actions/read.boilerplate';
import type Schema from './Schema.boilerplate';

type Props = { household_id?: number | null; data?: Schema };

type Prefix = 'primary_address' | 'secondary_address_1' | 'secondary_address_2';

export default function Household({ household_id, data }: Props) {
  const [household, setHousehold] = useState<Schema | null | undefined>(data);
  const { subject } = useSubject();

  useEffect(() => {
    if (data) return;
    if (household_id) {
      read(subject, household_id).then((household) =>
        Array.isArray(household)
          ? setHousehold(household[0])
          : setHousehold(household)
      );
    } else {
      readBoilerplate(subject).then(setHousehold);
    }
  }, [subject]);

  if (household === undefined) {
    return <Spinner />;
  } else if (household) {
    return (
      <Stack direction="vertical" gap={2}>
        <Label
          visible={!!anyFields(household, 'primary_address')}
          label="Primary"
        >
          <Stack direction="vertical" gap={2}>
            <Address {...prefixGroup(household, 'primary_address')} />
            <Phone phone={household.primary_address_phone?.value} />
          </Stack>
        </Label>
        <Label
          visible={!!anyFields(household, 'secondary_address_1')}
          label="Secondary 1"
        >
          <Stack direction="vertical" gap={2}>
            <Address {...prefixGroup(household, 'secondary_address_1')} />
            <Phone phone={household.secondary_address_1_phone?.value} />
          </Stack>
        </Label>
        <Label
          visible={!!anyFields(household, 'secondary_address_2')}
          label="Secondary 2"
        >
          <Stack direction="vertical" gap={2}>
            <Address {...prefixGroup(household, 'secondary_address_2')} />
            <Phone phone={household.secondary_address_2_phone?.value} />
          </Stack>
        </Label>
      </Stack>
    );
  }
  return null;
}

function anyFields(household: Schema, prefix: Prefix) {
  return (
    !!household &&
    Object.keys(household)
      .filter((key) => key.startsWith(prefix))
      .reduce(
        (exists, key) => exists || !!household[key as keyof Schema],
        false
      )
  );
}

function prefixGroup(household: Schema, prefix: Prefix): AddressProps {
  return !!household
    ? {
        lines: [
          household[`${prefix}_line_1`]?.value,
          household[`${prefix}_line_2`]?.value,
          household[`${prefix}_line_3`]?.value
        ],
        city: household[`${prefix}_city`]?.value,
        state_or_province: household[`${prefix}_state_or_province`]?.value,
        zip: household[`${prefix}_zip`]?.value,
        country: household[`${prefix}_country`]?.value.description
      }
    : {};
}
