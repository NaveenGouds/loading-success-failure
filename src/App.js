import "./styles.css";

import React, { useState, useEffect } from "react";

const apiStatus = {
  initial: "INITAIL",
  loading: "LOADING",
  success: "SUCCESS",
  failure: "FAILURE",
};

export default function App() {
  const [apiData, setapiData] = useState({
    status: apiStatus.initial,
    data: null,
    error: null,
  });

  useEffect(() => {
    const getData = async () => {
      const url = "https://jsonplaceholder.typicode.com/users";
      const options = {
        method: "GET",
      };
      setapiData({ status: apiStatus.loading, data: null, error: null });
      const response = await fetch(url, options);
      const responseData = await response.json();
      if (response.ok == true) {
        setapiData((pv) => ({
          ...pv,
          status: apiStatus.success,
          data: responseData,
          error: null,
        }));
      } else {
        setapiData((pv) => ({
          ...pv,
          status: apiStatus.failure,
          data: null,
          error: "something went wrong",
        }));
      }
    };
    getData();
  }, []);

  const renderSuccessView = () => <p>`${JSON.stringify(apiData)}`</p>;
  const renderLoadingView = () => <p>Loading......</p>;
  const renderFailureView = () => <p>`${JSON.stringify(apiData)}`</p>;

  const renderData = () => {
    const { status } = apiData;
    switch (status) {
      case apiStatus.success:
        return renderSuccessView();
      case apiStatus.loading:
        return renderLoadingView();
      case apiStatus.failure:
        return renderFailureView();
        defalt: return null;
    }
  };
  return (
    <div className="App">
      <h1>Hello CodeSandbox naveen</h1>
      <h2>Start editing to see some magic happen!</h2>
      {renderData()}
    </div>
  );
}
