import { Text, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { useTranslation } from '@ofo/i18n';
import { Button, ButtonSize, ButtonVariant } from '@ofo/ui/components/button';
import { IconGlyph } from '@ofo/ui/components/icon';

type PlaylistsEmptyProps = {
  onCreatePlaylist: () => void;
};

export const PlaylistsEmpty = ({ onCreatePlaylist }: PlaylistsEmptyProps) => {
  const { t } = useTranslation();

  return (
    <View style={styles.empty}>
      <Text style={styles.message}>{t('library.emptyPlaylists')}</Text>
      <Button
        iconStart={IconGlyph.Add}
        onPress={onCreatePlaylist}
        size={ButtonSize.Sm}
        variant={ButtonVariant.Secondary}
      >
        {t('actions.createPlaylist')}
      </Button>
    </View>
  );
};

const styles = StyleSheet.create(theme => ({
  empty: {
    alignItems: 'flex-start',
    gap: theme.space.md,
    paddingVertical: theme.space.sm,
  },
  message: {
    ...theme.typography.variants.bodySm,
    color: theme.colors.textSecondary,
  },
}));
