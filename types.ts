
export interface ServiceItem {
  id: string;
  name: string;
  description?: string;
  isHit?: boolean;
  isNew?: boolean;
  image?: string;
}

export enum FaceTabCategory {
  HARDWARE = 'Аппаратная',
  LASER = 'Лазерная',
  INJECTION = 'Инъекционная',
  CARE = 'Уходы',
}
