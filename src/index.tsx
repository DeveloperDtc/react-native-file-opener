import { NitroModules } from 'react-native-nitro-modules';
import type { FileOpener as FileOpenerType } from './FileOpener.nitro';

export const FileOpener =
  NitroModules.createHybridObject<FileOpenerType>('FileOpener');
