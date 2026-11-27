import { AlignHSpacing } from "reicon-react/icons/AlignHSpacing";
import { ArrowLeft } from "reicon-react/icons/ArrowLeft";
import { ArrowRight } from "reicon-react/icons/ArrowRight";
import { ArrowUp } from "reicon-react/icons/ArrowUp";
import { Clock } from "reicon-react/icons/Clock";
import { CloseCircle } from "reicon-react/icons/CloseCircle";
import { Coins } from "reicon-react/icons/Coins";
import { Expand } from "reicon-react/icons/Expand";
import { Eye } from "reicon-react/icons/Eye";
import { Filter } from "reicon-react/icons/Filter";
import { MagicWand } from "reicon-react/icons/MagicWand";
import { Music } from "reicon-react/icons/Music";
import { Pause } from "reicon-react/icons/Pause";
import { Play } from "reicon-react/icons/Play";
import { Plus } from "reicon-react/icons/Plus";
import { Redo } from "reicon-react/icons/Redo";
import { Scissors } from "reicon-react/icons/Scissors";
import { Text } from "reicon-react/icons/Text";
import { TextInputFocus } from "reicon-react/icons/TextInputFocus";
import { TextalignCenter } from "reicon-react/icons/TextalignCenter";
import { TextalignLeft } from "reicon-react/icons/TextalignLeft";
import { TextalignRight } from "reicon-react/icons/TextalignRight";
import { Undo } from "reicon-react/icons/Undo";
import { Upload } from "reicon-react/icons/Upload";
import { VolumeHigh } from "reicon-react/icons/VolumeHigh";
import { VolumeMute } from "reicon-react/icons/VolumeMute";

const icons = {
  undo: Undo,
  redo: Redo,
  play: Play,
  pause: Pause,
  upload: Upload,
  text: Text,
  music: Music,
  magic: MagicWand,
  filter: Filter,
  left: TextalignLeft,
  center: TextalignCenter,
  right: TextalignRight,
  plus: Plus,
  volume: VolumeHigh,
  mute: VolumeMute,
  previous: ArrowLeft,
  next: ArrowRight,
  expand: Expand,
  coins: Coins,
  eye: Eye,
  clock: Clock,
  cut: Scissors,
  focus: TextInputFocus,
  send: ArrowUp,
  close: CloseCircle,
  spacing: AlignHSpacing,
};

export function Icon({ name }: { name: string }) {
  const Component = icons[name as keyof typeof icons];
  return (
    <Component
      className="ui-icon"
      size={20}
      weight="Outline"
      aria-hidden="true"
      focusable="false"
    />
  );
}
