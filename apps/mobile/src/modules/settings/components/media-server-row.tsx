import { useState } from 'react';
import { Text, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { useTranslation } from '@ofo/i18n';
import { BottomSheet } from '@ofo/ui/components/bottom-sheet';
import { Button, ButtonVariant } from '@ofo/ui/components/button';
import { TextField } from '@ofo/ui/components/text-field';
import { SettingsLinkRow } from '@ofo/ui/composite/settings-link-row';
import { MEDIA_SERVER_CHECKING } from '../constants.ts';
import { useMediaServerForm } from '../hooks/use-media-server-form.ts';
import { MediaServerCheckMessage } from './media-server-check-message.tsx';

export const MediaServerRow = () => {
  const { address, changeDraft, check, draft, isInvalid, reset, save } = useMediaServerForm();
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const { t } = useTranslation();

  const closeSheet = () => setIsSheetOpen(false);

  const openSheet = () => {
    reset();
    setIsSheetOpen(true);
  };

  return (
    <>
      <SettingsLinkRow
        description={address?.replace(/^https?:\/\//, '')}
        label={t('settings.mediaServer')}
        onPress={openSheet}
        value={address === null ? t('settings.mediaServerNotSet') : undefined}
      />

      <BottomSheet
        closeLabel={t('actions.close')}
        footer={
          <>
            <View style={styles.action}>
              <Button isFullwidth onPress={closeSheet} variant={ButtonVariant.Secondary}>
                {check === undefined ? t('actions.cancel') : t('actions.close')}
              </Button>
            </View>

            <View style={styles.action}>
              <Button isDisabled={check === MEDIA_SERVER_CHECKING} isFullwidth onPress={save}>
                {t('actions.save')}
              </Button>
            </View>
          </>
        }
        isOpen={isSheetOpen}
        onClose={closeSheet}
        title={t('settings.mediaServer')}
      >
        <View style={styles.content}>
          <Text style={styles.description}>{t('settings.mediaServerDescription')}</Text>

          <TextField
            autoCapitalize="none"
            error={isInvalid ? t('settings.mediaServerAddressInvalid') : undefined}
            keyboardType="url"
            label={t('settings.mediaServerAddress')}
            onChangeText={changeDraft}
            onSubmitEditing={save}
            returnKeyType="done"
            value={draft}
          />

          {check !== undefined && <MediaServerCheckMessage check={check} />}
        </View>
      </BottomSheet>
    </>
  );
};

const styles = StyleSheet.create(theme => ({
  action: {
    flex: 1,
  },
  content: {
    gap: theme.space.md,
  },
  description: {
    ...theme.typography.variants.caption,
    color: theme.colors.textSecondary,
  },
}));
