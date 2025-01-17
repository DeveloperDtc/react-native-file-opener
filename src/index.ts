import { NitroModules } from 'react-native-nitro-modules'
import { type FileOpener } from './specs/FileOpener.nitro'

export const File =
  NitroModules.createHybridObject<FileOpener>('FileOpener')
