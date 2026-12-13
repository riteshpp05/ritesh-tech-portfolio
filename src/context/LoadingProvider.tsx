import { PropsWithChildren, useState } from "react";
import Loading from "../components/Loading";
import { LoadingContext, type LoadingType } from "./loadingContext";

export const LoadingProvider = ({ children }: PropsWithChildren) => {
  const [isLoading, setIsLoading] = useState(true);
  const [loading, setLoading] = useState(0);

  const value: LoadingType = {
    isLoading,
    setIsLoading,
    setLoading,
  };

  return (
    <LoadingContext.Provider value={value}>
      {isLoading && <Loading percent={loading} />}
      <div className="main-body">{children}</div>
    </LoadingContext.Provider>
  );
};
