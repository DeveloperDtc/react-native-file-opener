import { NitroModules } from 'react-native-nitro-modules';
import type { FileOpener } from './FileOpener.nitro';

const FileOpenerHybridObject =
  NitroModules.createHybridObject<FileOpener>('FileOpener');

export function multiply(a: number, b: number): number {
  return FileOpenerHybridObject.multiply(a, b);
}
