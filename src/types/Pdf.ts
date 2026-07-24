export interface PdfPageText {
  page: number;
  text: string;
}

export interface PdfDocumentText {
  totalPages: number;
  pages: PdfPageText[];
}