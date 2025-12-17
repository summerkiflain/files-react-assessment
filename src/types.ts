export interface FileData {
  id: number;
  name: string;
  type: "file";
  createdAt: string;
  updatedAt: string;
}

export interface FolderData {
  id: number;
  name: string;
  type: "folder";
  createdAt: string;
  updatedAt: string;
}
