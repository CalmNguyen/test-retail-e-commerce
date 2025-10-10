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