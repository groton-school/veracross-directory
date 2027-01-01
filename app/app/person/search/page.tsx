'use client';

import { search } from '@/Directory/Student/Actions/search.boilerplate';
import Entry from '@/Directory/Student/Component/Entry';
import Schema from '@/Directory/Student/Schema.boilerplate';
import { DebounceDelayInMilliseconds, PageSize } from '@/lib/Settings';
import { descendingOrder } from '@battis/typescript-tricks';
import debounce from 'debounce';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'react-bootstrap-icons';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import FloatingLabel from 'react-bootstrap/esm/FloatingLabel';
import Table from 'react-bootstrap/esm/Table';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import { FormProvider, useForm, useWatch } from 'react-hook-form';

export default function Page() {
  const form = useForm<{ query: string }>({ defaultValues: { query: '' } });
  const { register, control } = form;
  const query = useWatch({ control, name: 'query' });
  const [results, setResults] = useState<Schema[]>([]);
  const [page, setPage] = useState(0);
  const top = useRef<HTMLDivElement | null>(null);

  const toPage = (p: number) => {
    setPage(p);
    top.current?.scrollIntoView();
  };

  const debouncedSearch = useMemo(
    () =>
      debounce(async (query: string) => {
        const results = await search(query);
        setResults(descendingOrder(results).by('entry_sort_name'));
        setPage(0);
      }, DebounceDelayInMilliseconds),
    []
  );

  useEffect(() => {
    if (query.length) {
      debouncedSearch(query);
    } else {
      setResults([]);
    }
    return () => debouncedSearch.clear();
  }, [query, debouncedSearch]);

  return (
    <Card className="full-content-height">
      <Card.Header>
        <FormProvider {...form}>
          <Form>
            <Form.Group>
              <InputGroup>
                <InputGroup.Text>Student Directory</InputGroup.Text>
                <FloatingLabel label="Search by name">
                  <Form.Control
                    {...register('query')}
                    placeholder="Endicott Peabody"
                  ></Form.Control>
                </FloatingLabel>
              </InputGroup>
            </Form.Group>
          </Form>
        </FormProvider>
      </Card.Header>
      <Card.Body ref={top}>
        <Table striped hover responsive>
          <tbody>
            {results
              .slice(page * PageSize, page * PageSize + PageSize)
              .map((entry) =>
                entry.student_id?.value ? (
                  <Entry key={entry.student_id.value} data={entry} />
                ) : null
              )}
          </tbody>
        </Table>
      </Card.Body>
      {results.length > PageSize ? (
        <Card.Footer className="d-flex justify-content-center">
          {!!page && (
            <Button onClick={() => toPage(page - 1)} size="sm">
              <ChevronLeft />
            </Button>
          )}
          {Array.from(
            new Array(Math.ceil(results.length / PageSize)).keys()
          ).map((p) => (
            <Button
              {...(p === page
                ? { disabled: true }
                : { onClick: () => toPage(p) })}
              variant="outline"
              size="sm"
            >
              {p + 1}
            </Button>
          ))}
          {PageSize * page + PageSize < results.length && (
            <Button onClick={() => toPage(page + 1)} size="sm">
              <ChevronRight />
            </Button>
          )}
        </Card.Footer>
      ) : null}
    </Card>
  );
}
