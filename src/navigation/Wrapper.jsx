import React from "react";
import { useSelector } from "react-redux";

const Wrapper = ({ Element, ...rest }) => {
  const language = useSelector((state) => state.lang.language);
  return <Element {...rest} language={language} />;
};

export default Wrapper;
