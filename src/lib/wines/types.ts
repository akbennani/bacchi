export type WineColor = "red" | "white" | "rose" | "sparkling";

export type Wine = {
  id: string;
  name: string;
  producer: string;
  color: WineColor;
  grape: string;
  region: string;
  country: string;
  /** [longitude, latitude] of the region, used for the map view. */
  coordinates: [number, number];
  priceIndication: string;
  /** Link to buy the wine. Points to a Gall & Gall search result since exact
   * product pages could not be verified live. */
  buyUrl: string;
  retailer: string;
};
