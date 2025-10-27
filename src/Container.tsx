interface Props {
  label: string;
  heading: string;
  className?: string;
}
import React, { useRef, useLayoutEffect, useState } from "react";
import "./styles.css";

export const FitHeading = ({ text }: { text: string }) => {
  const ref = useRef<HTMLHeadingElement>(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const parentWidth = el.parentElement?.offsetWidth ?? 320;
    const textWidth = el.scrollWidth;

    if (textWidth > parentWidth) {
      setScale(parentWidth / textWidth);
    }
  }, []);

  return (
    <h1
      ref={ref}
      className="fit-text"
      style={{
        transform: `scale(${scale})`,
        transformOrigin: "left center",
      }}
    >
      {text}
    </h1>
  );
};

export const Container = (props: Props) => {
  const { label, heading, className } = props;

  return (
    <>
      <div className="label">{label}</div>
      <div className="container">
        <FitHeading text={heading} />
      </div>
    </>
  );
};
