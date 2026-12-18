import {
  Alert,
  Badge,
  Button,
  Card,
  Checkbox,
  Group,
  MantineProvider,
  Menu,
  Modal,
  Notification,
  Pagination,
  Radio,
  SegmentedControl,
  Select,
  Stack,
  Switch,
  Table,
  Tabs,
  Textarea,
  TextInput,
  Title,
  Tooltip,
} from "@mantine/core";
import {
  IconAlertCircle,
  IconAlertTriangle,
  IconCheck,
  IconInfoCircle,
  IconSearch,
  IconTrash,
} from "@tabler/icons-react";
import { useState } from "react";
import { themeFor } from "./theme";
import { apps } from "./tokens";

const records = {
  leeroy: [
    ["Review the brief", "Today"],
    ["Print the agenda", "Tomorrow"],
    ["Book the room", "Friday"],
  ],
  budget: [
    ["Groceries", "€120"],
    ["Travel", "€65"],
    ["Records", "€20"],
  ],
  cats: [
    ["Design notes", "Research"],
    ["Team wiki", "Office"],
    ["Train times", "Travel"],
  ],
  hampster: [
    ["Kind of Blue", "Record"],
    ["Metropolis", "Film"],
    ["Emma", "Book"],
  ],
  orly: [
    ["Morning edition", "07:00"],
    ["Evening edition", "18:00"],
    ["Sunday review", "09:00"],
  ],
};
const variants = [
  "filled",
  "light",
  "outline",
  "transparent",
  "white",
  "subtle",
  "default",
  "gradient",
];
const sizes = ["xs", "sm", "md", "lg", "xl"];
export default function Gallery() {
  const [slug, setSlug] = useState<(typeof apps)[number]["slug"]>("leeroy");
  const app = apps.find((a) => a.slug === slug) ?? apps[0];
  const [query, search] = useState("");
  const [opened, open] = useState(false);
  const [page, setPage] = useState(1);
  const rows = records[slug].filter((row) =>
    row.join(" ").toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <MantineProvider forceColorScheme="light" theme={themeFor(slug)}>
      <Stack gap="xl">
        <Group>
          {apps.map((a) => (
            <Button
              key={a.slug}
              aria-pressed={slug === a.slug}
              variant={slug === a.slug ? "light" : "outline"}
              onClick={() => {
                setSlug(a.slug);
                search("");
              }}
            >
              {a.name}
            </Button>
          ))}
        </Group>
        <Card padding="lg">
          <Stack>
            <Group justify="space-between" bg={app.accent} p="md">
              <Title order={2}>{app.name}</Title>
              <Badge>{app.product}</Badge>
            </Group>
            <TextInput
              leftSection={<IconSearch size={18} />}
              label={`Filter ${app.product.toLowerCase()}`}
              value={query}
              onChange={(e) => search(e.currentTarget.value)}
            />
            <Table>
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>Title</Table.Th>
                  <Table.Th>
                    {
                      {
                        leeroy: "Due",
                        budget: "Available",
                        cats: "Folder",
                        hampster: "Format",
                        orly: "Published",
                      }[slug]
                    }
                  </Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {rows.map(([name, value]) => (
                  <Table.Tr key={name}>
                    <Table.Td>{name}</Table.Td>
                    <Table.Td>{value}</Table.Td>
                  </Table.Tr>
                ))}
              </Table.Tbody>
            </Table>
            {!rows.length && "No matches."}
          </Stack>
        </Card>
        <Title order={2}>Buttons</Title>
        <Group>
          {variants.map((v) => (
            <Button variant={v} key={v}>
              {v}
            </Button>
          ))}
        </Group>
        <small>
          The gradient variant resolves to a flat field. Use filled for the primary action.
        </small>
        {["", "compact-"].map((prefix) => (
          <Group key={prefix}>
            {sizes.map((s) => (
              <Button key={s} size={prefix + s}>
                {prefix + s}
              </Button>
            ))}
          </Group>
        ))}
        <Group>
          <Button loading>Saving</Button>
          <Button disabled>Unavailable</Button>
        </Group>
        <Title order={2}>Forms</Title>
        <TextInput label="Name" defaultValue="Office kitchen" />
        <Textarea label="Notes" defaultValue="Bring the ledger." />
        <Select label="Folder" data={["Personal", "Shared"]} defaultValue="Personal" />
        <Group>
          <Checkbox defaultChecked label="Pin to top" />
          <Switch defaultChecked label="Notifications" />
        </Group>
        <Radio.Group label="Access" defaultValue="private">
          <Group>
            <Radio value="private" label="Private" />
            <Radio value="team" label="Team" />
          </Group>
        </Radio.Group>
        <SegmentedControl data={["List", "Grid"]} />
        <Title order={2}>Navigation and feedback</Title>
        <Tabs defaultValue="active">
          <Tabs.List>
            <Tabs.Tab value="active">Active</Tabs.Tab>
            <Tabs.Tab value="archive">Archive</Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel value="active">Three active items</Tabs.Panel>
          <Tabs.Panel value="archive">The archive is empty.</Tabs.Panel>
        </Tabs>
        <Title order={2}>Status colours</Title>
        <p>
          Pass success, warning, danger or info to the color prop. Switch apps to compare the same
          feedback across the suite.
        </p>
        <Alert color="info" icon={<IconInfoCircle />} title="Offline">
          Changes will sync when you reconnect.
        </Alert>
        <Notification color="success" withCloseButton={false} icon={<IconCheck />} title="Saved">
          Your changes are up to date.
        </Notification>
        <Group>
          <Badge color="warning" size="lg" leftSection={<IconAlertTriangle size={16} />}>
            Review required
          </Badge>
          <Button color="danger" leftSection={<IconTrash size={18} />}>
            Delete item
          </Button>
        </Group>
        <TextInput
          label="Email address"
          defaultValue="office@"
          error={
            <Group gap="xs" component="span">
              <IconAlertCircle size={16} />
              Invalid address. Add a domain after @.
            </Group>
          }
        />
        <Group>
          <Button onClick={() => open(true)}>Open dialog</Button>
          <Menu>
            <Menu.Target>
              <Button variant="outline">Actions</Button>
            </Menu.Target>
            <Menu.Dropdown>
              <Menu.Item onClick={() => open(true)}>View details</Menu.Item>
            </Menu.Dropdown>
          </Menu>
          <Tooltip
            label="Switch apps above to change the highlight"
            events={{ hover: true, focus: true, touch: true }}
          >
            <Button variant="light">Help</Button>
          </Tooltip>
        </Group>
        <Modal opened={opened} onClose={() => open(false)} title={app.name}>
          This view contains {rows.length} items.
        </Modal>
        <Pagination total={5} value={page} onChange={setPage} />
        Page {page} of 5
      </Stack>
    </MantineProvider>
  );
}
