import type {TurboModule} from 'react-native';
import {TurboModuleRegistry} from 'react-native';

export interface Spec extends TurboModule {
  extractPageText(uri: string, page: number): Promise<string>;

  extractDocumentText(uri: string): Promise<string[]>;
}

export default TurboModuleRegistry.getEnforcing<Spec>(
  'PdfExtractor',
);