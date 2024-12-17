import { useEffect, useRef } from "react";

const useUpdateLogger = (value) => {
  const prevValue = useRef();

  useEffect(() => {
    if (prevValue.current !== value) {
      console.log("Previous value:", prevValue.current);
      console.log("Current value:", value);
      prevValue.current = value;
    }
  }, [value]);
};

export default useUpdateLogger;
