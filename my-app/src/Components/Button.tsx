import React, { useState } from "react";

interface MyButtonProps {
  text: string | number | boolean;
  onclick?: () => void;
}

const Button: React.FC<MyButtonProps> = (props) => {
  const { text, onclick } = props;

  const [value, setValue] = useState <string>();


  const handle = ((e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value)

  })

  return (
    <div>
      <input type="text" placeholder="enter ....." onChange={handle} />
      <h3>{value}</h3>
    </div>
  );
};

export default Button;
