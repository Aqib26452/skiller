import React, { ReactNode } from "react";

type CmsLayoutProps = {
  children: ReactNode;
};

const CmsLayout = ({ children }: CmsLayoutProps) => {
  return <div>{children}</div>;
};

export default CmsLayout;
