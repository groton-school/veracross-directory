'use client';

import { DebounceDelayInMilliseconds, PageSize } from '@/lib/Settings';
import Person from '@/Person/Component';
import Skeleton from '@/Person/Component/Skeleton';
import debounce from 'debounce';
import {
  ComponentType,
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState
} from 'react';
import { ChevronLeft, ChevronRight } from 'react-bootstrap-icons';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import FloatingLabel from 'react-bootstrap/esm/FloatingLabel';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import Table from 'react-bootstrap/Table';
import { FormProvider, useForm, useWatch } from 'react-hook-form';
import Entry from '../Schema/Entry';

type Props<T extends Entry> = {
  name: string;
  query?: string;
  search: (query: string) => Promise<T[]>;
  identify: (entry: T) => number | undefined | null;
  Component: ComponentType<{ data: T; showProfile?: () => void }>;
};

export default function Directory<T extends Entry>({
  name,
  query: _query,
  search,
  identify,
  Component
}: Props<T>) {
  const form = useForm<{ query: string | undefined }>({
    defaultValues: { query: _query }
  });
  const { register, control } = form;
  const query = useWatch({ control, name: 'query' });
  const [results, setResults] = useState<T[]>([]);
  const [page, setPage] = useState(0);
  const [id, setModalId] = useState<number | null>(null);
  const [show, setShowModal] = useState(false);
  const top = useRef<HTMLDivElement | null>(null);

  const toPage = (p: number) => {
    setPage(p);
    top.current?.scrollIntoView();
  };

  const debouncedSearch = useMemo(
    () =>
      debounce(async (query: string) => {
        const results = await search(query);
        setResults(results);
        setPage(0);
      }, DebounceDelayInMilliseconds),
    []
  );

  useEffect(() => {
    if (query?.length) {
      debouncedSearch(query);
    } else {
      setResults([]);
    }
    return () => debouncedSearch.clear();
  }, [query, debouncedSearch]);

  const showProfile = (id: number) => {
    setModalId(id);
    setShowModal(true);
  };

  const hideProfile = () => {
    setShowModal(false);
    setModalId(null);
  };

  return (
    <>
      <Card className="full-content-height">
        <Card.Header>
          <FormProvider {...form}>
            <Form>
              <Form.Group>
                <Form.Label>{name} Directory</Form.Label>
                <FloatingLabel label="Search by name">
                  <Form.Control
                    {...register('query')}
                    placeholder="Endicott Peabody"
                  ></Form.Control>
                </FloatingLabel>
              </Form.Group>
            </Form>
          </FormProvider>
        </Card.Header>
        <Card.Body ref={top}>
          <Table striped hover responsive>
            <tbody>
              {results
                .slice(page * PageSize, page * PageSize + PageSize)
                .map((entry) => {
                  const id = identify(entry);
                  if (!id) return null;
                  return (
                    <tr key={id}>
                      <Component
                        data={entry}
                        showProfile={() => showProfile(id)}
                      />
                    </tr>
                  );
                })}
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
      <Modal show={show} onHide={hideProfile} centered size="lg">
        <Modal.Header closeButton />
        <Modal.Body>
          {id && (
            <Suspense fallback={<Skeleton />}>
              <Person id={id} />
            </Suspense>
          )}
        </Modal.Body>
      </Modal>
    </>
  );
}
