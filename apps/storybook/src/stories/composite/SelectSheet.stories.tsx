import type { Meta, StoryObj } from '@storybook/react-native-web-vite';
import { useState } from 'react';
import { View } from 'react-native';
import { Button } from '@ofo/ui/components/button';
import { SelectSheet, type SelectSheetOption } from '@ofo/ui/composite/select-sheet';

type Language = 'en' | 'pl' | 'system';

const OPTIONS: readonly SelectSheetOption<Language>[] = [
  { label: 'Systemowy', value: 'system' },
  { label: 'Polski', value: 'pl' },
  { label: 'English', value: 'en' },
];

const SelectSheetPlayground = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [language, setLanguage] = useState<Language>('system');

  const handleClose = () => setIsOpen(false);

  const handleSelect = (value: Language) => {
    setLanguage(value);
    handleClose();
  };

  return (
    <View>
      <Button onPress={() => setIsOpen(true)}>Otwórz</Button>

      <SelectSheet
        closeLabel="Zamknij"
        isOpen={isOpen}
        onClose={handleClose}
        onSelect={handleSelect}
        options={OPTIONS}
        title="Język aplikacji"
        value={language}
      />
    </View>
  );
};

const meta = {
  component: SelectSheetPlayground,
  parameters: { layout: 'fullscreen' },
  title: 'Composite/SelectSheet',
} satisfies Meta<typeof SelectSheetPlayground>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
