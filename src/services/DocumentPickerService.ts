import {
  pick,
  keepLocalCopy,
  types,
  type DocumentPickerResponse,
} from '@react-native-documents/picker';

export type SelectedDocument = {
  name: string;
  uri: string;
  type: string | null;
  size: number | null;
};

class DocumentPickerService {
  async pickPdf(): Promise<SelectedDocument | null> {
    try {
      const [document]: DocumentPickerResponse[] = await pick({
        type: [types.pdf],
      });

      console.log('Picked Document:', document);

      const [localCopy] = await keepLocalCopy({
        destination: 'cachesDirectory',
        files: [
          {
            uri: document.uri,
            fileName: document.name ?? 'document.pdf',
          },
        ],
      });

      console.log('Keep Local Copy:', localCopy);

      let finalUri = document.uri;

      if (
        localCopy.status === 'success' &&
        localCopy.localUri &&
        localCopy.localUri.length > 0
      ) {
        finalUri = localCopy.localUri;
      }

      console.log('Final URI:', finalUri);

      return {
        name: document.name ?? 'Unknown.pdf',
        uri: finalUri,
        type: document.type ?? null,
        size: document.size ?? null,
      };
    } catch (error: any) {
      console.error('Document Picker Error:', error);

      if (
        error?.code === 'OPERATION_CANCELED' ||
        error?.code === 'DOCUMENT_PICKER_CANCELED'
      ) {
        return null;
      }

      throw error;
    }
  }
}

export default new DocumentPickerService();