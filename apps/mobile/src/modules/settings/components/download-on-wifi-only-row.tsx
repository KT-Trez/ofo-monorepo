import { useTranslation } from '@ofo/i18n';
import { Switch } from '@ofo/ui/components/switch';
import { SettingsRow } from '@ofo/ui/composite/settings-row';
import { settings } from '../../../settings/settings.ts';
import { useSetting } from '../hooks/use-setting.ts';

export const DownloadOnWifiOnlyRow = () => {
  const { changeValue, value } = useSetting(settings.downloadOnWifiOnly);
  const { t } = useTranslation();

  return (
    <SettingsRow label={t('settings.downloadOnWifiOnly')}>
      <Switch
        accessibilityLabel={t('settings.downloadOnWifiOnly')}
        isChecked={value}
        onChange={changeValue}
      />
    </SettingsRow>
  );
};
