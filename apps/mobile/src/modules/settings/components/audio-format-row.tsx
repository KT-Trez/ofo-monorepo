import { AudioFormat } from '@ofo/database/schema/track-local.constants';
import { useTranslation } from '@ofo/i18n';
import { Tabs, TabsSize } from '@ofo/ui/components/tabs';
import { SettingsRow } from '@ofo/ui/composite/settings-row';
import { settings } from '../../../settings/settings.ts';
import { useSetting } from '../hooks/use-setting.ts';

export const AudioFormatRow = () => {
  const { changeValue, value } = useSetting(settings.audioFormat);
  const { t } = useTranslation();

  return (
    <SettingsRow label={t('settings.audioFormat')}>
      <Tabs
        accessibilityLabel={t('settings.audioFormat')}
        onChange={changeValue}
        options={[
          { label: 'Opus', value: AudioFormat.Opus },
          { label: 'M4A', value: AudioFormat.M4a },
        ]}
        size={TabsSize.Sm}
        value={value}
      />
    </SettingsRow>
  );
};
