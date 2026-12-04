import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { useTranslation } from '@ofo/i18n';
import { IconGlyph } from '@ofo/ui/components/icon';
import { IconButton } from '@ofo/ui/components/icon-button';
import { Tabs } from '@ofo/ui/components/tabs';
import { LibraryTab } from '../constants.ts';
import type { LibraryTabs } from '../types.ts';

type LibraryHeaderProps = {
  onCreatePlaylist: () => void;
  onTabChange: (tab: LibraryTabs) => void;
  tab: LibraryTabs;
};

export const LibraryHeader = ({ onCreatePlaylist, onTabChange, tab }: LibraryHeaderProps) => {
  const { t } = useTranslation();

  return (
    <View style={styles.header}>
      <View style={styles.tabs}>
        <Tabs
          accessibilityLabel={t('library.view')}
          isFullwidth
          onChange={onTabChange}
          options={[
            { label: t('library.playlists'), value: LibraryTab.Playlists },
            { label: t('library.tracks'), value: LibraryTab.Tracks },
          ]}
          value={tab}
        />
      </View>

      <IconButton
        accessibilityLabel={t('library.newPlaylist')}
        icon={IconGlyph.Add}
        onPress={onCreatePlaylist}
      />
    </View>
  );
};

const styles = StyleSheet.create(theme => ({
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: theme.space.sm,
    paddingLeft: theme.space.screenInset,
    paddingRight: theme.space.sm,
    paddingTop: theme.space.sm,
  },
  tabs: {
    flex: 1,
    minWidth: 0,
  },
}));
