import {NativeModules} from 'react-native';

type PdfExtractorType = {
  extractPageText(uri: string, page: number): Promise<string>;

  extractDocumentText(uri: string): Promise<string[]>;
};

export default NativeModules.PdfExtractor as PdfExtractorType;