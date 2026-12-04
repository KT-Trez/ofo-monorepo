export type PlaylistCardProps = {
  coverSeed: string;
  isFileSyncEnabled?: boolean;
  isSelected?: boolean;
  onPress: () => void;
  title: string;
  trackCount: number;
  trackCountLabel: string;
};
