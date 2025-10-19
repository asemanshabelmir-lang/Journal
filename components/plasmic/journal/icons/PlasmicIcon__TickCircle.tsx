/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/* prettier-ignore-start */
import React from "react";
import { classNames } from "@plasmicapp/react-web";

export type TickCircleIconProps = React.ComponentProps<"svg"> & {
  title?: string;
};

export function TickCircleIcon(props: TickCircleIconProps) {
  const { className, style, title, ...restProps } = props;
  return (
    <svg
      xmlns={"http://www.w3.org/2000/svg"}
      fill={"none"}
      viewBox={"0 0 18 18"}
      height={"1em"}
      className={classNames("plasmic-default__svg", className)}
      style={style}
      {...restProps}
    >
      {title && <title>{title}</title>}

      <path
        fill={"currentColor"}
        d={"M9 16.5a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15"}
        opacity={".4"}
      ></path>

      <path
        fill={"currentColor"}
        d={
          "M7.935 11.685a.56.56 0 0 1-.398-.165L5.415 9.398a.566.566 0 0 1 0-.796.566.566 0 0 1 .795 0l1.725 1.726 3.855-3.855a.566.566 0 0 1 .795 0 .566.566 0 0 1 0 .795L8.332 11.52a.56.56 0 0 1-.397.165"
        }
      ></path>
    </svg>
  );
}

export default TickCircleIcon;
/* prettier-ignore-end */
