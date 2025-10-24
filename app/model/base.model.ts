export interface ApiResModel<T> {
  /** 
   * Id
   *  1: success  
   *  0: warning  
   * -1: failure
   */
  Id: number;
  TotalRows?: number;
  Message?: string;
  Data?: T;
}

export interface BaseItemDropdownListResponse
{
    Id: number;
    Code: string;
    Name: string;
    Description?: string;
}

export type FaqItem = { q: string; a: string };
export type Feature = { title: string; description: string };