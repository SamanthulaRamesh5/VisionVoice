import PdfExtractor from '../native/specs/NativePdfExtractor';

class PdfService {
  async extractPage(uri: string, page: number) {
    return PdfExtractor.extractPageText(uri, page);
  }

  async extractDocument(uri: string) {
    return PdfExtractor.extractDocumentText(uri);
  }
}

export default new PdfService();