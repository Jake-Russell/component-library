import { Meta, StoryObj } from "@storybook/react-webpack5";
import Button from "../Button";
import { Download } from "@phosphor-icons/react";

const meta: Meta<typeof Button> = {
    title: "Components/Button",
    component: Button,
};

export default meta;

type Story = StoryObj<typeof Button>;

export const Primary: Story = {
    args: {
        variant: "primary",
        children: "Primary Button",
    },
};

export const Secondary: Story = {
    args: {
        variant: "secondary",
        children: "Secondary Button",
    },
};

export const Tertiary: Story = {
    args: {
        variant: "tertiary",
        children: "Tertiary Button",
    },
};

export const Danger: Story = {
    args: {
        variant: "danger",
        children: "Danger Button",
    },
};

export const Small: Story = {
    args: {
        size: "small",
        children: "Small Button",
    },
};

export const Large: Story = {
    args: {
        size: "large",
        children: "Large Button",
    },
};

export const FullWidth: Story = {
    args: {
        fullWidth: true,
        children: "Full Width Button",
    },
    parameters: {
        layout: "fullscreen",
    },
};

export const WithIcon: Story = {
    args: {
        icon: { src: <Download size={20} />, alignment: "left" },
        children: "With Icon",
    },
};

export const WithRightIcon: Story = {
    args: {
        icon: { src: <Download size={20} />, alignment: "right" },
        children: "With Right Icon",
    },
};

export const Loading: Story = {
    args: {
        loading: true,
        children: "Loading...",
    },
};

export const Disabled: Story = {
    args: {
        disabled: true,
        children: "Disabled",
    },
};

export const Playground: Story = {
    args: {
        variant: "primary",
        size: "medium",
        children: "Playground",
    },
};
