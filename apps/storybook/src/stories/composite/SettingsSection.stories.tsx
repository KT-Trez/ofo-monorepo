import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { Switch } from '@ofo/ui/components/switch';
import { Tabs, TabsSize } from '@ofo/ui/components/tabs';
import { SettingsDivider } from '@ofo/ui/composite/settings-divider';
import { SettingsRow } from '@ofo/ui/composite/settings-row';
import { SettingsSection } from '@ofo/ui/composite/settings-section';

const meta = {
  argTypes: { children: { control: false } },
  args: {
    children: (
      <SettingsRow label="Motyw">
        <Tabs
          accessibilityLabel="Motyw"
          isIconOnly
          onChange={() => {}}
          options={[
            { icon: 'brightness_auto', label: 'Systemowy', value: 'system' },
            { icon: 'dark_mode', label: 'Ciemny', value: 'dark' },
            { icon: 'light_mode', label: 'Jasny', value: 'light' },
          ]}
          size={TabsSize.Sm}
          value="system"
        />
      </SettingsRow>
    ),
    title: 'Wygląd',
  },
  component: SettingsSection,
  title: 'Composite/SettingsSection',
} satisfies Meta<typeof SettingsSection>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const SeveralRows: Story = {
  args: {
    children: (
      <>
        <SettingsRow label="Pobieraj od razu po dodaniu">
          <Switch accessibilityLabel="Pobieraj od razu po dodaniu" isChecked onChange={() => {}} />
        </SettingsRow>
        <SettingsDivider />
        <SettingsRow label="Pobieraj tylko przez Wi‑Fi">
          <Switch
            accessibilityLabel="Pobieraj tylko przez Wi‑Fi"
            isChecked={false}
            onChange={() => {}}
          />
        </SettingsRow>
      </>
    ),
    title: 'Pobieranie',
  },
};
