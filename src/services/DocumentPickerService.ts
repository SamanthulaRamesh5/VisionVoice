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
            fileName: document.name ?? 'Unknown.pdf',
          },
        ],
      });

      console.log('keepLocalCopy Result:', localCopy);

      const uri =
        localCopy.status === 'success'
          ? localCopy.localUri
          : document.uri;

      console.log('Final URI:', uri);

      return {
        name: document.name ?? 'Unknown.pdf',
        uri,
        type: document.type ?? null,
        size: document.size ?? null,
      };
    } catch (error: any) {
      console.error('Document Picker Error:', error);

      if (error?.code === 'OPERATION_CANCELED') {
        return null;
      }

      throw error;
    }
  }
}

export default new DocumentPickerService();