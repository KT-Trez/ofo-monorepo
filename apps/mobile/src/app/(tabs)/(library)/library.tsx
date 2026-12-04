import { useRouter } from 'expo-router';
import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native-unistyles';
import { useLiveQuery } from '@ofo/database/hooks/use-live-query';
import { useTranslation } from '@ofo/i18n';
import { databaseClient, playlistRepository } from '../../../database.ts';
import { LibraryHeader } from '../../../modules/library/components/library-header.tsx';
import { PlaylistsTab } from '../../../modules/library/components/playlists-tab.tsx';
import { TracksTab } from '../../../modules/library/components/tracks-tab.tsx';
import { LibraryTab } from '../../../modules/library/constants.ts';
import type { LibraryTabs } from '../../../modules/library/types.ts';

export default () => {
  const { data: playlists } = useLiveQuery(databaseClient, playlistRepository.selectAll());
  const router = useRouter();
  const [tab, setTab] = useState<LibraryTabs>(LibraryTab.Playlists);
  const { t } = useTranslation();

  const createPlaylist = async () => {
    const uid = await playlistRepository.create(t('library.newPlaylist'));
    setTab(LibraryTab.Playlists);
    router.push({ params: { id: uid }, pathname: '/playlist/[id]' });
  };

  const openPlaylist = (uid: string) => {
    void playlistRepository.markOpened(uid);
    router.push({ params: { id: uid }, pathname: '/playlist/[id]' });
  };

  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      <LibraryHeader onCreatePlaylist={createPlaylist} onTabChange={setTab} tab={tab} />

      {tab === LibraryTab.Playlists && (
        <PlaylistsTab
          onCreatePlaylist={createPlaylist}
          onOpenPlaylist={openPlaylist}
          playlists={playlists}
        />
      )}

      {tab === LibraryTab.Tracks && <TracksTab />}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create(theme => ({
  screen: {
    flex: 1,
    gap: theme.space.lg,
  },
}));
