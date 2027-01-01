import { memo } from "react";

const ChlidComponent = memo((props) => {
  console.log(props);
  console.log("Child Components re - render");
  return <div>ChildComponent</div>;
});

export default ChlidComponent;
