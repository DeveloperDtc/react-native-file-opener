import { type HybridObject } from 'react-native-nitro-modules';
export interface FileOpener extends HybridObject<{
    ios: 'swift';
    android: 'kotlin';
}> {
    open(path: string): boolean;
}
