import { ICategoryFilterCollection, IPhotoCategory } from "./ICategories";
import { IPhotoSubcategory } from "./ISubcategories";

export interface IPhoto extends IPhotoQuantities {
  id: number;
  photo_type_id: number | null;
  photo_filename: string;
  url: string;
  title: string | null;
  story: string | null;
  source: string | null;
  views: number;
}

export interface IPhotoQuantities extends IPhotoQuantitiesUser {
  current_count: number;
  tmp_created_count: number;
  keep_needed_min: number;
  given_count: number;
  hidden_count: number;
  marked_count: number;
  taken_count: number;
  discard_count: number;
  minimum_count: number;
  is_retired: number;
}

export interface IPhotoQuantitiesUser {
  created_count: number;
  needed_count: number;
  is_needed_priority: number;
}

export interface IQuantityItemEdit extends IUploadItem {
  id: number;
  changes: Partial<IPhotoQuantities>;
}

export interface IPublicPhotoFetchData {
  type: Array<number>;
  filters: {
    category_id: number,
  } & ICategoryFilterCollection
}

export interface IPublicQueryPhoto extends IPhoto {
  type_title: string;
  categories: IPublicQueryPhotoCategories[]
}

export interface IPublicQueryPhotoCategories {
  category_name: string,
  subcategory_names: Array<string>
}

export type IPublicPhotosQueryData = Array<IPublicQueryPhoto>;

export interface ISelectedPhoto extends IPublicQueryPhoto {
  isOdd: boolean;
}

export interface IAdminQueryPhoto extends IPhoto {
  type_title: string;
  missing_type: boolean;
  missing_category: boolean;
  missing_subcategory: boolean;
}

export interface IUploadItem { 
  status: "pending" | "updating" | "uploading" | "deleting" | "success" | "error";
  errorMessage?: string;
}

export interface IUploadItemBulkEdit extends IUploadItem { 
  id: number;
}

export interface IUploadItemEdit extends IUploadItem {
  isNew: false;
  id: number;
  previewUrl: string;
  imageFile: File | null;
  isRemoved: boolean;
  inventory: IPhotoInventory;
}

export interface IUploadItemNew extends IUploadItem {
  isNew: true;
  id: string;
  previewUrl: string;
  imageFile: File;
  inventory: IPhotoInventory;
}

export type IUploadItemUnion = IUploadItemNew | IUploadItemEdit;

export type IAdminPhotosQueryData = Array<IAdminQueryPhoto>;

export interface IAdminPhotoCategories {
  categories: Array<IPhotoCategory>;
  subcategories: Array<IPhotoSubcategory>;
}

export interface IAdminFilterPhoto extends IAdminQueryPhoto, IAdminPhotoCategories {}

export interface IAdminBulkPhotoValidation extends IAdminPhotoCategories {
  title: string | null;
  photo_type_id: number | null;
}

export interface IPhotoAlerts {
  missingType: boolean;
  missingCategory: boolean;
  missingSubcategory: boolean;
}

export interface IUpdatePhoto {
  title: string;
  story: string;
  source: string;
  photo_type_id: number | null,
  categories: Array<number>;
  subcategories: Array<number>;
  image: File | null;
  inventory: IPhotoInventory | null;
}

export interface IPhotoCategoryViews {
  title: string;
  totalViews: number;
  totalPhotos: number;
  averageViews?: number;
}

export interface IPhotoCategoryViewsAvg extends IPhotoCategoryViews {
  averageViews: number;
}

export interface IPhotoTopCount extends IPhotoCategory {
  topPhotoCount: number;
}

export interface IPhotoInventory {
  created_count: number;
  given_count: number;
  hidden_count: number;
  marked_count: number;
  taken_count: number;
  discard_count: number;
}