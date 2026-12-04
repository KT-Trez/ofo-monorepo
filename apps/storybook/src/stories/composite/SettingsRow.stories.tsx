import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { Switch } from '@ofo/ui/components/switch';
import { SettingsRow } from '@ofo/ui/composite/settings-row';

const meta = {
  argTypes: { children: { control: false } },
  args: {
    children: <Switch accessibilityLabel="Autoodtwarzanie" isChecked onChange={() => {}} />,
    label: 'Autoodtwarzanie',
  },
  component: SettingsRow,
  title: 'Composite/SettingsRow',
} satisfies Meta<typeof SettingsRow>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const LongLabel: Story = {
  args: {
    label: 'Bardzo długa nazwa ustawienia, która nie mieści się w jednej linii na ekranie telefonu',
  },
};
