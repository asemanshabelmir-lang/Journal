/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export type IconIconProps = React.ComponentProps<"svg"> & {
  title?: string;
};

export function IconIcon(props: IconIconProps) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      display={"block"}
      preserveAspectRatio={"xMidYMid"}
      shapeRendering={"auto"}
      style={{
        background: '0 0"',

        ...(style || {})
      }}
      viewBox={"0 0 100 100"}
      className={classNames("plasmic-default__svg", className)}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <g data-idx={"1"}>
        <g data-idx={"2"}>
          <circle
            cx={"0"}
            cy={"0"}
            r={"8"}
            fill={"#fff"}
            data-idx={"3"}
            transform={"translate(25 50)scale(.46193)"}
          ></circle>
        </g>

        <g data-idx={"5"}>
          <circle
            cx={"0"}
            cy={"0"}
            r={"8"}
            fill={"#fff"}
            data-idx={"6"}
            transform={"translate(50 50)scale(.89316)"}
          ></circle>
        </g>

        <g data-idx={"8"}>
          <circle
            cx={"0"}
            cy={"0"}
            r={"8"}
            fill={"#fff"}
            data-idx={"9"}
            transform={"translate(75 50)scale(.94025)"}
          ></circle>
        </g>
      </g>
    </svg>
  );
}

export default IconIcon;
/* prettier-ignore-end */
