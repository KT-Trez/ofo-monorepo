import { FlatList, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { useTranslation } from '@ofo/i18n';
import { PlaylistCard } from '@ofo/ui/composite/playlist-card';
import { usePlaylistGrid } from '../hooks/use-playlist-grid.ts';
import type { LibraryPlaylist } from '../types.ts';
import { PlaylistsEmpty } from './playlists-empty.tsx';

type PlaylistsTabProps = {
  onCreatePlaylist: () => void;
  onOpenPlaylist: (uid: string) => void;
  playlists: LibraryPlaylist[] | undefined;
};

export const PlaylistsTab = ({
  onCreatePlaylist,
  onOpenPlaylist,
  playlists,
}: PlaylistsTabProps) => {
  const { t } = useTranslation();
  const { cardWidth, columns } = usePlaylistGrid();

  return (
    <FlatList
      // `FlatList` accepts `columnWrapperStyle` only with multiple columns
      columnWrapperStyle={columns > 1 ? styles.row : undefined}
      contentContainerStyle={styles.content}
      data={playlists}
      // `FlatList` cannot change `numColumns` without a remount
      key={columns}
      keyExtractor={playlist => playlist.uid}
      ListEmptyComponent={playlists && <PlaylistsEmpty onCreatePlaylist={onCreatePlaylist} />}
      numColumns={columns}
      renderItem={({ item: playlist }) => (
        <View style={{ width: cardWidth }}>
          <PlaylistCard
            coverSeed={playlist.uid}
            isFileSyncEnabled={playlist.isFileSyncEnabled}
            onPress={() => onOpenPlaylist(playlist.uid)}
            title={playlist.title}
            trackCount={playlist.trackCount}
            trackCountLabel={t('library.trackCount', { count: playlist.trackCount })}
          />
        </View>
      )}
    />
  );
};

const styles = StyleSheet.create(theme => ({
  content: {
    gap: theme.space.md,
    paddingBottom: theme.space.lg,
    paddingHorizontal: theme.space.screenInset,
  },
  row: {
    gap: theme.space.md,
  },
}));
