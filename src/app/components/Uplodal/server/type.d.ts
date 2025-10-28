export interface getOssSignRquest {
  filename: string;
}

export interface getOssSignResponse {
  signed_url: string;
  file_url: string;
}

export interface uploadAvatarRequest {
  headicon: string;
}

