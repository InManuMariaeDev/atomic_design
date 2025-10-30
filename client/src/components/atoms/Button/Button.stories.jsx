// Button.stories.js


import Button from "./Button";

export default {
  title: "atoms/Button",
  component: Button,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: { type: "select" },
      options: ["primary", "success", "danger", "warning"],
    },
    label: { control: "text" },
    onClick: { action: "clicked" },
  },
};

// Template to create stories
const Template = (args) => <Button {...args} />;

export const Primary = Template.bind({});
Primary.args = {
  label: "Primary Button",
  variant: "primary",
  // onClick: fn(),
};

export const Success = Template.bind({});
Success.args = {
  label: "Success Button",
  variant: "success",
  // onClick: fn(),
};

export const Danger = Template.bind({});
Danger.args = {
  label: "Danger Button",
  variant: "danger",
  // onClick: fn(),
};

export const Warning = Template.bind({});
Warning.args = {
  label: "Warning Button",
  variant: "warning",
  // onClick: fn(),
};
