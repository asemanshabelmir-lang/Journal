/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export type Icon2IconProps = React.ComponentProps<"svg"> & {
  title?: string;
};

export function Icon2Icon(props: Icon2IconProps) {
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
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <circle cx={"84"} cy={"50"} r={"10"} fill={"currentColor"}>
        <animate
          attributeName={"r"}
          begin={"0s"}
          calcMode={"spline"}
          dur={"0.6944444444444443s"}
          keySplines={"0 0.5 0.5 1"}
          keyTimes={"0;1"}
          repeatCount={"indefinite"}
          values={"10;0"}
        ></animate>

        <animate
          attributeName={"fill"}
          begin={"0s"}
          calcMode={"discrete"}
          dur={"2.7777777777777772s"}
          keyTimes={"0;0.25;0.5;0.75;1"}
          repeatCount={"indefinite"}
          values={"#ffffff;#ffffff;#ffffff;#ffffff;#ffffff"}
        ></animate>
      </circle>

      <circle cx={"16"} cy={"50"} r={"10"} fill={"currentColor"}>
        <animate
          attributeName={"r"}
          begin={"0s"}
          calcMode={"spline"}
          dur={"2.7777777777777772s"}
          keySplines={"0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1"}
          keyTimes={"0;0.25;0.5;0.75;1"}
          repeatCount={"indefinite"}
          values={"0;0;10;10;10"}
        ></animate>

        <animate
          attributeName={"cx"}
          begin={"0s"}
          calcMode={"spline"}
          dur={"2.7777777777777772s"}
          keySplines={"0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1"}
          keyTimes={"0;0.25;0.5;0.75;1"}
          repeatCount={"indefinite"}
          values={"16;16;16;50;84"}
        ></animate>
      </circle>

      <circle cx={"50"} cy={"50"} r={"10"} fill={"currentColor"}>
        <animate
          attributeName={"r"}
          begin={"-0.6944444444444443s"}
          calcMode={"spline"}
          dur={"2.7777777777777772s"}
          keySplines={"0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1"}
          keyTimes={"0;0.25;0.5;0.75;1"}
          repeatCount={"indefinite"}
          values={"0;0;10;10;10"}
        ></animate>

        <animate
          attributeName={"cx"}
          begin={"-0.6944444444444443s"}
          calcMode={"spline"}
          dur={"2.7777777777777772s"}
          keySplines={"0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1"}
          keyTimes={"0;0.25;0.5;0.75;1"}
          repeatCount={"indefinite"}
          values={"16;16;16;50;84"}
        ></animate>
      </circle>

      <circle cx={"84"} cy={"50"} r={"10"} fill={"currentColor"}>
        <animate
          attributeName={"r"}
          begin={"-1.3888888888888886s"}
          calcMode={"spline"}
          dur={"2.7777777777777772s"}
          keySplines={"0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1"}
          keyTimes={"0;0.25;0.5;0.75;1"}
          repeatCount={"indefinite"}
          values={"0;0;10;10;10"}
        ></animate>

        <animate
          attributeName={"cx"}
          begin={"-1.3888888888888886s"}
          calcMode={"spline"}
          dur={"2.7777777777777772s"}
          keySplines={"0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1"}
          keyTimes={"0;0.25;0.5;0.75;1"}
          repeatCount={"indefinite"}
          values={"16;16;16;50;84"}
        ></animate>
      </circle>

      <circle cx={"16"} cy={"50"} r={"10"} fill={"currentColor"}>
        <animate
          attributeName={"r"}
          begin={"-2.083333333333333s"}
          calcMode={"spline"}
          dur={"2.7777777777777772s"}
          keySplines={"0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1"}
          keyTimes={"0;0.25;0.5;0.75;1"}
          repeatCount={"indefinite"}
          values={"0;0;10;10;10"}
        ></animate>

        <animate
          attributeName={"cx"}
          begin={"-2.083333333333333s"}
          calcMode={"spline"}
          dur={"2.7777777777777772s"}
          keySplines={"0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1;0 0.5 0.5 1"}
          keyTimes={"0;0.25;0.5;0.75;1"}
          repeatCount={"indefinite"}
          values={"16;16;16;50;84"}
        ></animate>
      </circle>
    </svg>
  );
}

export default Icon2Icon;
/* prettier-ignore-end */
