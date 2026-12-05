import { useTranslation } from '@ofo/i18n';
import { Switch } from '@ofo/ui/components/switch';
import { SettingsRow } from '@ofo/ui/composite/settings-row';
import { settings } from '../../../settings/settings.ts';
import { useSetting } from '../hooks/use-setting.ts';

export const DownloadAfterAddingRow = () => {
  const { changeValue, value } = useSetting(settings.downloadAfterAdding);
  const { t } = useTranslation();

  return (
    <SettingsRow label={t('settings.downloadAfterAdding')}>
      <Switch
        accessibilityLabel={t('settings.downloadAfterAdding')}
        isChecked={value}
        onChange={changeValue}
      />
    </SettingsRow>
  );
};
