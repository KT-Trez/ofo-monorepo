import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { SettingsLinkRow } from '@ofo/ui/composite/settings-link-row';

const meta = {
  args: {
    label: 'Język aplikacji',
    onPress: () => {},
    value: 'Polski',
  },
  component: SettingsLinkRow,
  title: 'Composite/SettingsLinkRow',
} satisfies Meta<typeof SettingsLinkRow>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithDescription: Story = {
  args: { description: '192.168.1.20:8080', label: 'Serwer domowy', value: undefined },
};
