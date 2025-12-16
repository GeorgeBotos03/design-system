import React from "react";
import Button from "../components/Button/button";
import Card from "../components/card/card";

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
      <Card
        headline="Headline"
        subtitle="Subtitle"
        description="Please add your content here. Keep it short and simple. And smile :)"
        avatar="https://i.pinimg.com/originals/59/54/b4/5954b408c66525ad932faa693a647e3f.jpg"
      ></Card>
      <Card
        headline="Headline"
        subtitle="Subtitle"
        description="Please add your content here. Keep it short and simple. And smile :)"
        
      ></Card>
      
    </div>
  );
}
