// src/types/react-map-gl.d.ts
declare module "react-map-gl" {
  import * as React from "react";

  export interface MapProps {
    initialViewState?: any;
    mapStyle?: string;
    mapboxAccessToken?: string;
    children?: React.ReactNode;
    style?: React.CSSProperties;
  }

  export const Marker: React.ComponentType<any>;
  export const Source: React.ComponentType<any>;
  export const Layer: React.ComponentType<any>;
  export default function Map(props: MapProps): JSX.Element;
}
