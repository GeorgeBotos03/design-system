import React from "react";
import Button from "../components/Button/button";

export default function DesignSystemPage() {
  function handleClick() {
    console.log("button was clicked");
  }
  return (
    <div>
      <Button variant="primary" onClick={handleClick}>
        Primary
      </Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button disabled={true}>Disabled</Button>
      <Button variant="wrong"> Wrong</Button>
    </div>
  );
}
